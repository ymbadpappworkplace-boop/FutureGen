/**
 * Model router: picks a free model, streams the answer, and switches to another model when one
 * is rate-limited, down or slow.
 *
 * How a model is chosen for each request:
 * 1. Drop models whose circuit breaker is open (they failed recently) or whose soft per-minute /
 *    per-day counter is used up (we stop *before* the provider's own limit).
 * 2. Prefer the best quality for the question's language (Gemini for Sinhala), then spread the load
 *    randomly inside the same quality tier, weighted by how much daily quota each model has left.
 * 3. Paid providers (if any key is set) come only after every free model.
 *
 * Failover happens only before the first word reaches the user. After that, a failure ends the
 * answer with "interrupted" instead of mixing two models' answers.
 *
 * Error handling:
 * - 429 / quota → breaker for Retry-After seconds, or 1 h for a daily quota, else 60 s.
 * - 5xx, network, timeout → 20 s breaker.
 * - 400 → model skipped for 10 min (bad request for that model; never retried in the same request).
 * - 404 → model missing (renamed or retired) → skipped for 24 h.
 * - 401 / 403 → the whole provider is skipped for 1 h (bad or revoked key). Never retried.
 */
import type { Lang } from "@/lib/i18n";
import { getModels, type ModelDef } from "./providers";
import { store } from "./store";

export type ChatMessage = { role: "system" | "user" | "assistant"; content: string };

export type Attempt = { model: string; ok: boolean; status?: number; reason?: string; ms: number };

export type RouteResult = {
  model: ModelDef;
  /** Yields text pieces. The first piece is already received. May throw mid-stream. */
  stream: AsyncGenerator<string, void, unknown>;
  attempts: Attempt[];
  usage: () => { input: number; output: number };
};

const TOTAL_BUDGET_MS = 25_000;
const IDLE_TIMEOUT_MS = 10_000;
const MAX_ATTEMPTS = 4;

const minuteKey = (m: ModelDef) => `q:m:${m.key}:${Math.floor(Date.now() / 60_000)}`;
const dayKey = (m: ModelDef) => `q:d:${m.key}:${new Date().toISOString().slice(0, 10)}`;
const breakerKey = (m: ModelDef) => `br:m:${m.key}`;
const providerBreakerKey = (p: string) => `br:p:${p}`;

class ProviderError extends Error {
  constructor(
    public kind: "rate" | "quota" | "server" | "bad" | "missing" | "auth" | "timeout" | "network",
    public status: number | undefined,
    message: string,
    public retryAfter?: number,
  ) {
    super(message);
  }
}

async function openBreaker(m: ModelDef, e: ProviderError) {
  const secs =
    e.kind === "auth" ? 3600 :
    e.kind === "missing" ? 86_400 :
    e.kind === "bad" ? 600 :
    e.kind === "quota" ? Math.max(e.retryAfter ?? 0, 3600) :
    e.kind === "rate" ? Math.min(Math.max(e.retryAfter ?? 60, 10), 3600) :
    20;
  const until = String(Date.now() + secs * 1000);
  if (e.kind === "auth") await store.set(providerBreakerKey(m.provider), until, secs);
  else await store.set(breakerKey(m), until, secs);
}

/** Orders the usable models for this language, skipping broken or exhausted ones. */
async function candidates(lang: Lang): Promise<ModelDef[]> {
  const models = getModels();
  if (!models.length) return [];
  const providers = [...new Set(models.map((m) => m.provider))];
  const keys = [
    ...models.flatMap((m) => [breakerKey(m), minuteKey(m), dayKey(m)]),
    ...providers.map(providerBreakerKey),
  ];
  const vals = await store.mget(keys);
  const pb = new Map(providers.map((p, i) => [p, vals[models.length * 3 + i]]));
  const now = Date.now();

  const usable: { m: ModelDef; weight: number; tier: number }[] = [];
  models.forEach((m, i) => {
    const [br, perMin, perDay] = vals.slice(i * 3, i * 3 + 3);
    if (br && Number(br) > now) return;
    const pbr = pb.get(m.provider);
    if (pbr && Number(pbr) > now) return;
    const minUsed = Number(perMin ?? 0);
    const dayUsed = Number(perDay ?? 0);
    if (minUsed >= m.rpm || dayUsed >= m.rpd) return;
    // a model close to its per-minute limit drops one tier, so busy minutes spread across providers
    const hot = minUsed >= m.rpm * 0.7 ? 1 : 0;
    // keyless (anonymous, shared) models come after every keyed free model; paid ones after all free ones
    const tier = (m.paid ? -10 : 0) + (m.apiKey ? 0 : -5) + m.q[lang] - hot;
    usable.push({ m, tier, weight: Math.max(1, m.rpd - dayUsed) });
  });

  // weighted random order inside each tier (Efraimidis–Spirakis)
  return usable
    .map((u) => ({ ...u, r: Math.pow(Math.random(), 1 / u.weight) }))
    .sort((a, b) => b.tier - a.tier || b.r - a.r)
    .map((u) => u.m);
}

function classify(status: number, body: string, retryAfter: string | null): ProviderError {
  const ra = retryAfter ? Number(retryAfter) || undefined : undefined;
  const text = body.slice(0, 300);
  if (status === 401 || status === 403) return new ProviderError("auth", status, text);
  if (status === 404) return new ProviderError("missing", status, text);
  // 402: some free tiers (Pollinations) signal "free limit reached, retry after N s" this way
  if (status === 402) {
    if (ra || /limit|retry/i.test(body)) return new ProviderError("rate", status, text, ra ?? 45);
    return new ProviderError("auth", status, text);
  }
  if (status === 429) {
    const daily = /per.?day|daily|quota|RPD|exhausted/i.test(body);
    return new ProviderError(daily && !ra ? "quota" : "rate", status, text, ra);
  }
  if (status === 400 || status === 413 || status === 422) {
    // some providers report rate limits or context limits as 400
    if (/rate.?limit|quota/i.test(body)) return new ProviderError("rate", status, text, ra);
    return new ProviderError("bad", status, text);
  }
  return new ProviderError("server", status, text);
}

function withTimeout<T>(p: Promise<T>, ms: number, onTimeout: () => void): Promise<T> {
  return new Promise<T>((resolve, reject) => {
    const t = setTimeout(() => {
      onTimeout();
      reject(new ProviderError("timeout", undefined, `no data for ${ms} ms`));
    }, ms);
    p.then(
      (v) => (clearTimeout(t), resolve(v)),
      (e) => (clearTimeout(t), reject(e)),
    );
  });
}

/**
 * Starts a streaming call. Resolves once the first piece of answer text arrives (so the caller can
 * still fail over), with a generator for the rest.
 */
async function startStream(
  m: ModelDef,
  messages: ChatMessage[],
  maxTokens: number,
  firstTimeoutMs: number,
  outer: AbortSignal,
  onText: (s: string) => void,
): Promise<{ first: string; rest: AsyncGenerator<string, void, unknown> }> {
  const ctrl = new AbortController();
  const abort = () => ctrl.abort();
  outer.addEventListener("abort", abort, { once: true });

  let res: Response;
  try {
    res = await withTimeout(
      fetch(`${m.baseUrl}/chat/completions`, {
        method: "POST",
        headers: { ...(m.apiKey ? { Authorization: `Bearer ${m.apiKey}` } : {}), "Content-Type": "application/json", ...m.headers },
        body: JSON.stringify({ model: m.model, messages, stream: true, temperature: 0.2, max_tokens: maxTokens, ...m.extra }),
        signal: ctrl.signal,
        cache: "no-store",
      }),
      firstTimeoutMs,
      abort,
    );
  } catch (e) {
    outer.removeEventListener("abort", abort);
    if (e instanceof ProviderError) throw e;
    throw new ProviderError("network", undefined, String((e as Error)?.message ?? e));
  }

  if (!res.ok || !res.body) {
    const body = await res.text().catch(() => "");
    outer.removeEventListener("abort", abort);
    throw classify(res.status, body, res.headers.get("retry-after"));
  }

  const reader = res.body.getReader();
  const dec = new TextDecoder();
  let buf = "";
  let done = false;
  const pending: string[] = [];

  /** Reads until at least one text piece is queued (or the stream ends). */
  async function pump(timeoutMs: number): Promise<void> {
    while (!pending.length && !done) {
      const { value, done: end } = await withTimeout(reader.read(), timeoutMs, abort);
      if (end) {
        done = true;
        break;
      }
      buf += dec.decode(value, { stream: true });
      let nl: number;
      while ((nl = buf.indexOf("\n")) >= 0) {
        const line = buf.slice(0, nl).trim();
        buf = buf.slice(nl + 1);
        if (!line.startsWith("data:")) continue;
        const data = line.slice(5).trim();
        if (data === "[DONE]") {
          done = true;
          break;
        }
        let json: { error?: { message?: string; code?: number | string }; choices?: { delta?: { content?: string | null } }[] };
        try {
          json = JSON.parse(data);
        } catch {
          continue;
        }
        if (json.error) {
          const code = Number(json.error.code) || 500;
          throw classify(code, json.error.message ?? "stream error", null);
        }
        const piece = json.choices?.[0]?.delta?.content;
        if (piece) {
          pending.push(piece);
          onText(piece);
        }
      }
    }
  }

  const cleanup = () => {
    outer.removeEventListener("abort", abort);
    reader.cancel().catch(() => {});
  };

  try {
    // reasoning models may stream thinking first; any byte resets the timer, only text counts as "first"
    await pump(firstTimeoutMs);
  } catch (e) {
    cleanup();
    throw e instanceof ProviderError ? e : new ProviderError("network", undefined, String(e));
  }
  if (!pending.length) {
    cleanup();
    throw new ProviderError("server", 200, "empty answer");
  }
  const first = pending.splice(0).join("");

  async function* rest() {
    try {
      while (true) {
        await pump(IDLE_TIMEOUT_MS);
        if (pending.length) yield pending.splice(0).join("");
        else if (done) return;
      }
    } finally {
      cleanup();
    }
  }

  return { first, rest: rest() };
}

const estimate = (s: string) => Math.ceil(s.length / 4);

/**
 * Tries models in order until one starts answering. Returns null when every model is unavailable
 * (the caller then answers from the documents alone).
 */
export async function routeChat(
  messages: ChatMessage[],
  lang: Lang,
  signal: AbortSignal,
  maxTokens = 900,
): Promise<{ result: RouteResult | null; attempts: Attempt[] }> {
  const started = Date.now();
  const attempts: Attempt[] = [];
  const list = await candidates(lang);
  const input = estimate(messages.map((m) => m.content).join(""));

  for (const m of list.slice(0, MAX_ATTEMPTS)) {
    const left = TOTAL_BUDGET_MS - (Date.now() - started);
    if (left < 3000 || signal.aborted) break;
    const t0 = Date.now();
    // count the request before sending, so parallel requests see each other
    await Promise.all([store.incr(minuteKey(m), 70), store.incr(dayKey(m), 90_000)]);
    let out = "";
    try {
      const { first, rest } = await startStream(m, messages, maxTokens, Math.min(m.firstTokenTimeout * 1000, left), signal, (s) => (out += s));
      attempts.push({ model: m.key, ok: true, ms: Date.now() - t0 });
      async function* stream() {
        yield first;
        yield* rest;
      }
      return {
        attempts,
        result: { model: m, stream: stream(), attempts, usage: () => ({ input, output: estimate(out) }) },
      };
    } catch (e) {
      const err = e instanceof ProviderError ? e : new ProviderError("network", undefined, String(e));
      attempts.push({ model: m.key, ok: false, status: err.status, reason: err.kind, ms: Date.now() - t0 });
      if (signal.aborted) break;
      await openBreaker(m, err);
    }
  }
  return { result: null, attempts };
}

/** Breaker and quota state for the health endpoint (no secrets). */
export async function routerState() {
  const models = getModels();
  const vals = await store.mget(models.flatMap((m) => [breakerKey(m), minuteKey(m), dayKey(m)]));
  const now = Date.now();
  return models.map((m, i) => {
    const br = Number(vals[i * 3] ?? 0);
    return {
      model: m.key,
      paid: m.paid,
      blockedForSeconds: br > now ? Math.round((br - now) / 1000) : 0,
      thisMinute: `${Number(vals[i * 3 + 1] ?? 0)}/${m.rpm}`,
      today: `${Number(vals[i * 3 + 2] ?? 0)}/${m.rpd}`,
    };
  });
}
