// The QR code leads to /#<box>.<key>. The part after # never reaches a server. The AI key is encrypted with it here,
// so the letterbox (api/box.js) can't read what it passes on.
const TEXT = {
  en: { noneTitle: "Scan Kordling's code", noneText: "Open Kordling on your computer and scan the QR code it shows with your phone. In the Kordling window, press A to show a new code.",
    title: "Give Kordling a brain", intro: "Pick the AI that Kordling should think with. You can change it later.", which: "Which AI?",
    free: "Free models", freeText: "Costs nothing, but slower and with a daily limit", own: "My own Gemini key", ownText: "From Google AI Studio",
    login: "Continue with OpenRouter", loginText: "OpenRouter runs all of these with one account. You pay it for what you use, and a limit of $5 is filled in for you. Your ChatGPT or Gemini subscription is not used.",
    paste: "Paste your Gemini key", send: "Send to Kordling", getKey: "Get a key from Google AI Studio", busy: "One moment...",
    doneTitle: "Done! Look at Kordling.", doneText: "You can close this page.",
    denied: "You didn't finish signing in. Try again, or pick something else.", badKey: "That doesn't look like a Gemini key. Copy the whole key and try again.",
    login2: "OpenRouter didn't give me a key. Try again.", failed: "I couldn't reach Kordling's mailbox. Check your internet and try again." },
  ru: { noneTitle: "Отсканируй код Кордлинга", noneText: "Открой Кордлинга на компьютере и наведи телефон на QR-код. Чтобы показать новый код, нажми A в окне Кордлинга.",
    title: "Дай Кордлингу мозг", intro: "Выбери нейросеть, которой Кордлинг будет думать. Потом её можно сменить.", which: "Какая нейросеть?",
    free: "Бесплатные модели", freeText: "Ничего не стоят, но медленнее и с дневным лимитом", own: "Мой ключ Gemini", ownText: "Из Google AI Studio",
    login: "Войти через OpenRouter", loginText: "OpenRouter даёт все эти нейросети с одним аккаунтом. Ты платишь ему за использование, лимит $5 уже вписан. Подписка ChatGPT или Gemini не используется.",
    paste: "Вставь ключ Gemini", send: "Отправить Кордлингу", getKey: "Получить ключ в Google AI Studio", busy: "Секунду...",
    doneTitle: "Готово! Посмотри на Кордлинга.", doneText: "Эту страницу можно закрыть.",
    denied: "Вход не завершён. Попробуй ещё раз или выбери другое.", badKey: "Это не похоже на ключ Gemini. Скопируй его целиком и попробуй снова.",
    login2: "OpenRouter не дал ключ. Попробуй ещё раз.", failed: "Не получилось связаться с Кордлингом. Проверь интернет и попробуй ещё раз." },
};
const lang = navigator.language.startsWith("ru") ? "ru" : "en", say = TEXT[lang], $ = id => document.getElementById(id);
document.documentElement.lang = lang;
for (const e of document.querySelectorAll("[data-t]")) e.textContent = say[e.dataset.t];

const base64 = bytes => btoa(String.fromCharCode(...new Uint8Array(bytes))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=/g, "");
const bytes = text => Uint8Array.from(atob(text.replace(/-/g, "+").replace(/_/g, "/")), c => c.charCodeAt(0));
const random = n => base64(crypto.getRandomValues(new Uint8Array(n)));
const picked = () => document.querySelector("[name=brain]:checked").value;

function show(name, problem) {
  for (const id of ["none", "setup", "busy", "done"]) $(id).hidden = id !== name;
  $("problem").hidden = !problem;
  $("problem").textContent = problem || "";
}

async function deliver(brain, key) {
  show("busy");
  try {
    const [box, secret] = code, iv = crypto.getRandomValues(new Uint8Array(12)), utf8 = new TextEncoder();
    const lock = await crypto.subtle.importKey("raw", bytes(secret), "AES-GCM", false, ["encrypt"]);
    const shut = await crypto.subtle.encrypt({ name: "AES-GCM", iv, additionalData: utf8.encode(box) }, lock, utf8.encode(JSON.stringify({ brain, key })));
    const data = base64(new Uint8Array([...iv, ...new Uint8Array(shut)]));
    const r = await fetch("/api/box", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ id: box, data }) });
    if (!r.ok) throw new Error(r.status);
    sessionStorage.clear();
    show("done");
  } catch { show("setup", say.failed); }
}

async function login() {
  const verifier = random(32), state = random(16);
  sessionStorage.login = JSON.stringify({ verifier, state, brain: picked() });
  const challenge = base64(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(verifier)));
  location.href = "https://openrouter.ai/auth?" + new URLSearchParams({ callback_url: location.origin + "/", code_challenge: challenge, code_challenge_method: "S256", state, key_label: "Kordling", limit: "5" });
}

async function backFromLogin(answer) {
  const { verifier, state, brain } = JSON.parse(sessionStorage.login);
  sessionStorage.removeItem("login");
  document.querySelector(`[value="${brain}"]`).checked = true;
  if (!answer.get("code") || answer.get("state") !== state) return show("setup", say.denied);
  show("busy");
  try {
    const r = await fetch("https://openrouter.ai/api/v1/auth/keys", { method: "POST", headers: { "content-type": "application/json" },
      body: JSON.stringify({ code: answer.get("code"), code_verifier: verifier, code_challenge_method: "S256" }) });
    const { key } = await r.json();
    if (!r.ok || !key) throw new Error(r.status);
    await deliver(brain, key);
  } catch { show("setup", say.login2); }
}

function choose() { $("login").hidden = picked() === "gemini-key"; $("paste").hidden = !$("login").hidden; }
$("brains").onchange = choose;
$("openrouter").onclick = login;
$("paste").onsubmit = e => {
  e.preventDefault();
  const key = $("key").value.trim();
  if (/^[\w.-]{20,200}$/.test(key)) deliver("gemini-key", key); else show("setup", say.badKey);
};

if (/^#[\w-]{22}\.[\w-]{43}$/.test(location.hash)) sessionStorage.code = location.hash.slice(1);
const code = (sessionStorage.code || "").split("."), answer = new URLSearchParams(location.search);
history.replaceState(null, "", "/");                     // the code and the login answer don't stay in the address bar
window.onhashchange = () => location.reload();           // another code scanned into the same tab
choose();
if (code.length !== 2) show("none");
else if (sessionStorage.login && answer.size) backFromLogin(answer);
else show("setup");
