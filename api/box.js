// A letterbox between the phone and Kordling. What is put in is already encrypted, it can be taken out once, and it
// disappears after ten minutes.
import { ID, answer, handle, redis } from "./_store.js";

export const POST = handle(async request => {
  const { id, data } = (await request.json().catch(() => null)) || {};
  if (typeof id !== "string" || !ID.test(id) || typeof data !== "string" || !/^[\w-]{30,2000}$/.test(data)) return answer(400, { error: "bad request" });
  await redis("SET", `box:${id}`, data, "EX", 600);
  return answer(200, { ok: true });
});

export const GET = handle(async request => {
  const id = new URL(request.url).searchParams.get("id") || "";
  if (!ID.test(id)) return answer(400, { error: "bad request" });
  const data = await redis("GETDEL", `box:${id}`);
  return data ? answer(200, { data }) : answer(204);
});
