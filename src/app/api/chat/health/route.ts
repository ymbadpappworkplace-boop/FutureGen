/**
 * GET /api/chat/health: which AI models are enabled, blocked or near their limits.
 * Needs the header `Authorization: Bearer <CHAT_ADMIN_TOKEN>`. Without the token (or when the
 * variable isn't set) it answers 404, so the endpoint stays invisible to the public.
 */
import { json } from "@/lib/assistant/http";
import { kbStats } from "@/lib/assistant/kb";
import { providerSummary } from "@/lib/assistant/providers";
import { routerState } from "@/lib/assistant/router";
import { storeKind } from "@/lib/assistant/store";
import { timingSafeEqual } from "node:crypto";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function authorized(req: Request): boolean {
  const token = process.env.CHAT_ADMIN_TOKEN;
  const given = req.headers.get("authorization")?.replace(/^Bearer\s+/i, "") ?? "";
  if (!token || token.length < 16) return false;
  const a = Buffer.from(token);
  const b = Buffer.from(given);
  return a.length === b.length && timingSafeEqual(a, b);
}

export async function GET(req: Request) {
  if (!authorized(req)) return new Response("Not found", { status: 404 });
  return json({
    store: storeKind,
    knowledge: kbStats(),
    providers: providerSummary(),
    models: await routerState(),
  });
}
