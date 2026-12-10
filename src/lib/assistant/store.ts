/**
 * Tiny key-value store for rate limits, model quota counters, circuit breakers and the answer cache.
 *
 * - Without configuration it keeps everything in memory. That works, but on Vercel every server
 *   instance has its own memory, so limits are per instance and the cache is lost on cold starts.
 * - With UPSTASH_REDIS_REST_URL + UPSTASH_REDIS_REST_TOKEN (free Upstash tier) everything is shared
 *   between instances. It talks to Upstash over its REST API with fetch, so no npm package is needed.
 *
 * Every Redis failure falls back to memory, so a Redis outage never breaks the chat.
 */

type Entry = { v: string; exp: number };

const mem = new Map<string, Entry>();
let lastSweep = 0;

function sweep(now: number) {
  if (now - lastSweep < 60_000 && mem.size < 5000) return;
  lastSweep = now;
  for (const [k, e] of mem) if (e.exp <= now) mem.delete(k);
  // hard cap so a flood of unique keys can't grow memory without bound
  if (mem.size > 20_000) for (const k of [...mem.keys()].slice(0, mem.size - 15_000)) mem.delete(k);
}

const memStore = {
  async incr(key: string, ttl: number): Promise<number> {
    const now = Date.now();
    sweep(now);
    const e = mem.get(key);
    if (!e || e.exp <= now) {
      mem.set(key, { v: "1", exp: now + ttl * 1000 });
      return 1;
    }
    e.v = String(Number(e.v) + 1);
    return Number(e.v);
  },
  async get(key: string): Promise<string | null> {
    const e = mem.get(key);
    if (!e) return null;
    if (e.exp <= Date.now()) {
      mem.delete(key);
      return null;
    }
    return e.v;
  },
  async set(key: string, value: string, ttl: number): Promise<void> {
    sweep(Date.now());
    mem.set(key, { v: value, exp: Date.now() + ttl * 1000 });
  },
  async mget(keys: string[]): Promise<(string | null)[]> {
    return Promise.all(keys.map((k) => memStore.get(k)));
  },
};

const URL_ = process.env.UPSTASH_REDIS_REST_URL?.replace(/\/$/, "");
const TOKEN = process.env.UPSTASH_REDIS_REST_TOKEN;
const PREFIX = "fg:chat:";

async function pipeline(cmds: (string | number)[][]): Promise<unknown[]> {
  const res = await fetch(`${URL_}/pipeline`, {
    method: "POST",
    headers: { Authorization: `Bearer ${TOKEN}`, "Content-Type": "application/json" },
    body: JSON.stringify(cmds),
    cache: "no-store",
    signal: AbortSignal.timeout(1500),
  });
  if (!res.ok) throw new Error(`upstash ${res.status}`);
  const out = (await res.json()) as { result?: unknown; error?: string }[];
  return out.map((r) => {
    if (r.error) throw new Error(r.error);
    return r.result;
  });
}

const redisStore = {
  async incr(key: string, ttl: number): Promise<number> {
    try {
      const [n] = await pipeline([["INCR", PREFIX + key], ["EXPIRE", PREFIX + key, ttl, "NX"]]);
      return Number(n);
    } catch {
      return memStore.incr(key, ttl);
    }
  },
  async get(key: string): Promise<string | null> {
    try {
      const [v] = await pipeline([["GET", PREFIX + key]]);
      return (v as string | null) ?? null;
    } catch {
      return memStore.get(key);
    }
  },
  async set(key: string, value: string, ttl: number): Promise<void> {
    try {
      await pipeline([["SET", PREFIX + key, value, "EX", ttl]]);
    } catch {
      await memStore.set(key, value, ttl);
    }
  },
  async mget(keys: string[]): Promise<(string | null)[]> {
    if (!keys.length) return [];
    try {
      const [v] = await pipeline([["MGET", ...keys.map((k) => PREFIX + k)]]);
      return (v as (string | null)[]).map((x) => x ?? null);
    } catch {
      return memStore.mget(keys);
    }
  },
};

export const store = URL_ && TOKEN ? redisStore : memStore;
export const storeKind = URL_ && TOKEN ? "upstash" : "memory";
