// The five letters. Kordling leaves the number of its letterbox and a public key here and gets
// the letters; whoever types them first gets both, once, within ten minutes. The public key can only encrypt.
import { randomInt } from "node:crypto";
import { ID, answer, handle, redis } from "./_store.js";
const LETTERS = "ABCDEFGHJKMNPQRSTUVWXYZ";              // no I, L or O, which look like others

async function tooMany(request) {                        // guessing: 10 a minute from one address
  const who = `tries:${request.headers.get("x-real-ip") || "?"}:${Math.floor(Date.now() / 60000)}`;
  const n = await redis("INCR", who);
  if (n === 1) await redis("EXPIRE", who, 120);
  return n > 10;
}

export const POST = handle(async request => {
  const { box, pub } = (await request.json().catch(() => null)) || {};
  if (typeof box !== "string" || !ID.test(box) || typeof pub !== "string" || !/^[\w-]{87}$/.test(pub)) return answer(400, { error: "bad request" });
  if (await tooMany(request)) return answer(429, { error: "too many" });
  for (let i = 0; i < 5; i++) {
    const code = Array.from({ length: 5 }, () => LETTERS[randomInt(LETTERS.length)]).join("");
    if (await redis("SET", `code:${code}`, `${box}.${pub}`, "EX", 600, "NX")) return answer(200, { code });
  }
  return answer(503, { error: "try again" });
});

export const GET = handle(async request => {
  const code = new URL(request.url).searchParams.get("code") || "";
  if (!/^[A-Z]{5}$/.test(code)) return answer(400, { error: "bad request" });
  if (await tooMany(request)) return answer(429, { error: "too many" });
  const found = await redis("GETDEL", `code:${code}`);
  if (!found) return answer(404, { error: "no such code" });
  const [box, pub] = found.split(".");
  return answer(200, { box, pub });
});
