/* OzBot Mini: a pocket version of OzBot (woeman/ozbot) for Margin.
   Eight quarters (two years). Each quarter a piece of news arrives, the player sets the cash rate and the Budget,
   and a small, transparent model moves inflation, unemployment, growth, the dollar and debt.
   Every number is a made-up teaching value; the model is a simplified version of OzBot's, not a forecast.
   Saved on this device only (localStorage "ozbot-mini-v1"). Study XP through StudyXP.add("ozbot", ...), which
   Margin caps at 10% of study XP. */
(() => {
"use strict";
const KEY = "ozbot-mini-v1", TURNS = 8, TARGET = 2.5, USTAR = 4.5, NEUTRAL_REAL = 1;
const app = document.getElementById("app"), toastEl = document.getElementById("toast");
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const f1 = x => (Math.round(x * 10) / 10).toFixed(1), f2 = x => (Math.round(x * 100) / 100).toFixed(2);
const sg = (x, f = f2) => (x > 0 ? "+" : x < 0 ? "−" : "") + f(Math.abs(x));
const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;

/* the advisers (OzBot's team, hub/advisors/team.js) */
const TEAM = {
  smith: ["Adam Smith", "Chief of staff"], keynes: ["Keynes", "Treasury"], hayek: ["Hayek", "Reserve Bank"],
  ricardo: ["Ricardo", "Trade"], malthus: ["Malthus", "Land and hazards"], luxemburg: ["Luxemburg", "Jobs and households"] };

/* news cards. d = demand shock (points of the output gap), s = supply shock (points of inflation),
   aud = change in the dollar, rev = Budget windfall (% of GDP, negative = more tax), next = demand next quarter */
const EVENTS = {
  quiet: { who: "smith", kind: "none", head: "A quiet quarter on the wires",
    say: "No big news. A good time to steer gently. Rates take about a year to bite, so think about where inflation will be, not where it is." },
  drought: { name: "The drought", who: "malthus", kind: "supply", head: "Drought tightens its grip across the Murray–Darling", d: -0.3, s: 0.5,
    say: "Less grows, so food costs more. That's a supply shock: prices up and output down at the same time. No interest rate can make it rain." },
  floods: { name: "The floods", who: "malthus", kind: "supply", head: "Record floods swamp towns across northern NSW", d: -0.4, s: 0.4, next: 0.5,
    say: "Crops and roads are lost now, and the rebuild adds activity later. Fruit and vegetable prices jump for a while." },
  cyclone: { name: "The cyclone", who: "ricardo", kind: "supply", head: "Cyclone shuts the Pilbara ports for a week", d: 0.2, s: 0.2, aud: 0.02,
    say: "The world loses some iron ore, so its price rises. We ship less but at a better price, and the dollar firms." },
  fires: { name: "The fires", who: "malthus", kind: "supply", head: "Bushfires sweep the south coast in peak season", d: -0.3, s: 0.2,
    say: "Visitors cancel and businesses close. For the nation it's small; for the region it is the whole economy." },
  oil: { name: "The oil shock", who: "hayek", kind: "supply", head: "Oil price shock: petrol passes $2.60 a litre", d: -0.4, s: 0.9,
    say: "Everyone who moves goods pays more. Prices rise while spending falls. Raise rates hard and you deepen the slowdown; ignore it and inflation can stick." },
  wages: { name: "The wage rise", who: "luxemburg", kind: "supply", head: "A big rise in the annual wage review", d: 0.2, s: 0.3,
    say: "Workers keep up with prices, and business costs rise. Some of it shows up in what we pay at the shops." },
  china: { name: "The China slump", who: "ricardo", kind: "demand", head: "Chinese property slump: mills cut iron ore orders", d: -0.8, aud: -0.04, rev: 0.4,
    say: "China buys most of our ore. Less demand means lower prices, a weaker dollar, less company tax and less income here." },
  boom: { name: "The boom", who: "ricardo", kind: "demand", head: "Commodity boom: iron ore and coal prices soar", d: 0.8, aud: 0.04, rev: -0.6,
    say: "Miners hire and spend, the dollar rises and the Budget fills with company tax. Demand runs hotter." },
  gfc: { name: "The credit crunch", who: "keynes", kind: "demand", head: "Global credit crunch: banks overseas stop lending", d: -1.8, aud: -0.05, rev: 0.5,
    say: "Confidence collapses and firms stop investing. When private spending falls this fast, lower rates help, and the Budget can fill the gap." },
  housing: { name: "The housing boom", who: "luxemburg", kind: "demand", head: "Housing frenzy: auction clearance rates hit 85%", d: 0.6,
    say: "Owners feel richer and spend more. Renters and first-home buyers feel the opposite." },
  tourism: { name: "The tourist rush", who: "smith", kind: "demand", head: "Tourism surge as overseas visitors pour in", d: 0.4, aud: 0.01,
    say: "A visitor's spending here counts as an export. Cafes and hotels hire, and demand rises." },
};
const DECK = ["drought", "floods", "cyclone", "fires", "oil", "wages", "china", "boom", "gfc", "housing", "tourism"];
const RATE_MOVES = [-0.5, -0.25, 0, 0.25, 0.5];
/* the Budget: imp = push to demand (points of the gap), def = change to the deficit (% of GDP) */
const BUDGET = [
  { id: "tight", label: "Tighten", note: "Spend less", imp: -0.5, def: -1 },
  { id: "steady", label: "Steady", note: "As planned", imp: 0, def: 0 },
  { id: "stim", label: "Stimulus", note: "Spend more", imp: 0.5, def: 1 },
  { id: "big", label: "Big push", note: "Much more", imp: 1, def: 2 } ];
const QUARTERS = ["Mar", "Jun", "Sep", "Dec"];
const qLabel = i => `${QUARTERS[i % 4]} ${2027 + Math.floor(i / 4)}`;

/* a small seeded random, so a game is the same after a reload */
function rng(seed) { let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }

function newGame() {
  const seed = (Date.now() ^ (Math.random() * 1e9)) >>> 0, r = rng(seed), pool = DECK.slice();
  for (let i = pool.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [pool[i], pool[j]] = [pool[j], pool[i]]; }
  const pick = pool.slice(0, TURNS - 1);
  // always one supply shock and one demand slump in the two years, so both dilemmas come up
  if (!pick.some(id => EVENTS[id].kind === "supply")) pick[0] = "oil";
  if (!pick.some(id => (EVENTS[id].d || 0) <= -0.8)) pick[pick.findIndex(id => EVENTS[id].kind !== "supply")] = "china";
  const s = { v: 1, seed, turn: 0, deck: ["quiet", ...pick],
    cash: 3.6, eff: 3.6, gap: 0.8, pi: 3.4, piE: 2.9, u: 4.2, aud: 0.66, audX: 0, debt: 35, d: 0, s: 0, nextD: 0,
    rate: 0, budget: 1, hist: [], last: null, done: false, quiz: null, xp: 0 };
  s.hist.push(snap(s, null));
  return s;
}
function snap(s, score) { return { pi: s.pi, u: s.u, g: s.growth ?? 2.4, cash: s.cash, debt: s.debt, aud: s.aud, score }; }

/* one quarter of the economy. Rates act through `eff`, a lagged effective rate, so a move takes about a year to bite. */
function step(s) {
  const ev = EVENTS[s.deck[s.turn]], b = BUDGET[s.budget], r = rng(s.seed + s.turn * 7919);
  const before = { pi: s.pi, u: s.u, gap: s.gap, eff: s.eff };
  s.cash = clamp(Math.round((s.cash + s.rate) * 100) / 100, 0.1, 10);
  s.eff += 0.45 * (s.cash - s.eff);
  s.d += (ev.d || 0) + s.nextD; s.nextD = ev.next || 0; s.s += ev.s || 0;
  const realGap = (s.eff - s.piE) - NEUTRAL_REAL;
  const gap = 0.72 * s.gap - 0.55 * realGap + 0.7 * b.imp + s.d - 0.3 * s.s + (r() - 0.5) * 0.2;
  const pi = 0.6 * s.pi + 0.4 * s.piE + 0.3 * gap + s.s;
  s.piE += 0.3 * (pi - s.piE) + 0.12 * (TARGET - s.piE);
  s.u += 0.55 * ((USTAR - 0.45 * gap) - s.u);
  s.growth = 2.4 + 1.6 * (gap - s.gap);
  s.audX = 0.7 * s.audX + (ev.aud || 0);
  s.aud = 0.66 + 0.015 * (s.cash - 3.6) + s.audX;
  const deficit = 1.2 + b.def - 0.35 * gap + (ev.rev || 0);
  s.debt += deficit / 4 * 1.0 + 0.1;
  s.gap = gap; s.pi = clamp(pi, -2, 15); s.u = clamp(s.u, 1.5, 15);
  s.d *= 0.55; s.s *= 0.45;
  const score = Math.round(clamp(100 - 28 * Math.max(0, Math.abs(s.pi - TARGET) - 0.5) - 16 * Math.max(0, Math.abs(s.u - USTAR) - 0.3) - 1.5 * Math.max(0, s.debt - 42), 0, 100));
  s.hist.push(snap(s, score));
  s.last = { ev: s.deck[s.turn], move: s.rate, budget: s.budget, before, why: why(s, ev, before, realGap, b), score };
  s.turn++; s.rate = 0;
  if (s.turn >= TURNS) s.done = true;
}

/* "why it moved": two or three short lines from the advisers */
function why(s, ev, before, realGap, b) {
  const out = [];
  if ((ev.s || 0) >= 0.3) out.push(["malthus", `${ev.name} added roughly ${f1(ev.s)} points to inflation on its own. That part no rate rise can stop this quarter.`]);
  if ((ev.d || 0) <= -0.8) out.push(["keynes", `Spending fell hard after ${ev.name.replace(/^The /, "the ")}. Unemployment ${s.u > before.u ? "rose" : "held"} as firms stopped hiring.`]);
  if ((ev.d || 0) >= 0.6) out.push(["smith", "Extra demand ran through the shops and job ads. Watch for prices following."]);
  const stance = realGap > 0.4 ? "tight, which slows spending" : realGap < -0.4 ? "loose, which speeds spending up" : "about neutral, neither pushing nor braking";
  const move = s.cash - (s.hist.length > 2 ? s.hist[s.hist.length - 2].cash : 3.6);
  out.push(["hayek", move !== 0
    ? `You moved the cash rate ${move > 0 ? "up" : "down"} ${f2(Math.abs(move))}. Only about half of a move reaches spending in the first quarter; the rest follows over the next year.`
    : `Once you allow for expected inflation of ${f1(s.piE)}%, your rates are ${stance}.`]);
  if (b.imp !== 0) out.push(["keynes", b.imp > 0 ? "The extra Budget spending lifted demand straight away, and added to debt." : "Cutting spending cooled demand and trimmed the deficit."]);
  if (s.u - before.u > 0.25) out.push(["luxemburg", `About ${Math.round((s.u - before.u) * 140)},000 more people are out of work than last quarter.`]);
  return out.slice(0, 3);
}

/* the end-of-term check: three questions picked from what came up in this game */
const QUIZ = {
  lag: ["About how long does a change in the cash rate take to have most of its effect?", ["About a year or more", "About a week", "It works the same day", "It never affects spending"], 0,
    "Rates reach mortgages quickly, but spending, hiring and prices adjust over 1 to 2 years. That's why central banks look ahead."],
  supply: ["A drought or oil shock pushes inflation up and output down. What kind of shock is that?", ["A negative supply shock", "A positive demand shock", "A fall in the money supply", "A rise in productivity"], 0,
    "It shifts short-run aggregate supply to the left: higher prices and lower output at the same time, the hardest case for a central bank."],
  demand: ["Spending collapses and unemployment rises, with inflation falling. Which response fits?", ["Lower the cash rate and/or spend more in the Budget", "Raise the cash rate sharply", "Raise the GST", "Do nothing until inflation rises"], 0,
    "A fall in aggregate demand calls for expansionary policy: cheaper borrowing, more government spending, or both."],
  target: ["What is the Reserve Bank's inflation target?", ["2–3% on average", "0%", "5–6%", "Whatever the Treasurer sets each Budget"], 0,
    "The RBA aims to keep inflation in the 2–3% band on average over time, with the midpoint as its focus."],
  fiscal: ["The Treasurer runs a big stimulus while inflation is already above target. What usually happens?", ["Inflation is pushed higher, and the RBA may need to raise rates", "Inflation falls straight away", "Unemployment rises", "The dollar must fall to zero"], 0,
    "Fiscal and monetary policy can pull against each other. Extra demand in an overheated economy adds to inflation."],
  aud: ["A commodity boom raises iron ore prices. What usually happens to the Australian dollar?", ["It tends to rise", "It tends to fall", "It cannot change", "It is fixed by the Treasurer"], 0,
    "Buyers need Australian dollars to pay for our exports, so higher export prices usually lift the dollar."],
};
function makeQuiz(s) {
  const ids = new Set(["lag"]); const seen = s.deck.map(id => EVENTS[id]);
  if (seen.some(e => e.kind === "supply" && (e.s || 0) >= 0.4)) ids.add("supply");
  if (seen.some(e => (e.d || 0) <= -0.8)) ids.add("demand");
  if (seen.some(e => e.aud >= 0.02)) ids.add("aud");
  if (s.hist.slice(1).some(h => h.debt > 40)) ids.add("fiscal");
  ids.add("target");
  const r = rng(s.seed + 99);
  return [...ids].slice(0, 3).map(id => { const q = QUIZ[id], order = [0, 1, 2, 3].sort(() => r() - 0.5); return { id, order, pick: null }; });
}

/* saving */
let S = null;
function load() { try { const o = JSON.parse(localStorage.getItem(KEY)); if (o && o.v === 1) return o; } catch (e) {} return null; }
function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} }
function toast(msg) { toastEl.textContent = msg; toastEl.classList.add("on"); clearTimeout(toast.t); toast.t = setTimeout(() => toastEl.classList.remove("on"), 2600); }
function xp(amt, why) {
  if (!window.StudyXP) return 0;
  try { const r = StudyXP.add("ozbot", amt, why); return r ? r.gained : 0; } catch (e) { return 0; }
}

const face = (id, cls = "") => `<img class="face ${cls}" src="art/${id}.webp" alt="${esc(TEAM[id][0])}" width="54" height="64">`;
const band = (v, lo, hi) => v < lo ? "lo" : v > hi ? "hi" : "ok";

/* ---------- screens ---------- */
function title() {
  const saved = load(), live = saved && !saved.done;
  app.innerHTML = `<section class="title">
    <div class="art" style="background-image:url(art/commonwealth-splash.webp)"></div>
    <a class="back" href="../#home">‹ Margin</a>
    <div class="tcard deco">
      <p class="kick">Macro game · about 5 minutes</p>
      <h1>OzBot <span>Mini</span></h1>
      <p class="lede">Run Australia's economy for two years. You sit in both chairs: <b>Reserve Bank Governor</b> and <b>Treasurer</b>.</p>
      <ul class="goals"><li><b>Inflation</b> inside the 2–3% band</li><li><b>Unemployment</b> near 4.5%</li><li>Don't let <b>debt</b> run away</li></ul>
      ${live ? `<button class="gold" data-go="resume">Continue · ${qLabel(saved.turn)}</button><button class="ghost" data-go="new">New game</button>` : `<button class="gold" data-go="new">Start</button>`}
      <details class="how"><summary>How to play</summary>
        <p>Each turn is one quarter. News arrives, your advisers explain it, then you set the <b>cash rate</b> and the <b>Budget</b> and run the quarter.</p>
        <p>Rates work slowly: a move takes about a year to reach spending and prices. Budget spending works faster but adds to debt.</p>
        <p class="mute">Every figure is a made-up teaching value from a simplified model, not a forecast.</p></details>
      <a class="full" href="https://woeman.github.io/ozbot/" target="_blank" rel="noopener">Open the full OzBot map ›</a>
    </div></section>`;
}

function chart(h) {
  const W = 320, H = 118, n = TURNS, x = i => 26 + i * (W - 36) / n, y = v => H - 16 - clamp(v, 0, 8) * (H - 26) / 8;
  const line = k => h.map((p, i) => `${i ? "L" : "M"}${x(i).toFixed(1)} ${y(p[k]).toFixed(1)}`).join(" ");
  const ticks = [0, 2, 4, 6, 8].map(v => `<text x="2" y="${y(v) + 4}" class="tk">${v}%</text><line x1="24" x2="${W - 6}" y1="${y(v)}" y2="${y(v)}" class="gl"/>`).join("");
  const dots = k => h.map((p, i) => `<circle cx="${x(i)}" cy="${y(p[k])}" r="2.6" class="d-${k}"/>`).join("");
  return `<svg viewBox="0 0 ${W} ${H}" class="chart" role="img" aria-label="Inflation and unemployment by quarter">
    ${ticks}<rect x="24" y="${y(3)}" width="${W - 30}" height="${y(2) - y(3)}" class="bandr"/>
    <text x="${W - 8}" y="${y(3) - 3}" class="tk" text-anchor="end">target 2–3%</text>
    <path d="${line("u")}" class="l-u"/><path d="${line("pi")}" class="l-pi"/>${dots("u")}${dots("pi")}</svg>
    <div class="legend"><span class="k-pi">Inflation</span><span class="k-u">Unemployment</span><span class="mute">${h.length - 1} of ${TURNS} quarters</span></div>`;
}

function tiles(s) {
  const prev = s.hist[s.hist.length - 2], d = (k, v) => prev ? ` <i class="chg">${sg(v - prev[k], f1)}</i>` : "";
  return `<div class="tiles">
    <div class="tile ${band(s.pi, 2, 3)}"><span>Inflation</span><b>${f1(s.pi)}%</b>${d("pi", s.pi)}<small>target 2–3%</small></div>
    <div class="tile ${band(s.u, 3.9, 5.1)}"><span>Unemployment</span><b>${f1(s.u)}%</b>${d("u", s.u)}<small>aim ≈ 4.5%</small></div>
    <div class="tile ${band(s.growth ?? 2.4, 1, 3.8)}"><span>Growth</span><b>${f1(s.growth ?? 2.4)}%</b><small>a year, trend 2.4%</small></div>
    <div class="tile ${s.debt > 45 ? "hi" : "ok"}"><span>Debt</span><b>${Math.round(s.debt)}%</b><small>of GDP · $A ${s.aud.toFixed(2)} US</small></div></div>`;
}

function game() {
  const s = S, ev = EVENTS[s.deck[s.turn]], next = s.cash + s.rate, avg = s.hist.length > 1 ? Math.round(s.hist.slice(1).reduce((a, h) => a + h.score, 0) / (s.hist.length - 1)) : null;
  app.innerHTML = `<header class="bar"><a href="#" data-go="title" class="mark">OzBot <span>Mini</span></a>
      <div class="pips" aria-label="Quarter ${s.turn + 1} of ${TURNS}">${Array.from({ length: TURNS }, (_, i) => `<i class="${i < s.turn ? "done" : i === s.turn ? "now" : ""}"></i>`).join("")}</div>
      <div class="when">${qLabel(s.turn)}</div></header>
    <section class="hero" style="background-image:url(art/australia-living-economy.webp)">
      <div class="plaque"><span>Board confidence</span><b>${avg == null ? "—" : avg}</b></div>
      <div class="cash"><span>Cash rate</span><b>${f2(s.cash)}%</b></div></section>
    ${s.last ? whyCard(s.last) : ""}
    ${tiles(s)}
    <div class="card">${chart(s.hist)}</div>
    <article class="card news deco"><p class="kick">${ev.kind === "none" ? "This quarter" : ev.kind === "supply" ? "Supply shock" : "Demand shock"} · ${qLabel(s.turn)}</p>
      <h2>${esc(ev.head)}</h2><div class="say">${face(ev.who)}<p><b>${TEAM[ev.who][0]}</b> <span class="mute">${TEAM[ev.who][1]}</span><br>${esc(ev.say)}</p></div></article>
    <section class="card levers">
      <h3>Reserve Bank Board <span class="mute">cash rate</span></h3>
      <div class="seg rate">${RATE_MOVES.map(m => `<button data-rate="${m}" class="${s.rate === m ? "on" : ""}">${m === 0 ? "Hold" : sg(m)}</button>`).join("")}</div>
      <p class="mute small">New cash rate <b class="hi-t">${f2(next)}%</b> · mortgages about ${f2(next + 2.6)}%</p>
      <h3>Treasurer <span class="mute">this quarter's Budget</span></h3>
      <div class="seg budget">${BUDGET.map((b, i) => `<button data-budget="${i}" class="${s.budget === i ? "on" : ""}"><b>${b.label}</b><small>${b.note}</small></button>`).join("")}</div>
      <button class="gold run" data-go="run">Run the quarter ›</button></section>
    <p class="foot mute">A pocket version of OzBot. Simplified model, made-up figures.</p>`;
}

function whyCard(l) {
  return `<article class="card why"><p class="kick">What happened in ${qLabel(S.turn - 1)} · score ${l.score}</p>
    ${l.why.map(([who, t]) => `<div class="say sm">${face(who, "sm")}<p>${esc(t)}</p></div>`).join("")}</article>`;
}

function grade(avg) { return avg >= 85 ? ["A", "A steady hand. The Board would reappoint you."] : avg >= 70 ? ["B", "Good work through a bumpy two years."] : avg >= 55 ? ["C", "You kept the ship afloat, with a few scares."] : avg >= 40 ? ["D", "Rough seas. Watch the lags: act before the numbers show it."] : ["E", "The economy got away from you. Try again, leaning against the shocks earlier."]; }

function report() {
  const s = S, h = s.hist.slice(1), avg = Math.round(h.reduce((a, x) => a + x.score, 0) / h.length), [g, line] = grade(avg);
  const ap = h.reduce((a, x) => a + x.pi, 0) / h.length, au = h.reduce((a, x) => a + x.u, 0) / h.length, inBand = h.filter(x => x.pi >= 2 && x.pi <= 3).length;
  if (!s.quiz) { s.quiz = makeQuiz(s); save(); }
  const qs = s.quiz.map((q, n) => { const Q = QUIZ[q.id]; return `<div class="q" data-q="${n}"><p><b>${n + 1}.</b> ${esc(Q[0])}</p>
      <div class="opts">${q.order.map(i => { const cls = q.pick == null ? "" : i === Q[2] ? "right" : i === q.pick ? "wrong" : "dim"; return `<button data-ans="${n}:${i}" class="${cls}" ${q.pick != null ? "disabled" : ""}>${esc(Q[1][i])}</button>`; }).join("")}</div>
      ${q.pick != null ? `<p class="exp">${q.pick === Q[2] ? "Right. " : "Not quite. "}${esc(Q[3])}</p>` : ""}</div>`; }).join("");
  app.innerHTML = `<header class="bar"><a href="#" data-go="title" class="mark">OzBot <span>Mini</span></a><div class="when">Report card</div></header>
    <section class="card deco reportc"><div class="grade">${g}</div><div><p class="kick">Two years in office · average score ${avg}</p><h2>${line}</h2></div></section>
    <div class="tiles"><div class="tile ${band(ap, 2, 3)}"><span>Average inflation</span><b>${f1(ap)}%</b><small>${inBand} of ${TURNS} quarters in the band</small></div>
      <div class="tile ${band(au, 3.9, 5.1)}"><span>Average unemployment</span><b>${f1(au)}%</b><small>aim ≈ 4.5%</small></div>
      <div class="tile ${s.debt > 45 ? "hi" : "ok"}"><span>Debt</span><b>${Math.round(s.debt)}%</b><small>of GDP, from 35%</small></div>
      <div class="tile ok"><span>Cash rate</span><b>${f2(s.cash)}%</b><small>from 3.60%</small></div></div>
    <div class="card">${chart(s.hist)}</div>
    <section class="card quiz"><h3>Board check <span class="mute">three questions</span></h3>${qs}</section>
    ${s.xp ? `<p class="mute small centre">+${s.xp} study XP from this game</p>` : ""}
    <div class="ends"><button class="gold" data-go="new">Play again</button><a class="ghost" href="../#home">Back to Margin</a></div>`;
}

function render() { if (!S) title(); else if (S.done) report(); else game(); }

/* ---------- input ---------- */
app.addEventListener("click", e => {
  const t = e.target.closest("[data-go],[data-rate],[data-budget],[data-ans]"); if (!t) return;
  if (t.dataset.go) e.preventDefault();
  const go = t.dataset.go;
  if (go === "title") { S = null; title(); return scrollTo(0, 0); }
  if (go === "resume") { S = load(); render(); return scrollTo(0, 0); }
  if (go === "new") { S = newGame(); save(); render(); return scrollTo(0, 0); }
  if (go === "run") {
    step(S);
    if (S.done) { const g = xp(15, "Finished OzBot Mini"); S.xp += g; }
    save(); render();
    if (!reduced) app.querySelector(".why,.reportc")?.classList.add("pop");
    scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
    return;
  }
  if (t.dataset.rate != null) { S.rate = +t.dataset.rate; save(); return game(); }
  if (t.dataset.budget != null) { S.budget = +t.dataset.budget; save(); return game(); }
  if (t.dataset.ans) {
    const [n, i] = t.dataset.ans.split(":").map(Number), q = S.quiz[n]; if (q.pick != null) return;
    q.pick = i; const ok = i === QUIZ[q.id][2];
    if (ok) { const g = xp(5, "OzBot Mini check"); S.xp += g; if (g) toast(`+${g} study XP`); }
    save(); const y = scrollY; report(); scrollTo(0, y);
  }
});

const saved = load(); S = null; render();
if (saved && !saved.done && location.hash === "#play") { S = saved; render(); }
})();
