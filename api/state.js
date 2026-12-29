// What Kordling last said about itself (its AI, its voice, that it is on), encrypted once for each connected phone.
import { ID, answer, handle, redis, tooMany } from "./_store.js";

export const POST = handle(async request => {
  const { id, data } = (await request.json().catch(() => null)) || {};
  if (typeof id !== "string" || !ID.test(id) || typeof data !== "string" || !/^[\w.-]{30,8000}$/.test(data)) return answer(400, { error: "bad request" });
  if (await tooMany(request, "state", 60)) return answer(429, { error: "too many" });
  await redis("SET", `state:${id}`, data, "EX", 2592000);
  return answer(200, { ok: true });
});

export const GET = handle(async request => {
  const id = new URL(request.url).searchParams.get("id") || "";
  if (!ID.test(id)) return answer(400, { error: "bad request" });
  const data = await redis("GET", `state:${id}`);
  return data ? answer(200, { data }) : answer(204);
});
