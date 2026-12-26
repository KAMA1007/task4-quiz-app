/* Paper runner (exam or practice) + past papers imported on this device */
let ex = null;
const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
const btn = (cls, text, fn) => { const b = el("button", cls, text); b.onclick = fn; return b; };
const body = q => [...(q.img ? [Object.assign(el("img", "paper-q"), { src: q.img, alt: "Question" })] : [el("h3", "", q.q)]), ...(q.code ? [el("pre", "code-box", q.code)] : [])];
const picked = q => [...q.sel].sort().map(i => q.opts[i].text).join(", ") || "none";
const key = q => q.opts.filter(o => o.ok).map(o => o.text).join(q.multi ? ", " : " or ");

/* BIT marking. Several answers: right share minus wrong share, never below 0 */
function mark(q) {
  const sel = [...q.sel], good = q.opts.filter(o => o.ok).length, bad = q.opts.length - good;
  if (!q.multi) return sel.length && q.opts[sel[0]].ok ? 1 : 0;
  const r = sel.filter(i => q.opts[i].ok).length;
  return Math.max(0, r / good - (bad ? (sel.length - r) / bad : 0));
}
function run(t, qs, practice, again) {
  qs.forEach(q => { q.sel = new Set(); q.done = false; });
  ex = { t, qs, practice, again, i: 0, end: Date.now() + qs.length * 180000 };
  if (!practice) ex.timer = setInterval(tick, 1000);
  show("exam"); draw();
}
function examStart(id) {
  const t = QUIZ_BANK.find(x => x.id === id);
  run(t, shuffle(t.questions).slice(0, t.paper).map(q => ({ ...q, opts: shuffle(q.options.map((text, i) => ({ text, ok: i === q.answer }))) })), false, () => examStart(id));
}
function pastStart(p, practice) {
  run(p, p.qs.map(q => ({ img: q.img, multi: p.multi, opts: [..."abcde".slice(0, p.n)].map((text, i) => ({ text, ok: q.ok.includes(i) })) })), practice, () => pastStart(p, practice));
}
function left() { const s = Math.max(0, Math.round((ex.end - Date.now()) / 1000)); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`; }
function tick() { if (Date.now() >= ex.end) return finish(); $("exam-clock").textContent = left(); }
function stop() { clearInterval(ex.timer); ex = null; }
function go(i) { ex.i = i; draw(); scrollTo(0, 0); }

function draw() {
  const q = ex.qs[ex.i], head = el("div", "quiz-header"), nums = el("div", "nums"), opts = el("div", q.img ? "bubbles" : "options-grid");
  head.append(el("h2", "", ex.t.title));
  if (!ex.practice) { const c = el("div", "timer", left()); c.id = "exam-clock"; head.append(c); }
  ex.qs.forEach((x, i) => nums.append(btn((x.sel.size ? "done " : "") + (i === ex.i ? "cur" : ""), i + 1, () => go(i))));
  q.opts.forEach((o, i) => {
    const state = q.done ? (o.ok ? " correct" : q.sel.has(i) ? " wrong" : "") : q.sel.has(i) ? " sel" : "";
    const b = btn("option-btn" + state, o.text, () => { if (!q.multi) q.sel.clear(); else if (q.sel.has(i)) { q.sel.delete(i); return draw(); } q.sel.add(i); draw(); });
    b.disabled = q.done; b.setAttribute("aria-pressed", q.sel.has(i)); opts.append(b);
  });
  const prev = btn("btn ghost", "Previous", () => go(ex.i - 1)), next = btn("btn ghost", "Next", () => go(ex.i + 1));
  prev.disabled = !ex.i; next.disabled = ex.i === ex.qs.length - 1;
  const row = el("div", "btn-row"); row.append(prev);
  if (ex.practice) row.append(btn("btn", "Check answer", () => { q.done = true; draw(); }));
  row.append(next);
  const end = el("div", "btn-row");
  end.append(btn("btn", ex.practice ? "Finish" : "Submit paper", () => { const n = ex.qs.filter(x => !x.sel.size).length; if (confirm(n ? `${n} unanswered. Finish anyway?` : "Finish now?")) finish(); }),
    btn("link-btn", "Leave", () => { if (confirm("Leave? Answers will be lost.")) { stop(); show("start"); } }));
  $("exam-screen").replaceChildren(head, nums, ...body(q), ...(q.multi ? [el("p", "sub", "Select one or more answers")] : []), opts,
    ...(q.done && q.explain ? [el("p", "explain-box", q.explain)] : []), row, end);
}
function finish() {
  const { t, qs, practice, again } = ex; stop();
  const pct = Math.round(qs.reduce((n, q) => n + mark(q), 0) / qs.length * 100), correct = qs.filter(q => mark(q) === 1).length;
  const wrong = qs.filter(q => mark(q) < 1), weak = [...new Set(wrong.map(q => q.unit).filter(Boolean))].join(", ");
  if (!practice) {
    const entry = { id: String(Date.now()), topic: t.title + " Exam", score: pct, correct, total: qs.length, date: new Date().toLocaleDateString(),
      name: currentUser ? (currentUser.displayName || currentUser.email.split("@")[0]).slice(0, 24) : ($("player-name").value.trim() || "Player") };
    saveLB([...loadLB(), entry].sort((a, b) => b.score - a.score).slice(0, 50));
    if (currentUser) QuizCloud.saveScore(entry).catch(() => {});
  }
  const list = wrong.map(q => { const d = el("div", "review"); d.append(...body(q), el("p", "", `Your answer: ${picked(q)}. Correct: ${key(q)}. ${q.explain || ""}`)); return d; });
  const row = el("div", "btn-row"); row.append(btn("btn", "Try again", again), btn("btn ghost", "Back to topics", () => show("start")));
  $("exam-screen").replaceChildren(el("h2", "center", `${pct}% (${correct}/${qs.length} fully correct)`), el("p", "sub", weak ? "Revise: " + weak : ""), row, ...list);
}
window.addEventListener("beforeunload", e => { if (ex && !ex.practice) e.preventDefault(); });

/* Past papers stay in this browser (IndexedDB), never in the repository */
const store = (mode, fn) => new Promise((res, rej) => {
  const o = indexedDB.open("quizPast", 1);
  o.onupgradeneeded = () => o.result.createObjectStore("kv"); o.onerror = () => rej(o.error);
  o.onsuccess = () => { const r = fn(o.result.transaction("kv", mode).objectStore("kv")); r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); };
});
async function drawPast() {
  const papers = (await store("readonly", s => s.get("p")).catch(() => null)) || [];
  const file = Object.assign(el("input"), { type: "file", accept: ".json" }), label = el("label", "btn ghost wide", "Import past-papers.json");
  file.hidden = true; label.append(file);
  file.onchange = async () => {
    try { const data = JSON.parse(await file.files[0].text()); if (!data[0]?.qs) throw 0; await store("readwrite", s => s.put(data, "p")); drawPast(); }
    catch { alert("That file could not be imported. Choose past-papers.json."); }
  };
  const grid = el("div", "topic-grid");
  papers.forEach(p => { const c = el("div", "topic-card"), m = el("div", "modes"); m.append(btn("", "Practice", () => pastStart(p, true)), btn("", "Exam", () => pastStart(p, false)));
    c.append(el("strong", "", p.title), el("small", "", `${p.qs.length} questions`), m); grid.append(c); });
  $("past-box").replaceChildren(el("h2", "grid-head", "Past papers"), grid, label);
}
window.addEventListener("DOMContentLoaded", drawPast);
