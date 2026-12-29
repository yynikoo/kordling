// What the others here share: the storage, how they answer, and how often they may be asked.
const url = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
const token = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;
export const ID = /^[\w-]{22}$/;

export async function redis(...command) {
  const r = await fetch(url, { method: "POST", headers: { Authorization: `Bearer ${token}` }, body: JSON.stringify(command) });
  if (!r.ok) throw new Error(`The storage answered ${r.status}`);
  return (await r.json()).result;
}

export const answer = (status, body) => new Response(body && JSON.stringify(body), { status, headers: { "content-type": "application/json", "cache-control": "no-store" } });

export const handle = work => async request => {
  if (!url || !token) return answer(503, { error: "no storage connected" });
  try { return await work(request); }
  catch (e) { console.error(e); return answer(503, { error: "storage failed" }); }
};

export async function tooMany(request, what, most) {     // a minute, from one address
  const who = `tries:${what}:${request.headers.get("x-real-ip") || "?"}:${Math.floor(Date.now() / 60000)}`;
  const n = await redis("INCR", who);
  if (n === 1) await redis("EXPIRE", who, 120);
  return n > most;
}
