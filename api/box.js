// Kordling's letterbox: what the phones send it, encrypted, in order. Each letter can be taken out once and is kept for a day,
// for a Kordling that is switched off.
import { ID, answer, handle, redis, tooMany } from "./_store.js";

export const POST = handle(async request => {
  const { id, data } = (await request.json().catch(() => null)) || {};
  if (typeof id !== "string" || !ID.test(id) || typeof data !== "string" || !/^[\w-]{30,2000}$/.test(data)) return answer(400, { error: "bad request" });
  if (await tooMany(request, "box", 60)) return answer(429, { error: "too many" });
  await redis("RPUSH", `in:${id}`, data);
  await redis("LTRIM", `in:${id}`, -20, -1);
  await redis("EXPIRE", `in:${id}`, 86400);
  return answer(200, { ok: true });
});

export const GET = handle(async request => {
  const id = new URL(request.url).searchParams.get("id") || "";
  if (!ID.test(id)) return answer(400, { error: "bad request" });
  const data = await redis("LPOP", `in:${id}`);
  return data ? answer(200, { data }) : answer(204);
});
