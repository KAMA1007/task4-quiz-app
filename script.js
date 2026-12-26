/* ===== Tech Skill Quiz: logic ===== */
const $ = id => document.getElementById(id);
// Small image icons (files in images/icons/) used instead of emoji
const ico = n => { const i = document.createElement("img"); i.src = `images/icons/${n}.svg`; i.alt = ""; i.className = "ico"; return i; };
const setIcoText = (el, name, text) => { el.textContent = ""; el.append(ico(name), text); };
const QUESTIONS_PER_GAME = 10;
const TIME_PER_Q = 15;
const LB_KEY = "techQuizLeaderboard";

// Topic colours + logo files (images/topics/*.svg, logos from Devicon)
const THEMES = {
  "html-css":   { c1: "#f97316", c2: "#ec4899" },
  "javascript": { c1: "#facc15", c2: "#f97316" },
  "web-git":    { c1: "#ef4444", c2: "#7b2ff7" },
  "it-basics":  { c1: "#06b6d4", c2: "#3b82f6" },
  "python":     { c1: "#3b82f6", c2: "#facc15" },
  "csharp":     { c1: "#7b2ff7", c2: "#ec4899" },
  "sql":        { c1: "#14b8a6", c2: "#3b82f6" },
  "cyber":      { c1: "#22c55e", c2: "#0f172a" },
  "it1206":     { c1: "#06b6d4", c2: "#3b82f6" },
  "it1406":     { c1: "#f97316", c2: "#ef4444" },
  "it1506":     { c1: "#14b8a6", c2: "#7b2ff7" },
  "mixed":      { c1: "#00d4ff", c2: "#7b2ff7" },
};
const LOGOS = {
  "html-css": ["html5", "css3"], "javascript": ["javascript"], "web-git": ["git", "github"],
  "it-basics": ["chip"], "python": ["python"], "csharp": ["csharp"], "sql": ["mysql"],
  "cyber": ["shield"], "it1206": ["chip"], "mixed": ["mixed"],
};

// Gradient banner with logo tiles; pass a custom image path to use your own picture instead
function makeBanner(id, custom) {
  const t = THEMES[id] || THEMES.mixed;
  const d = document.createElement("div");
  d.className = "banner";
  d.style.background = `linear-gradient(135deg, ${t.c1}, ${t.c2})`;
  if (custom) { const i = new Image(); i.src = custom; i.alt = ""; i.className = "banner-img"; d.append(i); }
  else (LOGOS[id] || LOGOS.mixed).forEach(n => {
    const w = document.createElement("span"); w.className = "logo-tile";
    const i = new Image(); i.src = `images/topics/${n}.svg`; i.alt = n; w.append(i); d.append(w);
  });
  return d;
}

const shuffle = arr => { const a = [...arr]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const show = name => ["auth", "start", "quiz", "result", "lb", "exam"].forEach(s => $(s + "-screen").hidden = s !== name);

// ---------- State ----------
let topicId = "mixed", questions = [], idx = 0, score = 0, correct = 0;
let answered = false, timer = null, timeLeft = TIME_PER_Q;
let lifelines = { fifty: 1, hint: 1 };

// ---------- Leaderboard (localStorage) ----------
function loadLB() { try { return JSON.parse(localStorage.getItem(LB_KEY)) || []; } catch (e) { return []; } }
function saveLB(list) { try { localStorage.setItem(LB_KEY, JSON.stringify(list)); } catch (e) {} }

function renderLB(el, limit, highlightId) { drawLB(el, loadLB().sort((a, b) => b.score - a.score).slice(0, limit), highlightId); }

async function renderCloudLB(el, mode, highlightId) {
  el.innerHTML = "<p class='lb-empty'>Loading…</p>";
  try { drawLB(el, await (mode === "mine" ? QuizCloud.myScores() : QuizCloud.topScores()), highlightId); }
  catch (e) { el.innerHTML = "<p class='lb-empty'>Could not load online scores. Check your connection and Firestore rules.</p>"; }
}

function drawLB(el, list, highlightId) {
  el.innerHTML = "";
  if (!list.length) { el.innerHTML = "<p class='lb-empty'>No scores yet. Be the first!</p>"; return; }
  list.forEach(e => {
    const li = document.createElement("li");
    if (e.id === highlightId) li.className = "me";
    li.innerHTML = "<span class='nm'></span><span class='pts'></span>";
    li.querySelector(".nm").textContent = e.name;
    const sm = document.createElement("small");
    sm.textContent = `${e.topic} · ${e.correct}/${e.total} · ${e.date}`;
    li.querySelector(".nm").appendChild(sm);
    li.querySelector(".pts").textContent = e.score + " pts";
    el.appendChild(li);
  });
}

// ---------- Start screen ----------
function buildTopics() {
  const totalQs = QUIZ_BANK.reduce((n, t) => n + t.questions.length, 0);
  $("stats").innerHTML = `<div><b>${QUIZ_BANK.length}</b><span>Topics</span></div><div><b>${totalQs}</b><span>Questions</span></div><div><b>${TIME_PER_Q}s</b><span>Per question</span></div>`;
  const grid = $("topic-grid");
  grid.innerHTML = "";
  [...QUIZ_BANK.filter(t => !t.bit), { id: "mixed", title: "Mixed Challenge", description: "Random from every topic", questions: [] }].forEach(t => {
    const total = t.id === "mixed" ? QUIZ_BANK.filter(x => !x.bit).reduce((n, x) => n + x.questions.length, 0) : t.questions.length;
    const b = document.createElement("button");
    b.className = "topic-card";
    b.innerHTML = `<strong></strong><small></small>`;
    b.prepend(makeBanner(t.id));
    b.querySelector("strong").textContent = t.title;
    b.querySelector("small").textContent = `${total} questions · ${t.description}`;
    b.addEventListener("click", () => startQuiz(t.id));
    grid.appendChild(b);
  });
  grid.append(el("h2", "grid-head", "BIT Semester 1"));
  QUIZ_BANK.filter(t => t.bit).forEach(t => {
    const card = el("div", "topic-card"), modes = el("div", "modes");
    modes.append(btn("", "Practice", () => startQuiz(t.id)), btn("", "Exam", () => examStart(t.id)));
    card.append(makeBanner(t.id), el("strong", "", t.title), el("small", "", `${t.questions.length} questions`), modes);
    grid.append(card);
  });
}

// ---------- Quiz flow ----------
function startQuiz(id) {
  topicId = id;
  const pool = QUIZ_BANK
    .filter(t => id === "mixed" ? !t.bit : t.id === id)
    .flatMap(t => t.questions.map(q => ({ ...q, topic: t.id })));
  questions = shuffle(pool).slice(0, QUIZ_BANK.find(t => t.id === id)?.bit ? 15 : QUESTIONS_PER_GAME).map(q => ({
    ...q, opts: shuffle(q.options.map((text, i) => ({ text, ok: i === q.answer })))
  }));
  idx = 0; score = 0; correct = 0;
  lifelines = { fifty: 1, hint: 1 };
  $("category-badge").textContent = id === "mixed" ? "Mixed Challenge" : QUIZ_BANK.find(t => t.id === id).title;
  $("total-q").textContent = questions.length;
  show("quiz");
  loadQuestion();
}

function loadQuestion() {
  answered = false;
  const q = questions[idx];
  $("current-q").textContent = idx + 1;
  $("progress").style.width = (idx / questions.length * 100) + "%";
  $("score-live").textContent = "Score: " + score;
  $("banner-box").replaceChildren(makeBanner(q.topic, q.img));
  $("code-box").hidden = !q.code;
  $("code-box").textContent = q.code || "";
  $("question-text").textContent = q.q;
  $("hint-text").hidden = true;
  $("explain-text").hidden = true;
  $("next-btn").disabled = true;
  $("next-btn").textContent = idx === questions.length - 1 ? "Finish Quiz" : "Next Question";
  $("fifty-btn").disabled = lifelines.fifty < 1;
  $("hint-btn").disabled = lifelines.hint < 1;

  const grid = $("options-grid");
  grid.innerHTML = "";
  q.opts.forEach((o, i) => {
    const btn = document.createElement("button");
    btn.className = "option-btn";
    btn.textContent = o.text;
    btn.addEventListener("click", () => pick(i));
    grid.appendChild(btn);
  });
  startTimer();
}

function startTimer() {
  clearInterval(timer);
  const untimed = !!QUIZ_BANK.find(t => t.id === topicId)?.bit;   // BIT practice has no timer
  $("timer").hidden = untimed;
  timeLeft = untimed ? 0 : TIME_PER_Q;
  if (untimed) return;
  const tick = () => {
    $("time-left").textContent = timeLeft;
    $("timer").classList.toggle("warn", timeLeft <= 5);
  };
  tick();
  timer = setInterval(() => {
    timeLeft--; tick();
    if (timeLeft <= 0) pick(-1);
  }, 1000);
}

function pick(i) {
  if (answered) return;
  answered = true;
  clearInterval(timer);
  const q = questions[idx];
  const btns = [...$("options-grid").children];
  btns.forEach((b, j) => { b.disabled = true; if (q.opts[j].ok) b.classList.add("correct"); });

  let msg = "", ic = "check";
  if (i === -1) { msg = "Time's up! "; ic = "clock"; }
  else if (q.opts[i].ok) {
    const gain = 10 + Math.floor(timeLeft / 3);   // 10 base + up to 5 speed bonus
    score += gain; correct++;
    msg = `Correct! +${gain} pts. `;
  } else { btns[i].classList.add("wrong"); msg = "Wrong. "; ic = "cross"; }

  $("score-live").textContent = "Score: " + score;
  setIcoText($("explain-text"), ic, msg + (q.explain || ""));
  $("explain-text").hidden = false;
  $("hint-text").hidden = true;
  $("fifty-btn").disabled = true;
  $("hint-btn").disabled = true;
  $("next-btn").disabled = false;
}

// ---------- Lifelines ----------
$("fifty-btn").addEventListener("click", () => {
  if (answered || lifelines.fifty < 1) return;
  lifelines.fifty--;
  const q = questions[idx];
  const btns = [...$("options-grid").children];
  shuffle(q.opts.map((o, j) => j).filter(j => !q.opts[j].ok)).slice(0, 2).forEach(j => {
    btns[j].classList.add("gone"); btns[j].disabled = true;
  });
  $("fifty-btn").disabled = true;
});

$("hint-btn").addEventListener("click", () => {
  if (answered || lifelines.hint < 1) return;
  lifelines.hint--;
  const q = questions[idx];
  const first = q.opts.find(o => o.ok).text.trim()[0];
  setIcoText($("hint-text"), "bulb", q.hint || `The correct answer starts with "${first}".`);
  $("hint-text").hidden = false;
  $("hint-btn").disabled = true;
});

$("next-btn").addEventListener("click", () => {
  idx++;
  idx < questions.length ? loadQuestion() : showResult();
});

// ---------- Result ----------
function showResult() {
  $("progress").style.width = "100%";
  const total = questions.length;
  const pct = correct / total;
  $("score").textContent = score;
  $("correct-count").textContent = correct;
  $("max-score").textContent = total;
  const [ri, rt] = pct === 1 ? ["medal", "Perfect!"] : pct >= 0.7 ? ["flame", "Great job!"] : pct >= 0.4 ? ["star", "Good effort, keep practising!"] : ["bulb", "Keep learning, you'll get there!"];
  setIcoText($("result-remark"), ri, rt);

  const entry = {
    id: Date.now() + "-" + Math.random().toString(36).slice(2, 6),
    name: currentUser ? (currentUser.displayName || currentUser.email.split("@")[0]).slice(0, 24) : ($("player-name").value.trim() || "Player"),
    topic: $("category-badge").textContent,
    score, correct, total,
    date: new Date().toLocaleDateString(),
  };
  const list = loadLB(); list.push(entry);
  saveLB(list.sort((a, b) => b.score - a.score).slice(0, 50));
  show("result");
  if (currentUser) {
    $("result-lb").innerHTML = "<p class='lb-empty'>Saving your score…</p>";
    QuizCloud.saveScore(entry)
      .then(id => renderCloudLB($("result-lb"), "global", id))
      .catch(() => renderLB($("result-lb"), 5, entry.id));
  } else renderLB($("result-lb"), 5, entry.id);
}

// ---------- Buttons ----------
$("quit-btn").addEventListener("click", () => {
  if (!confirm("Leave this quiz and go back to the topics? Your progress will be lost.")) return;
  clearInterval(timer);
  show("start");
});
$("retry-btn").addEventListener("click", () => startQuiz(topicId));
$("home-btn").addEventListener("click", () => show("start"));
$("show-lb").addEventListener("click", () => openLB("global"));
$("back-btn").addEventListener("click", () => show("start"));
$("clear-lb").addEventListener("click", () => {
  if (confirm("Clear the whole leaderboard?")) { saveLB([]); renderLB($("lb-list"), 10); }
});

// ---------- Leaderboard screen ----------
function openLB(mode) {
  mode = currentUser ? mode : "local";
  $("lb-tabs").hidden = !currentUser;
  $("clear-lb").hidden = mode !== "local";
  document.querySelectorAll(".tab").forEach(t => t.classList.toggle("active", t.dataset.mode === mode));
  mode === "local" ? renderLB($("lb-list"), 10) : renderCloudLB($("lb-list"), mode);
  show("lb");
}
document.querySelectorAll(".tab").forEach(t => t.addEventListener("click", () => openLB(t.dataset.mode)));

// ---------- Login / Sign up ----------
let currentUser = null, guest = false, signupMode = false;

window.addEventListener("authchange", e => {
  currentUser = e.detail;
  if (currentUser) {
    guest = false;
    setIcoText($("user-label"), "user", currentUser.displayName || currentUser.email);
    $("logout-btn").textContent = "Logout";
    $("player-name").hidden = true;
    show("start");
  } else if (!guest) show("auth");
});

function friendly(e) {
  if (e instanceof ReferenceError) return "Online services did not load. Check your internet, or play as guest.";
  const map = {
    "auth/invalid-credential": "Wrong email or password.",
    "auth/email-already-in-use": "That email already has an account. Try logging in.",
    "auth/weak-password": "Password must be at least 6 characters.",
    "auth/invalid-email": "Please enter a valid email.",
    "auth/popup-closed-by-user": "Google sign-in was cancelled.",
    "auth/unauthorized-domain": "This domain is not authorised in Firebase (Authentication > Settings).",
    "auth/too-many-requests": "Too many attempts. Try again in a moment.",
  };
  return map[e.code] || e.message || "Something went wrong.";
}
async function doAuth(fn) {
  $("auth-msg").hidden = true;
  try { await fn(); } catch (e) { $("auth-msg").textContent = friendly(e); $("auth-msg").hidden = false; }
}

$("auth-submit").addEventListener("click", () => doAuth(() => {
  const email = $("auth-email").value.trim(), pw = $("auth-pass").value;
  if (!signupMode) return QuizCloud.signIn(email, pw);
  const name = $("auth-name").value.trim();
  if (!name) throw { message: "Please enter a display name." };
  return QuizCloud.signUp(name, email, pw);
}));
$("google-btn").addEventListener("click", () => doAuth(() => QuizCloud.google()));
$("auth-toggle").addEventListener("click", e => {
  e.preventDefault();
  signupMode = !signupMode;
  $("auth-name").hidden = !signupMode;
  $("auth-submit").textContent = signupMode ? "Create Account" : "Login";
  $("auth-switch-text").textContent = signupMode ? "Already have an account?" : "New here?";
  $("auth-toggle").textContent = signupMode ? "Login" : "Create an account";
  $("auth-msg").hidden = true;
});
$("guest-btn").addEventListener("click", () => {
  guest = true;
  setIcoText($("user-label"), "user", "Guest");
  $("logout-btn").textContent = "Login";
  $("player-name").hidden = false;
  show("start");
});
$("logout-btn").addEventListener("click", () => {
  if (currentUser) { guest = false; QuizCloud.signOut(); } else show("auth");
});

// ---------- Dark / light theme ----------
function applyTheme(t) {
  document.documentElement.dataset.theme = t;
  $("theme-ico").src = `images/icons/${t === "dark" ? "sun" : "moon"}.svg`;
  try { localStorage.setItem("quizTheme", t); } catch (e) {}
}
let savedTheme = null;
try { savedTheme = localStorage.getItem("quizTheme"); } catch (e) {}
applyTheme(savedTheme || (matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark"));
$("theme-btn").addEventListener("click", () => applyTheme(document.documentElement.dataset.theme === "dark" ? "light" : "dark"));

window.addEventListener("DOMContentLoaded", buildTopics);
show("auth");
