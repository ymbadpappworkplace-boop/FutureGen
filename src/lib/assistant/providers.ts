/**
 * The AI providers the assistant can use. Every one of them speaks the OpenAI-compatible
 * `/chat/completions` streaming API, so one adapter (router.ts) handles them all with plain fetch.
 *
 * A provider is enabled only when its key is set in the environment (Vercel → Settings → Environment
 * Variables). Keys stay on the server; they are never sent to the browser.
 *
 * Model ids change over time. Override them without a code change with e.g.
 *   GROQ_MODELS="llama-3.3-70b-versatile,llama-3.1-8b-instant"
 * A model that the provider reports as missing (404) is skipped for 24 hours automatically.
 *
 * `rpm` / `rpd` are soft limits a little under each free tier, so we switch models *before*
 * the provider starts refusing. `q` is answer quality per language (0–3): the router prefers higher.
 */
import type { Lang } from "@/lib/i18n";

export type ModelDef = {
  /** unique key for counters and breakers */
  key: string;
  provider: string;
  model: string;
  baseUrl: string;
  apiKey: string;
  rpm: number;
  rpd: number;
  q: Record<Lang, number>;
  /** seconds to wait for the first streamed data */
  firstTokenTimeout: number;
  paid: boolean;
  extra?: Record<string, unknown>;
  headers?: Record<string, string>;
};

type Seed = { model: string; rpm: number; rpd: number; q?: Record<Lang, number> };

type ProviderDef = {
  id: string;
  key: () => string | undefined;
  baseUrl: () => string | undefined;
  modelsEnv: string;
  defaults: Seed[];
  q: Record<Lang, number>;
  rpm: number;
  rpd: number;
  firstTokenTimeout?: number;
  paid?: boolean;
  extra?: (model: string) => Record<string, unknown> | undefined;
  headers?: () => Record<string, string>;
};

const env = (k: string) => process.env[k]?.trim() || undefined;

const PROVIDERS: ProviderDef[] = [
  {
    // Google AI Studio: the best free option for Sinhala. Get a key at aistudio.google.com/apikey
    id: "gemini",
    key: () => env("GEMINI_API_KEY"),
    baseUrl: () => "https://generativelanguage.googleapis.com/v1beta/openai",
    modelsEnv: "GEMINI_MODELS",
    defaults: [
      { model: "gemini-2.5-flash", rpm: 8, rpd: 230 },
      { model: "gemini-2.5-flash-lite", rpm: 13, rpd: 900, q: { si: 2, en: 2 } },
    ],
    q: { si: 3, en: 3 },
    rpm: 8,
    rpd: 200,
    firstTokenTimeout: 12,
    // "thinking" would eat the answer budget and add seconds of delay; RAG answers don't need it
    extra: (m) => (/flash/.test(m) ? { reasoning_effort: "none" } : undefined),
  },
  {
    // Groq: very fast, generous free tier, weaker Sinhala. console.groq.com/keys
    id: "groq",
    key: () => env("GROQ_API_KEY"),
    baseUrl: () => "https://api.groq.com/openai/v1",
    modelsEnv: "GROQ_MODELS",
    defaults: [
      { model: "llama-3.3-70b-versatile", rpm: 25, rpd: 900 },
      { model: "llama-3.1-8b-instant", rpm: 25, rpd: 12000, q: { si: 0, en: 1 } },
    ],
    q: { si: 1, en: 3 },
    rpm: 25,
    rpd: 900,
  },
  {
    // Cerebras: very fast free tier. cloud.cerebras.ai
    id: "cerebras",
    key: () => env("CEREBRAS_API_KEY"),
    baseUrl: () => "https://api.cerebras.ai/v1",
    modelsEnv: "CEREBRAS_MODELS",
    defaults: [
      { model: "gpt-oss-120b", rpm: 25, rpd: 12000 },
      { model: "llama3.1-8b", rpm: 25, rpd: 12000, q: { si: 0, en: 1 } },
    ],
    q: { si: 1, en: 3 },
    rpm: 25,
    rpd: 12000,
  },
  {
    // Mistral "Experiment" free plan. console.mistral.ai
    id: "mistral",
    key: () => env("MISTRAL_API_KEY"),
    baseUrl: () => "https://api.mistral.ai/v1",
    modelsEnv: "MISTRAL_MODELS",
    defaults: [{ model: "mistral-small-latest", rpm: 30, rpd: 2000 }],
    q: { si: 1, en: 2 },
    rpm: 30,
    rpd: 2000,
  },
  {
    // GitHub Models: free with any GitHub account (fine-grained token with "Models" read access)
    id: "github",
    key: () => env("GITHUB_MODELS_TOKEN"),
    baseUrl: () => "https://models.github.ai/inference",
    modelsEnv: "GITHUB_MODELS",
    defaults: [{ model: "openai/gpt-4o-mini", rpm: 12, rpd: 140 }],
    q: { si: 2, en: 3 },
    rpm: 12,
    rpd: 140,
  },
  {
    // OpenRouter ":free" models. Small daily quota (about 50/day without credits). openrouter.ai/keys
    id: "openrouter",
    key: () => env("OPENROUTER_API_KEY"),
    baseUrl: () => "https://openrouter.ai/api/v1",
    modelsEnv: "OPENROUTER_MODELS",
    defaults: [{ model: "meta-llama/llama-3.3-70b-instruct:free", rpm: 15, rpd: 45 }],
    q: { si: 1, en: 2 },
    rpm: 15,
    rpd: 45,
    firstTokenTimeout: 12,
    headers: () => ({ "HTTP-Referer": env("NEXT_PUBLIC_SITE_URL") ?? "https://ymbafuturegen.org", "X-Title": "YMBA FutureGen Assistant" }),
  },
  {
    // Cloudflare Workers AI: 10,000 free "neurons" a day. Needs the account id and an API token.
    id: "cloudflare",
    key: () => env("CLOUDFLARE_AI_TOKEN"),
    baseUrl: () => {
      const acc = env("CLOUDFLARE_ACCOUNT_ID");
      return acc ? `https://api.cloudflare.com/client/v4/accounts/${acc}/ai/v1` : undefined;
    },
    modelsEnv: "CLOUDFLARE_MODELS",
    defaults: [{ model: "@cf/meta/llama-3.3-70b-instruct-fp8-fast", rpm: 20, rpd: 250 }],
    q: { si: 1, en: 2 },
    rpm: 20,
    rpd: 250,
  },
  {
    // Pollinations with a free account key (sign in at https://enter.pollinations.ai): much higher limits
    id: "pollinations",
    key: () => env("POLLINATIONS_API_KEY"),
    baseUrl: () => "https://gen.pollinations.ai/v1",
    modelsEnv: "POLLINATIONS_MODELS",
    defaults: [{ model: "openai-fast", rpm: 20, rpd: 3000 }],
    q: { si: 2, en: 2 },
    rpm: 20,
    rpd: 3000,
    firstTokenTimeout: 12,
  },
  {
    // Pollinations anonymous tier: NO KEY needed, so the assistant answers with AI even before any
    // key is set. But it allows only 1 reply every 45 s per server IP (shared by all visitors), so it
    // is a last resort, not real capacity. Off when a Pollinations key is set or CHAT_KEYLESS=off.
    id: "pollinations-free",
    key: () => (env("CHAT_KEYLESS") === "off" || env("POLLINATIONS_API_KEY") ? undefined : ""),
    baseUrl: () => "https://text.pollinations.ai/openai",
    modelsEnv: "POLLINATIONS_FREE_MODELS",
    defaults: [{ model: "openai-fast", rpm: 1, rpd: 1500 }],
    q: { si: 2, en: 2 },
    rpm: 1,
    rpd: 1500,
    firstTokenTimeout: 15,
  },
  // ---- Optional paid providers: used only if a key is set, and only after every free model ----
  {
    id: "openai",
    key: () => env("OPENAI_API_KEY"),
    baseUrl: () => "https://api.openai.com/v1",
    modelsEnv: "OPENAI_MODELS",
    defaults: [{ model: "gpt-4o-mini", rpm: 60, rpd: 5000 }],
    q: { si: 2, en: 3 },
    rpm: 60,
    rpd: 5000,
    paid: true,
  },
  {
    id: "anthropic",
    key: () => env("ANTHROPIC_API_KEY"),
    baseUrl: () => "https://api.anthropic.com/v1",
    modelsEnv: "ANTHROPIC_MODELS",
    defaults: [{ model: "claude-haiku-5-5", rpm: 50, rpd: 5000 }],
    q: { si: 3, en: 3 },
    rpm: 50,
    rpd: 5000,
    paid: true,
  },
];

let cache: ModelDef[] | null = null;

/** All usable models (providers with a key set). Built once per server instance. */
export function getModels(): ModelDef[] {
  if (cache) return cache;
  const out: ModelDef[] = [];
  for (const p of PROVIDERS) {
    const apiKey = p.key();
    const baseUrl = p.baseUrl();
    // "" means "no key needed"; undefined means "not configured"
    if (apiKey === undefined || !baseUrl) continue;
    const override = env(p.modelsEnv)?.split(",").map((s) => s.trim()).filter(Boolean);
    const seeds: Seed[] = override?.length
      ? override.map((model) => p.defaults.find((d) => d.model === model) ?? { model, rpm: p.rpm, rpd: p.rpd })
      : p.defaults;
    for (const s of seeds) {
      out.push({
        key: `${p.id}:${s.model}`,
        provider: p.id,
        model: s.model,
        baseUrl,
        apiKey,
        rpm: s.rpm,
        rpd: s.rpd,
        q: s.q ?? p.q,
        firstTokenTimeout: p.firstTokenTimeout ?? 8,
        paid: !!p.paid,
        extra: p.extra?.(s.model),
        headers: p.headers?.(),
      });
    }
  }
  cache = out;
  return out;
}

/** Provider list without secrets, for the health endpoint. */
export const providerSummary = () =>
  PROVIDERS.map((p) => ({ id: p.id, enabled: p.key() !== undefined && !!p.baseUrl(), paid: !!p.paid }));
