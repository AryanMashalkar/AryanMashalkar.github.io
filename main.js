/* ============================================================
   Aryan Mashalkar — interactive terminal portfolio
   No framework, no build step. Edit LINKS/DATA and you're done.
   ============================================================ */

const LINKS = {
  github:   "https://github.com/AryanMashalkar",
  linkedin: "https://linkedin.com/in/aryan-mashalkar",
  email:    "aryanmashalkar27@gmail.com",
  // add when you have them:
  twitter:  "",
  resume:   "",           // e.g. a Drive share link
};

const ME = {
  name:     "Aryan Mashalkar",
  tagline:  "I build systems that have to survive contact with reality.",
  location: "Pune, Maharashtra, India",
  school:   "Pune Institute of Computer Technology (PICT)",
  degree:   "B.Tech, Electronics & Telecommunication Engineering",
  grad:     "Expected 2027",
  cgpa:     "7.54 / 10",
  blurb:
    "I like problems where the hard part isn't the model, it's everything around it: " +
    "concurrency, state that survives a restart, and the edge case that only appears " +
    "once you point the thing at a real user. Most of what I build ends up with a test " +
    "suite, because that's usually where I find out I was wrong.",
};

const SKILLS = [
  ["languages",  "C#, TypeScript, JavaScript, Python, SQL (T-SQL), C"],
  [".NET",       "ASP.NET Core Web API, EF Core, LINQ, DI, middleware, JWT bearer auth, options pattern, Swagger/OpenAPI, xUnit"],
  ["databases",  "SQL Server, PostgreSQL, SQLite — schema design, composite & filtered indexes, parameterised raw SQL, EF Core migrations"],
  ["web",        "React, Next.js, React Native, Node.js, Express, Tailwind, HTML5/CSS3, REST API design"],
  ["ml / data",  "PyTorch, SciPy, NumPy, Numba, pandas, scikit-learn"],
  ["cs core",    "OOP, design patterns (Strategy, Registry, Adapter, Facade), data structures & algorithms, complexity"],
  ["practices",  "Git, GitHub Actions CI/CD, unit & integration testing, pytest, code-review-ready commits, Vercel"],
];

const PROJECTS = [
  {
    id: "quorum",
    name: "Quorum — Consensus Broker",
    meta: "Caspian Buildathon · Python, caspian-sdk, Gemini",
    repo: "https://github.com/AryanMashalkar/quorum-consensus-broker",
    tags: ["Python", "AI agents", "SQLite", "concurrency"],
    summary:
      "An agent that settles group decisions without a group chat. It runs a separate " +
      "private negotiation with each person on the channel they already use.",
    bullets: [
      "One <b>on_message</b> handler serves every channel and never branches on <b>message.channel</b> — it routes on identity. Email participants are <span class='num'>cold-emailed</span>; Telegram forbids bots messaging first, so those people bind through a one-tap deep link.",
      "Negotiates in rounds instead of polling: when nothing is unanimous it re-asks <span class='num'>only the blocker</span>, or promotes a participant's counter-proposal into a real option and re-opens it.",
      "<span class='num'>22</span> offline tests, including three simultaneous replies asserting the decision locks exactly once — <b>listen()</b> dispatches conversations on parallel threads.",
      "Verified live end-to-end across email and Telegram, not mocked.",
    ],
  },
  {
    id: "gymcoach",
    name: "Gym Coach — REST API & Cross-Platform Client",
    meta: "Personal · C#, ASP.NET Core 8, EF Core, SQL Server, xUnit",
    repo: "https://github.com/AryanMashalkar/gym-coach-api",
    tags: ["C#", "ASP.NET Core", "SQL Server", "React Native"],
    summary:
      "Re-implemented a Node/PostgreSQL service as a layered ASP.NET Core Web API: " +
      "16 endpoints, 6 EF Core entities, one exception-translating middleware.",
    bullets: [
      "Domain exception hierarchy mapped to <b>RFC 7807</b> responses by a single middleware, so <span class='num'>no controller contains a try/catch</span>.",
      "Guaranteed <b>exactly-once</b> workout logging for an offline mobile queue with a <b>filtered unique index</b> on (UserId, ClientRequestId) — the port's one non-obvious translation, since PostgreSQL treats NULLs as distinct in a unique index and SQL Server does not.",
      "28-day analytics as parameterised <b>T-SQL</b> over justified composite indexes, keeping all arithmetic in the database so the language model can only phrase figures it cannot invent.",
      "Short-lived <b>JWT</b> access tokens plus rotating SHA-256-hashed refresh tokens (bcrypt-12) with family-wide revocation on reuse; <span class='num'>44 xUnit tests</span> on a real relational engine, CI builds warnings-as-errors against a live SQL Server container.",
      "React Native / TypeScript client (~<span class='num'>4,000 LOC</span>) with a typed API layer that transparently refreshes expired tokens and a SQLite write queue that drains when connectivity returns.",
    ],
  },
  {
    id: "derma",
    name: "Derma — Skin Analysis & Personal Colour",
    meta: "Perfect Corp Hackathon · Next.js, React, TypeScript",
    repo: "https://github.com/AryanMashalkar/SKIN_AI",
    tags: ["TypeScript", "Next.js", "colour science", "MediaPipe"],
    summary:
      "One selfie drives 11 dermatological concern scores, skincare ranking, " +
      "colour-season analysis and virtual apparel try-on.",
    bullets: [
      "Original colour-science engine written from scratch — <b>sRGB → CIELAB</b>, Individual Typology Angle, and a three-axis <span class='num'>12-season</span> classifier.",
      "Integrated <b>MediaPipe FaceLandmarker</b> (478 landmarks, GPU/WASM) for client-side pigment sampling matched by ΔE, with explicit null-with-reason failure paths.",
      "<span class='num'>20-component</span> responsive front end, mobile-first breakpoints, two themed routes.",
      "API routes hardened with upload size caps, MIME allow-listing and sliding-window rate limiting.",
      "<b>CI gates model accuracy, not just lint</b> — 6 suites (~239 assertions) plus a validation harness that fails the build below <span class='num'>70.8%</span> exact match.",
    ],
  },
  {
    id: "ptcg",
    name: "Pokémon TCG Battle Agent & Evaluation Harness",
    meta: "Personal · Python, OOP, search, pytest",
    repo: "https://github.com/AryanMashalkar/ptcg-battle-agent",
    tags: ["Python", "search", "UCB1", "game AI"],
    summary:
      "A rules engine and four-level agent ladder over a 1,267-card pool, with an Elo " +
      "evaluation harness.",
    bullets: [
      "Built around a runtime-checkable interface, an abstract base and four polymorphic implementations, with 12 immutable value objects and Strategy / Registry / Adapter / Facade keeping the external data format quarantined.",
      "<b>Beam search over complete turn plans</b>, collapsing ~30 micro-actions per turn into a few dozen comparable end-states.",
      "<b>Root determinization + UCB1</b> for hidden information.",
      "In self-play the search agent reached <span class='num'>+1199 Elo</span> over a random baseline and <span class='num'>75%</span> (95% CI 0.67–0.83) against the next-strongest agent.",
      "<span class='num'>114 pytest tests</span> enforcing engine invariants.",
    ],
  },
  {
    id: "wellbore",
    name: "Wellbore Geology Prediction — Automated Geosteering",
    meta: "Kaggle, ROGII · Python, PyTorch, SciPy, Numba",
    repo: "https://github.com/AryanMashalkar/wellbore-geology-prediction",
    tags: ["Python", "optimisation", "SciPy", "Kaggle"],
    summary:
      "Predicted stratigraphic position along un-logged laterals across a 773-well, " +
      "1.2 GB dataset.",
    bullets: [
      "Cut pooled RMSE from a <span class='num'>15.88</span> baseline to <span class='num'>12.47</span> on the public leaderboard (<span class='num'>−21.5%</span>).",
      "A data audit collapsed the problem into a single spatial inversion, solved as a <b>sparse weighted least-squares</b> fit over a smoothness-penalised grid.",
      "Diagnosed a confident-failure generalisation bug with neighbour-exclusion stress tests — error exploding <span class='num'>7.4 → 35.7</span> RMSE.",
      "Added graded-trust shrinkage that capped worst-case regression at <span class='num'>+1.36</span> while preserving dense-well accuracy.",
      "Offline validation harness tracked the leaderboard to <span class='num'>±0.4</span> RMSE.",
    ],
  },
  {
    id: "puzzle",
    name: "Daily Puzzle Logic Game",
    meta: "Personal · JavaScript",
    repo: "https://github.com/AryanMashalkar/daily-puzzle-logic-game",
    tags: ["JavaScript", "frontend"],
    summary: "A daily logic puzzle with streak tracking and a heatmap of your history.",
    bullets: ["Small, but the kind of thing people actually come back to."],
  },
];

/* ============================================================
   DOM
   ============================================================ */
const $ = (s) => document.querySelector(s);
const out      = $("#output");
const screenEl = $("#screen");
const input    = $("#cmd");
const typedEl  = $("#typed");
const ghostEl  = $("#ghost");
const caretEl  = $("#caret");
const inputline= $("#inputline");
const quickbar = $("#quickbar");

const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- output helpers ---------- */
function el(tag, cls, html) {
  const n = document.createElement(tag);
  if (cls) n.className = cls;
  if (html != null) n.innerHTML = html;
  return n;
}
function print(html = "", cls = "row") {
  out.appendChild(el("div", cls, html));
  scroll();
}
function printNode(node) { out.appendChild(node); scroll(); }
function gap() { out.appendChild(el("div", "spacer")); }
function scroll() { screenEl.scrollTop = screenEl.scrollHeight; }
function esc(s) {
  return String(s).replace(/[&<>"']/g, (c) =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

const BANNER = String.raw`
 █████╗ ██████╗ ██╗   ██╗ █████╗ ███╗   ██╗
██╔══██╗██╔══██╗╚██╗ ██╔╝██╔══██╗████╗  ██║
███████║██████╔╝ ╚████╔╝ ███████║██╔██╗ ██║
██╔══██║██╔══██╗  ╚██╔╝  ██╔══██║██║╚██╗██║
██║  ██║██║  ██║   ██║   ██║  ██║██║ ╚████║
╚═╝  ╚═╝╚═╝  ╚═╝   ╚═╝   ╚═╝  ╚═╝╚═╝  ╚═══╝`;

/* ============================================================
   COMMANDS
   ============================================================ */
const COMMANDS = {};
function cmd(names, desc, run, { hidden = false } = {}) {
  const list = Array.isArray(names) ? names : [names];
  list.forEach((n, i) => (COMMANDS[n] = { run, desc, hidden: hidden || i > 0, name: list[0] }));
}

cmd(["help", "?"], "everything I respond to", () => {
  print(`<span class="c-muted">Commands. Tab completes, <b>&uarr;</b> walks history.</span>`);
  gap();
  const seen = new Set();
  Object.keys(COMMANDS).forEach((k) => {
    const c = COMMANDS[k];
    if (c.hidden || seen.has(c.name)) return;
    seen.add(c.name);
    print(`<span class="c-accent">${k.padEnd(12)}</span><span class="c-muted">${esc(c.desc)}</span>`);
  });
  gap();
  print(`<span class="c-dim">tip: <span class="c-accent">open quorum</span> reads a project in full. <span class="c-accent">plain</span> gives a normal page.</span>`);
});

cmd(["whoami", "about", "me"], "who I am", () => {
  print(`<span class="c-strong">${esc(ME.name)}</span>`);
  print(`<span class="c-accent">${esc(ME.tagline)}</span>`);
  gap();
  print(`<span class="c-muted">${esc(ME.blurb)}</span>`);
  gap();
  const dl = el("dl", "kv");
  [
    ["location", ME.location],
    ["studying", `${ME.degree}`],
    ["at", `${ME.school} · ${ME.grad}`],
    ["cgpa", ME.cgpa],
    ["into", "AI agents, applied ML, backends that hold up"],
  ].forEach(([k, v]) => {
    dl.appendChild(el("dt", null, esc(k)));
    dl.appendChild(el("dd", null, esc(v)));
  });
  printNode(dl);
});

cmd(["projects", "ls", "dir"], "list everything I've built", () => {
  print(`<span class="c-muted">${PROJECTS.length} projects. Run <span class="c-accent">open &lt;id&gt;</span> for detail.</span>`);
  gap();
  const ul = el("ul", "list");
  PROJECTS.forEach((p) => {
    const li = el("li");
    li.appendChild(el("span", "id", esc(p.id)));
    li.appendChild(el("span", "ds", esc(p.name)));
    ul.appendChild(li);
  });
  printNode(ul);
  gap();
  print(`<span class="c-dim">e.g. <span class="c-accent">open ${PROJECTS[0].id}</span></span>`);
});

cmd(["open", "cat", "show"], "open <id> — read a project in full", (args) => {
  const id = (args[0] || "").toLowerCase();
  if (!id) return print(`<span class="warn">usage: open &lt;id&gt;  ·  try: ${PROJECTS.map((p) => p.id).join(", ")}</span>`);
  const p = PROJECTS.find((x) => x.id === id || x.name.toLowerCase().includes(id));
  if (!p) return print(`<span class="err">no such project: ${esc(id)}</span><br><span class="c-muted">run <span class="c-accent">projects</span></span>`);
  printNode(projectCard(p));
});

function projectCard(p) {
  const c = el("div", "card");
  c.appendChild(el("h3", null, esc(p.name)));
  c.appendChild(el("div", "meta", esc(p.meta)));
  c.appendChild(el("p", null, esc(p.summary)));
  const ul = el("ul");
  ul.style.margin = "0 0 8px";
  ul.style.paddingLeft = "18px";
  p.bullets.forEach((b) => ul.appendChild(el("li", null, b)));
  c.appendChild(ul);
  const t = el("div", "tags");
  p.tags.forEach((tag) => t.appendChild(el("span", null, esc(tag))));
  c.appendChild(t);
  if (p.repo) {
    const a = el("a", null, "source &rarr;");
    a.href = p.repo; a.target = "_blank"; a.rel = "noopener";
    const wrap = el("div"); wrap.style.marginTop = "6px";
    wrap.appendChild(a); c.appendChild(wrap);
  }
  return c;
}

cmd(["skills", "stack"], "what I work with", () => {
  const dl = el("dl", "kv");
  SKILLS.forEach(([k, v]) => {
    dl.appendChild(el("dt", null, esc(k)));
    dl.appendChild(el("dd", null, esc(v)));
  });
  printNode(dl);
});

cmd(["education", "edu"], "where I study", () => {
  print(`<span class="c-strong">${esc(ME.school)}</span>`);
  print(`<span class="c-muted">${esc(ME.degree)}</span>`);
  print(`<span class="c-muted">${esc(ME.grad)} · CGPA ${esc(ME.cgpa)}</span>`);
});

cmd(["contact", "email", "hire"], "how to reach me", () => {
  print(`<span class="c-muted">Happy to talk about agents, backends, or anything with a hard edge case.</span>`);
  gap();
  const rows = [["email", `mailto:${LINKS.email}`, LINKS.email], ["github", LINKS.github, "github.com/AryanMashalkar"]];
  if (LINKS.linkedin) rows.push(["linkedin", LINKS.linkedin, "in/aryan-mashalkar"]);
  if (LINKS.twitter)  rows.push(["x", LINKS.twitter, LINKS.twitter.replace(/^https?:\/\//, "")]);
  if (LINKS.resume)   rows.push(["resume", LINKS.resume, "download"]);
  rows.forEach(([k, href, label]) => {
    const d = el("div", "row");
    d.innerHTML = `<span class="c-accent">${k.padEnd(12)}</span>`;
    const a = el("a", null, esc(label));
    a.href = href; a.target = "_blank"; a.rel = "noopener";
    d.appendChild(a);
    printNode(d);
  });
});

cmd("resume", "the short version", () => {
  print(`<span class="c-muted">The whole site is the resume — but the fast path:</span>`);
  gap();
  print(`<span class="c-accent">education    </span>${esc(ME.degree)}, ${esc(ME.school)} (${esc(ME.grad)})`);
  print(`<span class="c-accent">strongest    </span>C#/ASP.NET Core, Python, TypeScript`);
  print(`<span class="c-accent">shipped      </span>${PROJECTS.length} projects, all public on GitHub`);
  print(`<span class="c-accent">habit        </span>tests before claims`);
  gap();
  if (LINKS.resume) {
    const d = el("div", "row");
    const a = el("a", null, "download PDF &rarr;");
    a.href = LINKS.resume; a.target = "_blank"; a.rel = "noopener";
    d.appendChild(a); printNode(d);
  } else {
    print(`<span class="c-dim">PDF on request — run <span class="c-accent">contact</span>.</span>`);
  }
});

cmd("neofetch", "system info", () => {
  const info = [
    ["user", "aryan"],
    ["host", "portfolio"],
    ["os", "TerminalOS 1.0"],
    ["shell", "zsh 5.9"],
    ["uptime", `${Math.floor(performance.now() / 1000)}s`],
    ["kernel", "vanilla-js 0-dependency"],
    ["theme", document.body.dataset.theme || "dark"],
    ["projects", String(PROJECTS.length)],
    ["resolution", `${window.innerWidth}x${window.innerHeight}`],
  ];
  const wrap = el("div");
  wrap.style.display = "flex";
  wrap.style.gap = "22px";
  wrap.style.flexWrap = "wrap";
  const art = el("pre", "banner", esc(BANNER.trim()));
  art.style.margin = "0";
  art.style.fontSize = "7px";
  const dl = el("dl", "kv");
  dl.style.gridTemplateColumns = "88px 1fr";
  info.forEach(([k, v]) => {
    dl.appendChild(el("dt", null, esc(k)));
    dl.appendChild(el("dd", null, esc(v)));
  });
  wrap.appendChild(art); wrap.appendChild(dl);
  printNode(wrap);
});

cmd("banner", "redraw the name", () => {
  printNode(el("pre", "banner", esc(BANNER)));
});

cmd("theme", "theme <dark|amber|matrix|paper>", (args) => {
  const t = (args[0] || "").toLowerCase();
  const ok = ["dark", "amber", "matrix", "paper"];
  if (!ok.includes(t)) return print(`<span class="warn">themes: ${ok.join(", ")}</span>`);
  if (t === "dark") delete document.body.dataset.theme;
  else document.body.dataset.theme = t;
  try { localStorage.setItem("theme", t); } catch (e) {}
  print(`<span class="c-green">theme &rarr; ${esc(t)}</span>`);
});

cmd(["github", "gh"], "open my GitHub", () => {
  print(`<span class="c-muted">opening ${esc(LINKS.github)} …</span>`);
  window.open(LINKS.github, "_blank", "noopener");
});

cmd(["plain", "gui"], "switch to a normal, readable page", () => showPlain());

cmd("clear", "clear the screen", () => { out.innerHTML = ""; });

cmd("history", "commands you've run", () => {
  if (!cmdHistory.length) return print(`<span class="c-muted">nothing yet</span>`);
  cmdHistory.forEach((h, i) =>
    print(`<span class="c-dim">${String(i + 1).padStart(3)}</span>  ${esc(h)}`));
});

cmd("echo", "echo <text>", (a) => print(esc(a.join(" "))));

/* ---------- easter eggs ---------- */
cmd("sudo", "", (a) => {
  const what = a.join(" ");
  if (/hire|employ|recruit/i.test(what)) {
    print(`<span class="c-green">permission granted.</span> run <span class="c-accent">contact</span> &mdash; I'll bring the tests.`);
  } else {
    print(`<span class="err">aryan is not in the sudoers file.</span>`);
    print(`<span class="c-dim">This incident will be reported.</span>`);
  }
}, { hidden: true });

cmd("exit", "", () => {
  print(`<span class="c-muted">There's no exit. There's only <span class="c-accent">contact</span>.</span>`);
}, { hidden: true });

cmd(["vim", "nvim", "vi"], "", () => {
  print(`<span class="warn">Trapped. As always.</span> <span class="c-dim">(:q! doesn't work here either)</span>`);
}, { hidden: true });

cmd("rm", "", (a) => {
  if (a.join(" ").includes("-rf")) {
    print(`<span class="err">nice try.</span> <span class="c-dim">everything here is in git anyway.</span>`);
  } else print(`<span class="c-muted">rm: nothing to remove</span>`);
}, { hidden: true });

cmd("coffee", "", () => print(`<span class="c-amber">brewing…</span> <span class="c-dim">error 418: I'm a teapot</span>`), { hidden: true });

cmd("pwd", "", () => print(`<span class="c-muted">/home/aryan/portfolio</span>`), { hidden: true });

/* ============================================================
   INPUT
   ============================================================ */
let cmdHistory = [];
let hIndex = -1;
let locked = true;

function render() {
  const v = input.value;
  typedEl.textContent = v;
  const g = suggest(v);
  ghostEl.textContent = g ? g.slice(v.length) : "";
}

function suggest(v) {
  if (!v || v.includes(" ")) return "";
  const names = Object.keys(COMMANDS).filter((k) => !COMMANDS[k].hidden);
  return names.find((n) => n.startsWith(v.toLowerCase())) || "";
}

function run(line) {
  const raw = line.trim();
  const d = el("div", "row echo");
  d.innerHTML =
    `<span class="c-green">aryan</span><span class="c-muted">@</span>` +
    `<span class="c-blue">portfolio</span><span class="c-muted">:</span>` +
    `<span class="c-accent">~</span><span class="c-muted">$</span> <b>${esc(raw)}</b>`;
  printNode(d);

  if (!raw) return;
  cmdHistory.push(raw);
  hIndex = cmdHistory.length;

  const [name, ...args] = raw.split(/\s+/);
  const c = COMMANDS[name.toLowerCase()];
  if (!c) {
    print(`<span class="err">command not found: ${esc(name)}</span>`);
    const s = suggest(name.toLowerCase());
    if (s) print(`<span class="c-muted">did you mean <span class="c-accent">${s}</span>?</span>`);
    else print(`<span class="c-muted">run <span class="c-accent">help</span></span>`);
  } else {
    try { c.run(args); }
    catch (err) { print(`<span class="err">error: ${esc(err.message)}</span>`); }
  }
  gap();
}

input.addEventListener("input", render);

input.addEventListener("keydown", (e) => {
  if (locked) { e.preventDefault(); return; }

  if (e.key === "Enter") {
    e.preventDefault();
    const v = input.value;
    input.value = "";
    render();
    run(v);
  } else if (e.key === "Tab") {
    e.preventDefault();
    const s = suggest(input.value);
    if (s) { input.value = s; render(); }
  } else if (e.key === "ArrowUp") {
    e.preventDefault();
    if (!cmdHistory.length) return;
    hIndex = Math.max(0, hIndex - 1);
    input.value = cmdHistory[hIndex] || "";
    render();
  } else if (e.key === "ArrowDown") {
    e.preventDefault();
    if (!cmdHistory.length) return;
    hIndex = Math.min(cmdHistory.length, hIndex + 1);
    input.value = cmdHistory[hIndex] || "";
    render();
  } else if (e.key === "l" && e.ctrlKey) {
    e.preventDefault();
    out.innerHTML = "";
  } else if (e.key === "c" && e.ctrlKey) {
    e.preventDefault();
    print(`<span class="c-dim">^C</span>`);
    input.value = ""; render();
  }
});

/* keep focus on the hidden input without stealing text selection */
document.addEventListener("click", (e) => {
  if (document.body.classList.contains("plain")) return;
  if (e.target.closest("a, button")) return;
  if (window.getSelection().toString()) return;
  input.focus();
});

/* ---------- quick bar ---------- */
const QUICK = ["whoami", "projects", "open quorum", "skills", "contact", "neofetch", "theme matrix", "plain"];
QUICK.forEach((q) => {
  const b = el("button", null, esc(q));
  b.type = "button";
  b.addEventListener("click", () => {
    if (locked) return;
    input.value = "";
    render();
    run(q);
    input.focus();
  });
  quickbar.appendChild(b);
});

/* ============================================================
   PLAIN VIEW  (same data, normal page — for anyone who'd rather read)
   ============================================================ */
function buildDoc() {
  const doc = $("#doc");
  if (doc.dataset.built) return;
  doc.dataset.built = "1";

  const h = (tag, cls, html) => { const n = el(tag, cls, html); doc.appendChild(n); return n; };

  h("h1", null, esc(ME.name));
  h("p", "tagline", esc(ME.tagline));
  h("p", "blurb", esc(ME.blurb));

  h("h2", null, "CONTACT");
  const links = el("div", "links");
  const add = (label, href) => {
    const a = el("a", null, esc(label));
    a.href = href; a.target = "_blank"; a.rel = "noopener";
    links.appendChild(a);
  };
  add(LINKS.email, `mailto:${LINKS.email}`);
  add("GitHub", LINKS.github);
  if (LINKS.linkedin) add("LinkedIn", LINKS.linkedin);
  if (LINKS.twitter) add("X", LINKS.twitter);
  if (LINKS.resume) add("Resume", LINKS.resume);
  doc.appendChild(links);

  h("h2", null, "EDUCATION");
  h("p", null,
    `<b>${esc(ME.school)}</b><br>${esc(ME.degree)}<br>` +
    `<span class="c-muted">${esc(ME.grad)} · CGPA ${esc(ME.cgpa)}</span>`);

  h("h2", null, "PROJECTS");
  PROJECTS.forEach((p) => {
    const d = el("div", "proj");
    d.appendChild(el("h3", null, esc(p.name)));
    d.appendChild(el("div", "meta", esc(p.meta)));
    d.appendChild(el("p", null, esc(p.summary)));
    const ul = el("ul");
    p.bullets.forEach((b) => ul.appendChild(el("li", null, b)));
    d.appendChild(ul);
    if (p.repo) {
      const a = el("a", null, "source &rarr;");
      a.href = p.repo; a.target = "_blank"; a.rel = "noopener";
      const w = el("div"); w.appendChild(a); d.appendChild(w);
    }
    doc.appendChild(d);
  });

  h("h2", null, "SKILLS");
  const dl = el("dl", "kv");
  SKILLS.forEach(([k, v]) => {
    dl.appendChild(el("dt", null, esc(k)));
    dl.appendChild(el("dd", null, esc(v)));
  });
  doc.appendChild(dl);
}

function showPlain() {
  buildDoc();
  $("#term-view").hidden = true;
  $("#plain-view").hidden = false;
  document.body.classList.add("plain");
  window.scrollTo(0, 0);
}
function showTerm() {
  $("#plain-view").hidden = true;
  $("#term-view").hidden = false;
  document.body.classList.remove("plain");
  input.focus();
}
$("#to-plain").addEventListener("click", showPlain);
$("#to-term").addEventListener("click", showTerm);

/* ============================================================
   BOOT
   ============================================================ */
const BOOT = [
  ["c-dim",    "TerminalOS 1.0 — vanilla, zero dependencies"],
  ["c-dim",    "checking memory ........... ok"],
  ["c-dim",    "mounting /projects ........ ok"],
  ["c-dim",    "loading test suites ....... 22 passed"],
  ["c-green",  "ready."],
];

function type(node, text, speed, done) {
  let i = 0;
  (function step() {
    node.textContent = text.slice(0, ++i);
    if (i < text.length) setTimeout(step, speed);
    else done && done();
  })();
}

function boot() {
  const skipped = (() => { try { return sessionStorage.getItem("booted") === "1"; } catch (e) { return false; } })();
  const finish = () => {
    try { sessionStorage.setItem("booted", "1"); } catch (e) {}
    printNode(el("pre", "banner", esc(BANNER)));
    print(`<span class="c-strong">${esc(ME.name)}</span> <span class="c-muted">— ${esc(ME.tagline)}</span>`);
    gap();
    print(`<span class="c-muted">Type <span class="c-accent">help</span> to see what I respond to, or <span class="c-accent">projects</span> to jump in.</span>`);
    print(`<span class="c-dim">Prefer to just read? <span class="c-accent">plain</span></span>`);
    gap();
    inputline.hidden = false;
    locked = false;
    caretEl.classList.remove("hidden");
    input.focus();
    scroll();
  };

  if (skipped || reduced) { finish(); return; }

  let i = 0;
  const skip = () => { document.removeEventListener("keydown", skip); document.removeEventListener("click", skip); i = BOOT.length; };
  document.addEventListener("keydown", skip);
  document.addEventListener("click", skip);

  (function next() {
    if (i >= BOOT.length) {
      out.innerHTML = "";
      document.removeEventListener("keydown", skip);
      document.removeEventListener("click", skip);
      finish();
      return;
    }
    const [cls, text] = BOOT[i++];
    const line = el("div", "row " + cls);
    out.appendChild(line);
    type(line, text, 9, () => setTimeout(next, 90));
    scroll();
  })();
}

/* restore theme */
try {
  const t = localStorage.getItem("theme");
  if (t && t !== "dark") document.body.dataset.theme = t;
} catch (e) {}

boot();

/* ============================================================
   BACKDROP — faint data rain
   ============================================================ */
(function rain() {
  if (reduced) return;
  const cv = document.getElementById("rain");
  const ctx = cv.getContext("2d", { alpha: true });
  let cols, drops, w, h, dpr;
  const GLYPHS = "01</>{}[];=+-*ABCDEFabcdef0123456789";

  function size() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = cv.width = Math.floor(innerWidth * dpr);
    h = cv.height = Math.floor(innerHeight * dpr);
    cv.style.width = innerWidth + "px";
    cv.style.height = innerHeight + "px";
    const fs = 14 * dpr;
    ctx.font = `${fs}px ${getComputedStyle(document.body).fontFamily}`;
    cols = Math.floor(w / fs);
    drops = new Array(cols).fill(0).map(() => Math.random() * -60);
  }
  size();
  addEventListener("resize", size, { passive: true });

  let last = 0;
  (function frame(t) {
    requestAnimationFrame(frame);
    if (t - last < 55) return;      // ~18fps is plenty and stays cheap
    last = t;

    ctx.clearRect(0, 0, w, h);
    const accent = getComputedStyle(document.body).getPropertyValue("--accent").trim() || "#56D4DD";
    ctx.fillStyle = accent;
    const fs = 14 * dpr;
    for (let i = 0; i < cols; i++) {
      const ch = GLYPHS[(Math.random() * GLYPHS.length) | 0];
      ctx.globalAlpha = 0.10 + Math.random() * 0.22;
      ctx.fillText(ch, i * fs, drops[i] * fs);
      drops[i] += 1;
      if (drops[i] * fs > h && Math.random() > 0.985) drops[i] = 0;
    }
    ctx.globalAlpha = 1;
  })(0);
})();
