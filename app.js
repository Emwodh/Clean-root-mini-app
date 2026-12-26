const $ = id => document.getElementById(id);
const tg = window.Telegram?.WebApp;
const inTelegram = Boolean(tg?.initData);

function load(key, fallback) {
  try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; }
}
function store(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)); } catch {}
}

let grade = load("grade", 9), filter = "All", current;
const saved = new Set(load("saved", [])), done = new Set(load("done", []));

function setTheme() {
  const dark = inTelegram ? tg.colorScheme === "dark" : matchMedia("(prefers-color-scheme: dark)").matches;
  document.documentElement.dataset.theme = dark ? "dark" : "light";
}
setTheme();
if (inTelegram) { tg.ready(); tg.expand(); tg.onEvent("themeChanged", setTheme); }

for (let g = 5; g <= 12; g++) $("grade").add(new Option(g, g));
$("grade").value = grade;
$("grade").onchange = e => { grade = Number(e.target.value); store("grade", grade); render(); };
$("search").oninput = render;

function render() {
  const inGrade = TOPICS.filter(t => t.grades.includes(grade));
  const names = ["All", ...new Set(inGrade.map(t => t.subject)), "Saved"];
  if (!names.includes(filter)) filter = "All";
  $("filters").replaceChildren(...names.map(name => {
    const b = document.createElement("button");
    b.textContent = name;
    b.setAttribute("aria-pressed", name === filter);
    b.onclick = () => { filter = name; render(); };
    return b;
  }));
  const query = $("search").value.trim().toLowerCase();
  const list = inGrade.filter(t =>
    (filter === "All" || (filter === "Saved" ? saved.has(t.id) : t.subject === filter)) &&
    `${t.title} ${t.subject} ${t.body}`.toLowerCase().includes(query));
  $("list").replaceChildren(...list.map(t => {
    const li = document.createElement("li"), b = document.createElement("button"), s = document.createElement("small");
    s.textContent = t.subject + (done.has(t.id) ? " ✓ done" : "");
    b.append(t.title, s);
    b.onclick = () => open(t);
    li.append(b);
    return li;
  }));
  $("status").textContent = list.length
    ? `${inGrade.filter(t => done.has(t.id)).length} of ${inGrade.length} Grade ${grade} lessons done`
    : "No lessons here yet. Try another subject, grade or search.";
}

function labels() {
  $("save").textContent = saved.has(current.id) ? "Remove from saved" : "Save";
  $("done").textContent = done.has(current.id) ? "Mark as not done" : "Mark as done";
}
function toggle(set, key) {
  set.has(current.id) ? set.delete(current.id) : set.add(current.id);
  store(key, [...set]); labels(); render();
}
function open(t) {
  current = t;
  $("title").textContent = t.title;
  $("body").textContent = t.body;
  $("question").textContent = t.q;
  $("answer").textContent = t.a;
  document.querySelector("details").open = false;
  labels();
  $("lesson").showModal();
  if (inTelegram) tg.BackButton.show();
}
const close = () => $("lesson").close();
$("close").onclick = close;
$("lesson").onclose = () => { if (inTelegram) tg.BackButton.hide(); };
if (inTelegram) tg.BackButton.onClick(close);
$("save").onclick = () => toggle(saved, "saved");
$("done").onclick = () => toggle(done, "done");
render();
