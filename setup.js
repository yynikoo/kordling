// The five letters (api/code.js) lead to a Kordling's letterbox and public key. From it the phone and Kordling both work out the
// same secret, which this browser keeps with the Kordling. Everything they send each other is encrypted with it, so the website
// (api/box.js, api/state.js) can't read what it passes on.
const TEXT = {
  en: { add: "Add", empty: "No Kordling here yet. Press Add to connect one.",
    noneTitle: "Type Kordling's code", noneText: "Kordling shows five letters on your computer. Press A in its window to get new ones.", open: "Connect",
    noCode: "That code is wrong, used or too old. Check it, or get a new one in Kordling.", slow: "Too many tries. Wait a minute, then try again.",
    on: "On", off: "Off, last seen", waiting: "Waiting for Kordling...", noBrain: "No AI yet", freeName: "Free models",
    which: "Which AI?", free: "Free models", freeText: "Costs nothing, but slower and with a daily limit", own: "My own Gemini key", ownText: "From Google AI Studio",
    same: "Use this AI", login: "Continue with OpenRouter", again: "Sign in to OpenRouter again",
    loginText: "OpenRouter runs all of these with one account. You pay it for what you use, and a limit of $5 is filled in for you. Your ChatGPT or Gemini subscription is not used.",
    paste: "Paste your Gemini key", send: "Send to Kordling", getKey: "Get a key from Google AI Studio", busy: "One moment...",
    count: "Step {n} of 3", keyTitle: "Paste your API key", keyText: "A Gemini key, or an OpenRouter key for ChatGPT, Claude, Qwen and more.", keepAi: "Leave it empty to keep {ai}.", noKey: "Paste a key first, or continue with OpenRouter.",
    nameTitle: "Name your Kordling", nameText: "This is how you find it in My Kordlings.", voiceTitle: "Pick a voice", silent: "No voice, only text",
    next: "Next", finish: "Setup", back: "Back", unfinished: "Not set up yet", status: "Status", ai: "AI", muted: "Off",
    voice: "Voice", speaks: "Say answers out loud", who: "Which voice?", name: "Name on this page", rename: "Save name", forget: "Disconnect this Kordling",
    sure: "Disconnect this Kordling? You need a new code to connect it again.",
    sending: "Sending...", saved: "Saved. Kordling has it.", later: "Kordling isn't answering. It gets this when you open it within a day.",
    denied: "You didn't finish signing in. Try again, or pick something else.", badKey: "That key doesn't look right. Copy the whole key and try again. A key from OpenAI or Anthropic doesn't work here.",
    login2: "OpenRouter didn't give me a key. Try again.", failed: "I couldn't reach the website. Check your internet and try again.", full: "This browser doesn't let me remember your Kordling. Turn off private browsing and try again." },
  ru: { add: "Добавить", empty: "Здесь пока нет Кордлингов. Нажми «Добавить», чтобы подключить.",
    noneTitle: "Введи код Кордлинга", noneText: "Кордлинг показывает пять букв на компьютере. Чтобы получить новые, нажми A в его окне.", open: "Подключить",
    noCode: "Код неверный, уже использован или устарел. Проверь его или получи новый в Кордлинге.", slow: "Слишком много попыток. Подожди минуту и попробуй снова.",
    on: "Включён", off: "Выключен, был в сети", waiting: "Жду Кордлинга...", noBrain: "Нейросеть не выбрана", freeName: "Бесплатные модели",
    which: "Какая нейросеть?", free: "Бесплатные модели", freeText: "Ничего не стоят, но медленнее и с дневным лимитом", own: "Мой ключ Gemini", ownText: "Из Google AI Studio",
    same: "Выбрать эту нейросеть", login: "Войти через OpenRouter", again: "Войти в OpenRouter заново",
    loginText: "OpenRouter даёт все эти нейросети с одним аккаунтом. Ты платишь ему за использование, лимит $5 уже вписан. Подписка ChatGPT или Gemini не используется.",
    paste: "Вставь ключ Gemini", send: "Отправить Кордлингу", getKey: "Получить ключ в Google AI Studio", busy: "Секунду...",
    count: "Шаг {n} из 3", keyTitle: "Вставь API-ключ", keyText: "Ключ Gemini или ключ OpenRouter, чтобы были ChatGPT, Claude, Qwen и другие.", keepAi: "Оставь пустым, чтобы не менять {ai}.", noKey: "Сначала вставь ключ или войди через OpenRouter.",
    nameTitle: "Как назвать Кордлинга?", nameText: "Под этим именем он будет в My Kordlings.", voiceTitle: "Выбери голос", silent: "Без голоса, только текст",
    next: "Дальше", finish: "Setup", back: "Назад", unfinished: "Ещё не настроен", status: "Статус", ai: "Нейросеть", muted: "Выключен",
    voice: "Голос", speaks: "Говорить вслух", who: "Какой голос?", name: "Имя на этой странице", rename: "Сохранить имя", forget: "Отключить этого Кордлинга",
    sure: "Отключить этого Кордлинга? Чтобы подключить снова, понадобится новый код.",
    sending: "Отправляю...", saved: "Сохранено. Кордлинг получил.", later: "Кордлинг не отвечает. Он получит это, если открыть его в течение суток.",
    denied: "Вход не завершён. Попробуй ещё раз или выбери другое.", badKey: "Ключ не подходит. Скопируй его целиком и попробуй снова. Ключи OpenAI и Anthropic здесь не работают.",
    login2: "OpenRouter не дал ключ. Попробуй ещё раз.", failed: "Не получилось связаться с сайтом. Проверь интернет и попробуй ещё раз.", full: "Браузер не даёт запомнить Кордлинга. Выключи приватный режим и попробуй ещё раз." },
};
const lang = navigator.language.startsWith("ru") ? "ru" : "en", say = TEXT[lang], $ = id => document.getElementById(id);
const BRAINS = { chatgpt: "ChatGPT", gemini: "Gemini", claude: "Claude", qwen: "Qwen", free: say.freeName, "gemini-key": "Gemini" };
document.documentElement.lang = lang;
for (const e of document.querySelectorAll("[data-t]")) e.textContent = say[e.dataset.t];

const base64 = bytes => btoa(String.fromCharCode(...new Uint8Array(bytes))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=/g, "");
const bytes = text => Uint8Array.from(atob(text.replace(/-/g, "+").replace(/_/g, "/")), c => c.charCodeAt(0));
const random = n => base64(crypto.getRandomValues(new Uint8Array(n))), utf8 = text => new TextEncoder().encode(text);
const sleep = ms => new Promise(done => setTimeout(done, ms));
const picked = () => document.querySelector("[name=brain]:checked")?.value;

// ---- the Kordlings this browser knows: { id, secret, name, ready }, ready: false until Setup was pressed ----
function mine() { try { return JSON.parse(localStorage.kordlings || "[]"); } catch { return []; } }
function keep(list) { localStorage.kordlings = JSON.stringify(list); }

// ---- talking with one ----
const lock = (k, use) => crypto.subtle.importKey("raw", bytes(k.secret), "AES-GCM", false, [use]);

async function send(k, message, pub = "") {
  const iv = crypto.getRandomValues(new Uint8Array(12)), n = random(9);
  const shut = await crypto.subtle.encrypt({ name: "AES-GCM", iv, additionalData: utf8(k.id) }, await lock(k, "encrypt"), utf8(JSON.stringify({ ...message, n })));
  const data = base64(new Uint8Array([...bytes(pub), ...iv, ...new Uint8Array(shut)]));
  const r = await fetch("/api/box", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ id: k.id, data }) });
  if (!r.ok) throw new Error(r.status);
  return n;
}

async function look(k) {                                 // what it last said about itself, or null
  const r = await fetch("/api/state?id=" + k.id);
  if (r.status === 204) return null;
  if (!r.ok) throw new Error(r.status);
  const key = await lock(k, "decrypt");
  for (const part of (await r.json()).data.split(".")) {  // one for each connected phone
    const raw = bytes(part);
    let s;
    try { s = JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({ name: "AES-GCM", iv: raw.slice(0, 12), additionalData: utf8(k.id + ":state") }, key, raw.slice(12)))); } catch { continue; }
    if (!s.gone) return s;
    drop(k);
    return null;
  }
  return null;
}

function drop(k) {                                       // Kordling was unlinked in its own window
  keep(mine().filter(m => m.secret !== k.secret));
  if (location.hash.slice(1) === k.id) location.hash = "list"; else if (!$("list").hidden) list();
}

const isOn = s => Date.now() / 1000 - s.at < 300;        // it reports every two minutes
const about = s => !s ? say.waiting : (isOn(s) ? say.on : `${say.off} ${new Date(s.at * 1000).toLocaleString(lang, { dateStyle: "short", timeStyle: "short" })}`) + " · " + (BRAINS[s.brain] || say.noBrain);

// ---- the pages ----
let page = 0, changes = 0, current = null, state = null;              // page changes with every page, so that waiting for the last one stops

function show(name, problem) {
  for (const id of ["list", "none", "steps", "setup", "busy"]) $(id).hidden = id !== name;
  $("problem").hidden = !problem;
  $("problem").textContent = problem || "";
  for (const [link, on] of [["toList", name === "list" || name === "setup" || name === "steps"], ["toAdd", name === "none"]]) on ? $(link).setAttribute("aria-current", "page") : $(link).removeAttribute("aria-current");
  if (problem) scrollTo(0, 0);
}

function route() {
  page++;
  const where = location.hash.slice(1), k = mine().find(k => k.id === where);
  if (k) k.ready === false ? steps(k, 1) : open(k);
  else if (where === "add" || (where !== "list" && !mine().length)) show("none");
  else list();
}

function list() {
  show("list");
  $("empty").hidden = mine().length > 0;
  $("cards").replaceChildren(...mine().map(k => {
    const row = document.createElement("li"), a = document.createElement("a"), small = document.createElement("small");
    a.href = "#" + k.id;
    small.textContent = say.waiting;
    a.append(k.name, small);
    row.append(a);
    if (k.ready === false) { small.textContent = say.unfinished; return row; }
    look(k).then(s => { small.textContent = about(s); small.classList.toggle("on", !!s && isOn(s)); }, () => { small.textContent = say.failed; });
    return row;
  }));
}

function draw() {                                        // the settings as Kordling last told them
  $("tileOn").textContent = about(state).split(" · ")[0];
  $("tileOn").classList.toggle("on", !!state && isOn(state));
  $("tileAi").textContent = !state ? "..." : BRAINS[state.brain] || say.noBrain;
  $("tileVoice").textContent = !state ? "..." : state.voice ? state.who : say.muted;
  $("sound").hidden = !state;
  if (!state) return;
  $("speaks").checked = state.voice;
  $("who").replaceChildren(...state.voices.map(v => new Option(v, v, false, v === state.who)));
}

function told(s) {                                       // news from Kordling
  if (s.brain && s.brain !== state?.brain) document.querySelector(`#brains [value="${s.brain}"]`).checked = true;
  state = s;
  draw();
  choose();
}

async function open(k, problem) {
  const here = page;
  if (current?.id !== k.id) state = null;
  current = k;
  $("title").textContent = $("name").value = k.name;
  $("saved").hidden = true;
  draw();
  choose();
  show("setup", problem);
  while (page === here) {
    try {
      const s = await look(k);
      if (page !== here) return;
      if (s && s.at !== state?.at) told(s);
    } catch {}
    await sleep(state ? 20000 : 3000);
  }
}

// ---- the first setup: key, name, voice, and then everything is sent at once ----
let step = 1;
const kindOf = key => /^sk-or-[\w-]{20,190}$/.test(key) ? "openrouter" : /^(?!sk-)[\w.-]{20,200}$/.test(key) ? "gemini" : "";

function drawStep(problem) {
  for (const n of [1, 2, 3]) $("step" + n).hidden = n !== step;
  $("count").textContent = say.count.replace("{n}", step);
  $("next").textContent = step === 3 ? say.finish : say.next;
  $("back").hidden = step === 1;
  $("models").hidden = kindOf($("apiKey").value.trim()) !== "openrouter";
  $("signIn").hidden = !$("models").hidden;
  $("keep").hidden = !state?.brain;
  if (state?.brain) $("keep").textContent = say.keepAi.replace("{ai}", BRAINS[state.brain]);
  show("steps", problem);
}

async function steps(k, first, problem) {
  const here = page;
  if (current?.id !== k.id) { state = null; $("apiKey").value = ""; $("newName").value = k.name; $("voices").replaceChildren(); }
  current = k;
  step = first;
  $("voiceWait").hidden = !!state;
  drawStep(problem);
  while (page === here && !state) {                      // its voices come from Kordling itself
    const s = await look(k).catch(() => null);
    if (page !== here) return;
    if (!s) { await sleep(2000); continue; }
    state = s;
    $("voiceWait").hidden = true;
    $("voices").replaceChildren(...[...s.voices, ""].map(v => {
      const label = document.createElement("label"), input = document.createElement("input"), span = document.createElement("span");
      label.className = "pick";
      Object.assign(input, { type: "radio", name: "newVoice", value: v, checked: v === (s.voice ? s.who : "") });
      span.textContent = v || say.silent;
      label.append(input, span);
      return label;
    }));
    if (!$("steps").hidden) drawStep($("problem").textContent);
  }
}

async function nextStep() {
  const key = $("apiKey").value.trim(), kind = kindOf(key);
  if (step === 1 && !key && !state?.brain) return drawStep(say.noKey);
  if (step === 1 && key && !kind) return drawStep(say.badKey);
  if (step < 3) { step++; drawStep(); return $(step === 2 ? "newName" : "next").focus(); }
  const voice = document.querySelector("[name=newVoice]:checked")?.value, k = current, here = page;
  const message = { ...(kind && { brain: kind === "gemini" ? "gemini-key" : $("model").value, key }), ...(voice !== undefined && { voice: !!voice }), ...(voice && { who: voice }) };
  show("busy");
  try {
    const n = await send(k, message), done = { ...k, name: $("newName").value.trim() || k.name, ready: true };
    keep(mine().map(m => m.id === k.id ? done : m));
    $("apiKey").value = "";
    if (page !== here) return;
    page++;
    open(done);
    confirmed(n);
  } catch { if (page === here) drawStep(say.failed); }
}

async function change(message) {
  const here = page;
  try { await confirmed(send(current, message)); }
  catch { if (page === here) { $("saved").hidden = true; show("setup", say.failed); } }
}

async function confirmed(sent) {                         // waits until Kordling says it has what was sent
  const k = current, here = page, me = ++changes, latest = () => page === here && changes === me;      // an older change is done when the newest is
  const tell = text => { if (latest()) { $("saved").hidden = false; $("saved").textContent = text; } };
  $("problem").hidden = true;
  tell(say.sending);
  const n = await sent;
  for (let i = 0; i < 15; i++) {
    await sleep(2000);
    if (!latest()) return;
    const s = await look(k).catch(() => null);
    if (s?.n !== n) continue;
    if (!latest()) return;
    told(s);
    tell(say.saved);
    await sleep(4000);
    if (latest()) $("saved").hidden = true;
    return;
  }
  tell(say.later);
}

async function connect() {
  const looksLike = "АВЕКМНРСТУХ", letters = $("letters").value.toUpperCase().replace(/[А-Я]/g, c => "ABEKMHPCTYX"[looksLike.indexOf(c)] || "").replace(/[^A-Z]/g, "");
  if (letters.length !== 5) return show("none", say.noCode);
  show("busy");
  try {
    const r = await fetch("/api/code?code=" + letters);
    if (r.status === 404 || r.status === 429) return show("none", r.status === 404 ? say.noCode : say.slow);
    if (!r.ok) throw new Error(r.status);
    const { box, pub } = await r.json(), curve = { name: "ECDH", namedCurve: "P-256" };
    const pair = await crypto.subtle.generateKey(curve, false, ["deriveBits"]);
    const shared = await crypto.subtle.deriveBits({ name: "ECDH", public: await crypto.subtle.importKey("raw", bytes(pub), curve, false, []) }, pair.privateKey, 256);
    const secret = await crypto.subtle.deriveBits({ name: "HKDF", hash: "SHA-256", salt: new Uint8Array(), info: utf8(box) },
      await crypto.subtle.importKey("raw", shared, "HKDF", false, ["deriveBits"]), 256);
    const old = mine(), before = old.find(k => k.id === box);
    const k = { id: box, secret: base64(secret), name: before?.name || "Kordling" + (old.length ? ` ${old.length + 1}` : ""), ready: before ? before.ready : false };
    try { keep([...old.filter(k => k.id !== box), k]); } catch { return show("none", say.full); }
    await send(k, { hello: true }, base64(await crypto.subtle.exportKey("raw", pair.publicKey)));
    $("letters").value = "";
    location.hash = box;
    if (before) route();
  } catch { show("none", say.failed); }
}

async function login() {
  const verifier = random(32), state = random(16);
  sessionStorage.login = JSON.stringify({ verifier, state, brain: picked(), id: current.id });
  const challenge = base64(await crypto.subtle.digest("SHA-256", utf8(verifier)));
  location.href = "https://openrouter.ai/auth?" + new URLSearchParams({ callback_url: location.origin + "/", code_challenge: challenge, code_challenge_method: "S256", state, key_label: "Kordling", limit: "5" });
}

async function backFromLogin(answer) {
  const login = JSON.parse(sessionStorage.login), k = mine().find(k => k.id === login.id);
  sessionStorage.removeItem("login");
  if (!k) return route();
  history.replaceState(null, "", "/#" + k.id);
  page++;
  const first = k.ready === false;                       // in the first setup the new key goes into its field, to be sent with the rest
  if (!first) document.querySelector(`#brains [value="${login.brain}"]`).checked = true;
  if (!answer.get("code") || answer.get("state") !== login.state) return first ? steps(k, 1, say.denied) : open(k, say.denied);
  show("busy");
  try {
    const r = await fetch("https://openrouter.ai/api/v1/auth/keys", { method: "POST", headers: { "content-type": "application/json" },
      body: JSON.stringify({ code: answer.get("code"), code_verifier: login.verifier, code_challenge_method: "S256" }) });
    const { key } = await r.json();
    if (!r.ok || !key) throw new Error(r.status);
    if (first) { steps(k, 1); $("apiKey").value = key; drawStep(); return; }
    open(k);
    change({ brain: login.brain, key });
  } catch { first ? steps(k, 1, say.login2) : open(k, say.login2); }
}

function choose() {
  const own = picked() === "gemini-key", signedIn = !!state?.brain && state.brain !== "gemini-key";
  $("login").hidden = own;
  $("paste").hidden = !own;
  $("same").hidden = !signedIn;                          // another model from the same account needs no new key
  $("openrouter").textContent = signedIn ? say.again : say.login;
  $("openrouter").classList.toggle("plain", signedIn);
}

$("steps").onsubmit = e => { e.preventDefault(); nextStep(); };
$("back").onclick = () => { step--; drawStep(); };
$("apiKey").oninput = () => drawStep();
$("signIn").onclick = login;
$("brains").onchange = choose;
$("same").onclick = () => change({ brain: picked() });
$("openrouter").onclick = login;
$("speaks").onchange = () => change({ voice: $("speaks").checked });
$("who").onchange = () => change({ who: $("who").value });
$("none").onsubmit = e => { e.preventDefault(); connect(); };
$("paste").onsubmit = e => {
  e.preventDefault();
  const key = $("key").value.trim();
  if (kindOf(key) !== "gemini") return show("setup", say.badKey);
  $("key").value = "";
  change({ brain: "gemini-key", key });
};
$("rename").onsubmit = e => {
  e.preventDefault();
  const name = $("name").value.trim();
  if (!name) return;
  keep(mine().map(k => k.id === current.id ? { ...k, name } : k));
  current.name = $("title").textContent = name;
};
$("forget").onclick = () => {
  if (!confirm(say.sure)) return;
  send(current, { bye: true }).catch(() => {});          // it stops listening to this phone
  keep(mine().filter(k => k.id !== current.id));
  location.hash = "list";
};
window.onhashchange = route;

const answer = new URLSearchParams(location.search);
if (answer.size) history.replaceState(null, "", "/" + location.hash);      // the login answer doesn't stay in the address bar
if (sessionStorage.login && answer.size) backFromLogin(answer); else route();
