// A letterbox between the phone and Kordling. What is put in is already encrypted with a key that is only in the QR code,
// it can be taken out once, and it disappears after ten minutes.
const url = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
const token = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;
const ID = /^[\w-]{22}$/;

async function redis(...command) {
  const r = await fetch(url, { method: "POST", headers: { Authorization: `Bearer ${token}` }, body: JSON.stringify(command) });
  if (!r.ok) throw new Error(`The storage answered ${r.status}`);
  return (await r.json()).result;
}

const answer = (status, body) => new Response(body && JSON.stringify(body), { status, headers: { "content-type": "application/json", "cache-control": "no-store" } });

export async function POST(request) {
  const { id, data } = (await request.json().catch(() => null)) || {};
  if (typeof id !== "string" || !ID.test(id) || typeof data !== "string" || !/^[\w-]{30,2000}$/.test(data)) return answer(400, { error: "bad request" });
  await redis("SET", `box:${id}`, data, "EX", 600);
  return answer(200, { ok: true });
}

export async function GET(request) {
  const id = new URL(request.url).searchParams.get("id") || "";
  if (!ID.test(id)) return answer(400, { error: "bad request" });
  const data = await redis("GETDEL", `box:${id}`);
  return data ? answer(200, { data }) : answer(204);
}
