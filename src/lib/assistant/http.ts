/** Request helpers shared by the /api/chat routes. */
import { createHash } from "node:crypto";

/** Visitor IP as Vercel reports it. */
export function clientIp(req: Request): string {
  const fwd = req.headers.get("x-forwarded-for");
  return (fwd?.split(",")[0] || req.headers.get("x-real-ip") || "unknown").trim();
}

/** One-way hash, so logs and rate-limit keys never contain a raw IP or question. */
export const hashId = (s: string) =>
  createHash("sha256").update(`${process.env.CHAT_HASH_SALT ?? "ymba-futuregen"}|${s}`).digest("base64url").slice(0, 16);

/**
 * Blocks other websites from using our chat (and our free quota) from their pages.
 * Browsers always send Origin on cross-site POSTs; requests without it (curl) are still rate limited.
 */
export function sameOrigin(req: Request): boolean {
  const origin = req.headers.get("origin");
  if (!origin) return true;
  try {
    const o = new URL(origin).host;
    const host = req.headers.get("x-forwarded-host") ?? req.headers.get("host");
    const site = process.env.NEXT_PUBLIC_SITE_URL ? new URL(process.env.NEXT_PUBLIC_SITE_URL).host : null;
    return o === host || o === site;
  } catch {
    return false;
  }
}

export const json = (data: unknown, status = 200) =>
  new Response(JSON.stringify(data), { status, headers: { "Content-Type": "application/json", "Cache-Control": "no-store" } });
