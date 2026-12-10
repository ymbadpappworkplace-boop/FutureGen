/**
 * POST /api/chat/feedback  { id, rating: "up" | "down" }
 * Logged as JSON lines (search the Vercel logs for "chat_feedback") until an admin dashboard exists.
 */
import { clientIp, hashId, json, sameOrigin } from "@/lib/assistant/http";
import { store } from "@/lib/assistant/store";

export const runtime = "nodejs";

export async function POST(req: Request) {
  if (!sameOrigin(req)) return json({ ok: false }, 403);
  let body: { id?: unknown; rating?: unknown };
  try {
    body = await req.json();
  } catch {
    return json({ ok: false }, 400);
  }
  const id = typeof body.id === "string" && /^[\w-]{8,64}$/.test(body.id) ? body.id : null;
  const rating = body.rating === "up" || body.rating === "down" ? body.rating : null;
  if (!id || !rating) return json({ ok: false }, 422);

  const ip = hashId(clientIp(req));
  if ((await store.incr(`fb:${ip}:${Math.floor(Date.now() / 60_000)}`, 70)) > 30) return json({ ok: false }, 429);
  // one vote per answer
  if (await store.get(`fbv:${id}`)) return json({ ok: true });
  await store.set(`fbv:${id}`, rating, 7 * 86_400);

  console.log(JSON.stringify({ evt: "chat_feedback", id, rating, ip }));
  return json({ ok: true });
}
