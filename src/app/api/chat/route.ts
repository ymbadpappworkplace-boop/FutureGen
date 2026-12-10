/**
 * POST /api/chat: the AI assistant.
 *
 * Request:  { message, lang?, product?, history?: {role, content}[], sessionId? }
 * Response: newline-delimited JSON (one object per line), streamed:
 *   {"t":"meta","lang","product"}          language and topic the server used
 *   {"t":"d","v":"text"}                   a piece of the answer
 *   {"t":"done","id","path","sources"}     path = llm | cache | fallback | clarify | partial
 *   {"t":"err","code","message"}           only before any answer text
 * Errors before streaming (rate limit, validation) come back as plain JSON with a 4xx status.
 *
 * Cost and traffic protection, cheapest first: per-IP rate limit → "which product?" shortcut →
 * answer cache → joining an identical question already in progress → model router with failover
 * → an answer built from the documents alone when every model is busy.
 */
import { ui } from "@/lib/content";
import type { Lang } from "@/lib/i18n";
import { clientIp, hashId, json, sameOrigin } from "@/lib/assistant/http";
import { coreDocs, KB_VERSION, search, type Hit } from "@/lib/assistant/kb";
import type { KnowledgeDoc } from "@/lib/assistant/knowledge";
import { chatProducts, detectProduct, needsProduct, type ChatProduct } from "@/lib/assistant/products";
import { buildPrompt, type Source } from "@/lib/assistant/prompt";
import { routeChat, type Attempt, type ChatMessage } from "@/lib/assistant/router";
import { store } from "@/lib/assistant/store";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 30;

const LIMIT_PER_MINUTE = Number(process.env.CHAT_RATE_PER_MINUTE) || 12;
const LIMIT_PER_DAY = Number(process.env.CHAT_RATE_PER_DAY) || 100;
const CACHE_TTL = 6 * 3600;
const MAX_CONTEXT_CHARS = 9000;

type Body = {
  message?: unknown;
  lang?: unknown;
  product?: unknown;
  history?: unknown;
  sessionId?: unknown;
};

type Final = { text: string; sources: Source[]; path: "llm" | "fallback" };

/** Identical questions asked at the same moment share one model call (per server instance). */
const inFlight = new Map<string, Promise<Final | null>>();

const SINHALA = /[඀-෿]/;
const LATIN = /[a-z]/i;

function detectLang(text: string, fallback: Lang): Lang {
  if (SINHALA.test(text)) return "si";
  if (LATIN.test(text)) return "en";
  return fallback;
}

const normalize = (s: string) =>
  s.toLowerCase().replace(/[‌‍]/g, "").replace(/[^\p{L}\p{M}\p{N}]+/gu, " ").trim();

function parseHistory(v: unknown): ChatMessage[] {
  if (!Array.isArray(v)) return [];
  return v
    .slice(-8)
    .filter((m): m is { role: string; content: string } => !!m && typeof m === "object" && typeof (m as { content?: unknown }).content === "string")
    .map((m) => ({ role: m.role === "assistant" ? "assistant" : "user", content: m.content.slice(0, 1500) }) as ChatMessage)
    .filter((m) => m.content.trim());
}

function pickDocs(hits: Hit[], product: ChatProduct | null): KnowledgeDoc[] {
  const out: KnowledgeDoc[] = [];
  const seen = new Set<string>();
  let chars = 0;
  for (const d of [...hits, ...coreDocs(product)]) {
    if (seen.has(d.id)) continue;
    if (chars + d.text.length > MAX_CONTEXT_CHARS && out.length >= 3) continue;
    seen.add(d.id);
    chars += d.text.length;
    out.push(d);
  }
  return out;
}

/** The sources the answer actually cited ([n]); if it cited none, the two best matches. */
function citedSources(text: string, sources: Source[], notFound: boolean): Source[] {
  if (notFound) return [];
  const cited = new Set([...text.matchAll(/\[(\d{1,2})\]/g)].map((m) => Number(m[1])));
  const list = cited.size ? sources.filter((s) => cited.has(s.n)) : sources.slice(0, 2);
  const seen = new Set<string>();
  return list.filter((s) => s.url && !seen.has(s.url) && seen.add(s.url));
}

/** Answer built from the documents alone, used when every AI model is busy. */
function fallbackAnswer(lang: Lang, hits: Hit[]): Final {
  const top = hits.filter((h) => h.lang === lang).slice(0, 3);
  if (!top.length) return { text: ui.chat.notFound[lang], sources: [], path: "fallback" };
  const seen = new Set<string>();
  const sources = top
    .map((h, i) => ({ n: i + 1, title: h.title, url: h.url }))
    .filter((s) => s.url && !seen.has(s.url) && seen.add(s.url));
  const body = top
    .map((h, i) => {
      const t = h.text.replace(/\s+/g, " ").trim();
      return `- **${h.title}**: ${t.length > 280 ? t.slice(0, 277).replace(/\s\S*$/, "") + "…" : t} [${i + 1}]`;
    })
    .join("\n");
  return { text: `${ui.chat.busy[lang]}\n\n${body}`, sources, path: "fallback" };
}

export async function POST(req: Request) {
  const t0 = Date.now();
  if (!sameOrigin(req)) return json({ ok: false, code: "forbidden" }, 403);
  if (Number(req.headers.get("content-length") ?? 0) > 20_000) return json({ ok: false, code: "too_large" }, 413);

  let body: Body;
  try {
    body = (await req.json()) as Body;
  } catch {
    return json({ ok: false, code: "invalid_json" }, 400);
  }

  const uiLang: Lang = body.lang === "en" ? "en" : "si";
  const message = typeof body.message === "string" ? body.message.trim() : "";
  if (!message || message.length > 1000) {
    return json({ ok: false, code: "invalid", message: ui.chat.invalid[uiLang] }, 422);
  }

  // ---- rate limit (per IP, per minute and per day) ----
  const ip = hashId(clientIp(req));
  const [perMin, perDay] = await Promise.all([
    store.incr(`rl:m:${ip}:${Math.floor(Date.now() / 60_000)}`, 70),
    store.incr(`rl:d:${ip}:${new Date().toISOString().slice(0, 10)}`, 90_000),
  ]);
  if (perMin > LIMIT_PER_MINUTE || perDay > LIMIT_PER_DAY) {
    return json({ ok: false, code: "rate", message: ui.chat.rateLimited[uiLang] }, 429);
  }

  const lang = detectLang(message, uiLang);
  const history = parseHistory(body.history);
  const chosen = chatProducts.includes(body.product as ChatProduct) ? (body.product as ChatProduct) : null;
  const lastUser = [...history].reverse().find((m) => m.role === "user")?.content ?? "";
  const product = chosen ?? detectProduct(message) ?? (history.length ? detectProduct(lastUser) : null);
  const id = crypto.randomUUID();

  const enc = new TextEncoder();
  const ctrl = new AbortController();
  req.signal.addEventListener("abort", () => ctrl.abort(), { once: true });

  const log = (extra: Record<string, unknown>) =>
    console.log(JSON.stringify({ evt: "chat", id, ip, lang, product, ms: Date.now() - t0, ...extra }));

  const stream = new ReadableStream<Uint8Array>({
    async start(controller) {
      const send = (o: unknown) => {
        try {
          controller.enqueue(enc.encode(JSON.stringify(o) + "\n"));
        } catch {
          /* client went away */
        }
      };
      const finish = (path: string, sources: Source[] = []) => {
        send({ t: "done", id, path, sources });
        try {
          controller.close();
        } catch {
          /* already closed */
        }
      };

      send({ t: "meta", lang, product });

      // ---- "which product?" shortcut: no model call needed ----
      if (!product && !history.length && needsProduct(message)) {
        send({ t: "d", v: ui.chat.clarify[lang] });
        log({ path: "clarify" });
        return finish("clarify");
      }

      // follow-ups like "how much is it?" search together with the previous question
      const query = history.length && message.length < 60 ? `${lastUser} ${message}` : message;
      const hits = search(query, product, 6);
      const cacheKey = history.length ? null : `ans:${KB_VERSION}:${lang}:${product ?? "any"}:${hashId(normalize(message))}`;

      // ---- answer cache ----
      if (cacheKey) {
        const cached = await store.get(cacheKey);
        if (cached) {
          try {
            const c = JSON.parse(cached) as Final;
            send({ t: "d", v: c.text });
            log({ path: "cache" });
            return finish("cache", c.sources);
          } catch {
            /* corrupt entry: answer normally */
          }
        }
        // ---- same question already being answered on this instance: wait for it ----
        const running = inFlight.get(cacheKey);
        if (running) {
          const r = await running;
          if (r) {
            send({ t: "d", v: r.text });
            log({ path: "joined" });
            return finish(r.path === "llm" ? "cache" : r.path, r.sources);
          }
        }
      }

      let resolveShared: (v: Final | null) => void = () => {};
      if (cacheKey) {
        const p = new Promise<Final | null>((r) => (resolveShared = r));
        inFlight.set(cacheKey, p);
        setTimeout(() => inFlight.delete(cacheKey), 30_000);
      }

      let attempts: Attempt[] = [];
      try {
        const docs = pickDocs(hits, product);
        const { system, sources } = buildPrompt(lang, docs);
        const routed = await routeChat([{ role: "system", content: system }, ...history, { role: "user", content: message }], lang, ctrl.signal);
        attempts = routed.attempts;

        if (!routed.result) {
          const fb = fallbackAnswer(lang, hits);
          send({ t: "d", v: fb.text });
          resolveShared(fb);
          log({ path: "fallback", attempts, ...(fb.sources.length ? {} : { notFound: true, q: message.slice(0, 200) }) });
          return finish("fallback", fb.sources);
        }

        const { result } = routed;
        let text = "";
        let interrupted = false;
        try {
          for await (const piece of result.stream) {
            text += piece;
            send({ t: "d", v: piece });
          }
        } catch (e) {
          interrupted = true;
          log({ warn: "stream_interrupted", model: result.model.key, err: String((e as Error)?.message ?? e).slice(0, 200) });
        }

        const notFound = text.includes(ui.chat.notFound[lang].slice(0, 30)) || text.includes(ui.chat.notFound.en.slice(0, 30));
        const cited = citedSources(text, sources, notFound);
        const usage = result.usage();
        log({
          path: interrupted ? "partial" : "llm",
          model: result.model.key,
          attempts,
          tokensIn: usage.input,
          tokensOut: usage.output,
          ...(notFound ? { notFound: true, q: message.slice(0, 200) } : {}),
        });

        if (interrupted || ctrl.signal.aborted) {
          resolveShared(null);
          return finish("partial", cited);
        }
        const final: Final = { text, sources: cited, path: "llm" };
        resolveShared(final);
        if (cacheKey && text.trim()) await store.set(cacheKey, JSON.stringify(final), notFound ? 1800 : CACHE_TTL);
        return finish("llm", cited);
      } catch (e) {
        resolveShared(null);
        log({ error: String((e as Error)?.message ?? e).slice(0, 300), attempts });
        send({ t: "err", code: "server", message: ui.chat.network[lang] });
        return finish("error");
      } finally {
        if (cacheKey) inFlight.delete(cacheKey);
      }
    },
    cancel() {
      ctrl.abort();
    },
  });

  return new Response(stream, {
    headers: {
      "Content-Type": "application/x-ndjson; charset=utf-8",
      "Cache-Control": "no-store",
      "X-Accel-Buffering": "no",
    },
  });
}
