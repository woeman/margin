/* OzBot Pocket: a few-minute version of OzBot (woeman/ozbot) for Margin.
   You hold both seats, the Reserve Bank and the Treasury, from January 2027 to the election in May 2030.
   Each turn is three months. The economy is OzBot's own shared economy (economy.js, global OzEconomy), so the
   numbers move exactly as they do in the full game. The goal follows the hub's, eased for a five-minute game: 10 good months by the election
   (inflation 2 to 3%, unemployment 5.5% or lower, debt 45% of GDP or lower), 20 for a landslide.
   Saved on this device under margin-ozbot-v1. */
(() => {
  "use strict";
  const KEY = "margin-ozbot-v1";
  const GOAL = { band: [2, 3], maxU: 5.5, maxDebt: 45, need: 10, landslide: 20, start: "2027-01", election: "2030-05" };
  const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const FIS = { step: 0.005, min: -0.03, max: 0.04 };
  const app = document.getElementById("app");
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const r1 = (x) => Math.round(x * 10) / 10;
  const f1 = (x) => r1(x).toFixed(1);
  const f2 = (x) => (Math.round(x * 100) / 100).toFixed(2);
  const ym = (d) => +d.slice(0, 4) * 12 + (+d.slice(5, 7) - 1);
  const nice = (d) => MONTHS[+d.slice(5, 7) - 1] + " " + d.slice(0, 4);
  const short = (d) => MONTHS[+d.slice(5, 7) - 1] + " " + d.slice(2, 4);
  const face = (k) => (window.OZ_FACES && OZ_FACES[k]) || "";

  /* A seeded random number, so a game's events are fixed by its seed. */
  function rng(seed) { let a = seed >>> 0; return () => { a = (a + 0x6d2b79f5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }

  /* The events that can land at the start of a turn: OzBot's own engine events, each tagged for the lesson. */
  const EVENTS = [
    { id: "drought", kind: "supply" }, { id: "floods", kind: "supply" }, { id: "oil_shock", kind: "supply" },
    { id: "skills_shortage", kind: "supply" }, { id: "bushfires", kind: "down" }, { id: "china_property_slump", kind: "down" },
    { id: "confidence_collapse", kind: "down" }, { id: "global_recession", kind: "down", rare: true },
    { id: "commodity_supercycle", kind: "up" }, { id: "tourism_surge", kind: "up" }, { id: "business_optimism", kind: "up" },
    { id: "housing_frenzy", kind: "up" }, { id: "lithium_boom", kind: "up" },
  ];
  const KIND = {
    supply: { tag: "Supply shock", cls: "", what: "Costs rise, so prices go up while output falls (SRAS shifts left). Raising rates fights the prices but deepens the slowdown." },
    down: { tag: "Demand shock", cls: "", what: "Spending falls (AD shifts left), so output, jobs and inflation all drop. Lower rates or more spending can offset it." },
    up: { tag: "Demand boost", cls: "up", what: "Spending rises (AD shifts right): more jobs, but prices can overheat if it runs too hot." },
  };

  /* One month against the three tests, as the OzBot hub scores it (hub/goal.js). */
  function check(row) {
    const cpi = r1(row.cpi), u = r1(row.unemployment), debt = Math.round(row.debtGDP);
    const inf = cpi >= GOAL.band[0] && cpi <= GOAL.band[1], jobs = u <= GOAL.maxU, d = debt <= GOAL.maxDebt;
    return { inf, jobs, debt: d, good: inf && jobs && d, cpi, u, debtGDP: debt };
  }
  const counted = (h) => h.filter((r) => r.date > GOAL.start && r.date <= GOAL.election);
  const goodCount = (h) => counted(h).filter((r) => check(r).good).length;

  /* ---------- state ---------- */
  let G = null; // { eco, seed, cash, fis, turn, events:[{date,id}], pending, last, done }
  function load() {
    try {
      const raw = localStorage.getItem(KEY); if (!raw) return { best: null };
      return JSON.parse(raw);
    } catch (e) { return { best: null }; }
  }
  function store(extra) {
    const o = load();
    const out = { best: o.best ?? null, played: o.played || 0, ...extra };
    if (G && !G.done) out.game = { seed: G.seed, cash: G.cash, fis: G.fis, turn: G.turn, events: G.events, pending: G.pending, date: G.eco.snapshot().date, eco: G.eco.serialize() };
    else delete out.game;
    try { localStorage.setItem(KEY, JSON.stringify(out)); } catch (e) { /* storage full or blocked: play on without saving */ }
  }

  function newGame() {
    const fixed = +new URLSearchParams(location.search).get("seed");
    const seed = fixed > 0 ? fixed : Math.floor(Math.random() * 1e9);
    const eco = new OzEconomy.SharedEconomy({ seed, seats: { rba: "player", treasurer: "player" } });
    eco.advanceMonth(); // January 2027 on the board
    G = { eco, seed, cash: eco.snapshot().national.cash, fis: 0, turn: 0, events: [], pending: null, last: null, done: false };
    G.pending = rollEvent();
    store();
    turnScreen();
  }
  function resume(sv) {
    try {
      const eco = OzEconomy.SharedEconomy.deserialize(sv.eco);
      G = { eco, seed: sv.seed, cash: sv.cash, fis: sv.fis, turn: sv.turn, events: sv.events || [], pending: sv.pending || null, last: null, done: false };
      turnScreen();
    } catch (e) { store({ game: null }); title(); }
  }

  /* Roll this turn's event (none in the first turn, about two turns in five after that). */
  function rollEvent() {
    const r = rng(G.seed * 31 + G.turn * 977);
    if (G.turn === 0 || r() > 0.42) return null;
    const list = EVENTS.filter((e) => !e.rare || r() < 0.3);
    const pick = list[Math.floor(r() * list.length)];
    const ev = OzEconomy.ENGINE_EVENTS.find((x) => x.id === pick.id); if (!ev) return null;
    const mag = +(ev.mag[0] + (ev.mag[1] - ev.mag[0]) * (0.3 + 0.5 * r())).toFixed(2);
    const months = Math.round(ev.dur[0] + (ev.dur[1] - ev.dur[0]) * r());
    return { id: pick.id, kind: pick.kind, mag, months, title: ev.title, body: ev.body || "" };
  }

  /* ---------- drawing ---------- */
  function spark(rows, key, lo, hi, band) {
    const w = 100, h = 30, pts = rows.map((r) => r[key]);
    if (pts.length < 2) return "";
    const min = Math.min(lo, ...pts), max = Math.max(hi, ...pts), y = (v) => h - 2 - ((v - min) / (max - min || 1)) * (h - 4);
    const x = (i) => (i / (pts.length - 1)) * w;
    const d = pts.map((v, i) => (i ? "L" : "M") + x(i).toFixed(1) + " " + y(v).toFixed(1)).join("");
    const b = band ? `<rect x="0" y="${y(band[1]).toFixed(1)}" width="${w}" height="${Math.max(1, y(band[0]) - y(band[1])).toFixed(1)}" fill="rgba(143,208,138,0.16)"/>` : "";
    return `<svg viewBox="0 0 ${w} ${h}" preserveAspectRatio="none" aria-hidden="true">${b}<path d="${d}" fill="none" stroke="#d6b262" stroke-width="1.6" vector-effect="non-scaling-stroke"/></svg>`;
  }
  function tiles(row, hist) {
    const c = check(row), recent = hist.slice(-18);
    const t = (k, v, target, ok, key, lo, hi, band) => `<div class="tile ${ok ? "ok" : "no"}"><div class="k">${k}</div><div class="v">${v}</div><div class="t">${target}</div>${spark(recent, key, lo, hi, band)}</div>`;
    return `<div class="tiles">${t("Inflation", f1(row.cpi) + "%", "2 to 3%", c.inf, "cpi", 1.5, 4, GOAL.band)}${t("Jobless", f1(row.unemployment) + "%", "5.5% or less", c.jobs, "unemployment", 4, 6, null)}${t("Debt", Math.round(row.debtGDP) + "%", "45% or less", c.debt, "debtGDP", 30, 46, null)}</div>`;
  }
  function goalBar(hist, date) {
    const good = goodCount(hist), left = Math.max(0, ym(GOAL.election) - ym(date)), pct = Math.min(100, (good / GOAL.landslide) * 100);
    return `<div class="goalbar"><div class="row"><span><b>${good}</b> good month${good === 1 ? "" : "s"} · ${GOAL.need} to win</span><span class="mute">${left ? left + " months to the election" : "Election month"}</span></div>
      <div class="track ${good >= GOAL.need ? "won" : ""}"><i style="width:${pct}%"></i><b style="left:${(GOAL.need / GOAL.landslide) * 100}%"></b></div></div>`;
  }
  const who = (k, name, role) => `<div class="who"><img src="${face(k)}" alt=""><div><b>${name}</b><span>${role}</span></div></div>`;

  /* ---------- screens ---------- */
  function title() {
    G = null;
    const o = load(), sv = o.game;
    const best = o.best;
    app.innerHTML = `<section class="title fade"><a class="back" href="../#home">&larr; Margin</a><div class="in">
      <h1>OzBot<small>POCKET EDITION</small></h1>
      <p>Run Australia's economy from January 2027 to the election in May 2030. You set the cash rate and the Budget. Every three months, see what your choices did.</p>
      <ul class="howto small">
        <li>A <b>good month</b> has inflation inside the 2 to 3% band, unemployment at 5.5% or lower, and government debt at or under 45% of GDP.</li>
        <li>Deliver <b>10 good months</b> before the election to be returned. 20 is a landslide.</li>
        <li>Inflation starts near 4%. Squeezing it out with high rates costs jobs. That's the puzzle.</li>
      </ul>
      ${sv ? `<button class="btn" id="go-on">Carry on: ${esc(nice(sv.date || "2027-01"))}</button><button class="btn ghost" id="go">New game</button>` : `<button class="btn" id="go">Start in January 2027</button>`}
      <p class="small mute">${best != null ? `Your best: ${best} good months. ` : ""}About five minutes a game. The economy is OzBot's own model, and every number in it is a game number.</p>
    </div></section>`;
    document.getElementById("go").onclick = newGame;
    const on = document.getElementById("go-on"); if (on) on.onclick = () => resume(sv);
  }

  function turnScreen() {
    const s = G.eco.snapshot(), n = s.national, hist = G.eco.history, row = hist[hist.length - 1];
    const left = ym(GOAL.election) - ym(s.date), step = Math.min(3, left);
    const adv = G.eco.rbaAdvice(), ev = G.pending;
    const cashSteps = [-0.5, -0.25, 0, 0.25, 0.5];
    const fisPct = r1(G.fis * 100);
    const fisWord = G.fis > 0 ? `+${f1(G.fis * 100)}% of GDP more than at the start` : G.fis < 0 ? `${f1(G.fis * 100)}% of GDP less than at the start` : "the same as at the start";
    const meet = s.calendar.rbaMeetingIn;
    app.innerHTML = `<div class="fade">
      <div class="bar"><a class="back" href="../#home">&larr; Margin</a><span class="date">${nice(s.date)}</span><span class="chip">Turn ${G.turn + 1}</span></div>
      ${goalBar(hist, s.date)}
      ${tiles(row, hist)}
      ${ev ? `<div class="panel event">${who("malthus", "Malthus", "Shocks and disasters")}<h3>${esc(ev.title)}</h3><p class="say">${esc(ev.body)}</p><span class="tag ${KIND[ev.kind].cls}">${KIND[ev.kind].tag}</span><p class="hint">${KIND[ev.kind].what}</p></div>` : ""}
      <div class="panel lever">${who("hayek", "Hayek", "Your Reserve Bank adviser")}
        <div class="now"><div><div class="small mute">Cash rate for the next Board meeting</div><div class="big">${f2(G.cash)}%</div></div><div class="small mute" style="text-align:right">Now ${f2(n.cash)}%<br>Home loans about ${f1(n.mortgageRate)}%</div></div>
        <div class="steps" role="group" aria-label="Change the cash rate">${cashSteps.map((d) => `<button data-cash="${d}" class="${Math.abs(G.cash - (n.cash + d)) < 0.001 ? "on" : ""}">${d === 0 ? "Hold" : (d > 0 ? "+" : "&minus;") + Math.abs(d).toFixed(2)}</button>`).join("")}</div>
        <p class="hint">Bank staff would set <b>${f2(adv.rate)}%</b>. ${esc(adv.why)}${meet ? ` Next meeting in ${meet} month${meet === 1 ? "" : "s"}.` : ""}</p>
      </div>
      <div class="panel lever">${who("keynes", "Keynes", "Your Treasury adviser")}
        <div class="now"><div><div class="small mute">Government spending</div><div class="big">${fisPct > 0 ? "+" : ""}${f1(fisPct)}%</div></div><div class="small mute" style="text-align:right">Budget ${n && s.budget.budgetGDP >= 0 ? "surplus" : "deficit"} ${f1(Math.abs(s.budget.budgetGDP))}% of GDP<br>Debt ${Math.round(s.budget.debtGDP)}% of GDP</div></div>
        <div class="steps three" role="group" aria-label="Change government spending"><button data-fis="-1">Cut 0.5%</button><button data-fis="0" class="on">Keep</button><button data-fis="1">Boost 0.5%</button></div>
        <p class="hint">Spending is ${fisWord}. More spending lifts jobs quickly but adds to prices and debt; cuts do the opposite.</p>
      </div>
      <button class="btn" id="play">Play ${step === 1 ? "to election day" : `the next ${step} months`}</button>
      <p class="small mute" style="text-align:center"><a href="#" id="quit">Back to the title</a></p>
    </div>`;
    app.querySelectorAll("[data-cash]").forEach((b) => b.onclick = () => {
      G.cash = Math.max(0.1, Math.min(10, +(n.cash + +b.dataset.cash).toFixed(2)));
      app.querySelectorAll("[data-cash]").forEach((x) => x.classList.toggle("on", x === b));
      app.querySelector(".lever .big").textContent = f2(G.cash) + "%";
    });
    let fisMove = 0;
    app.querySelectorAll("[data-fis]").forEach((b) => b.onclick = () => {
      const d = +b.dataset.fis;
      const next = Math.max(FIS.min, Math.min(FIS.max, +(G.fis + d * FIS.step).toFixed(3)));
      if (d && next === G.fis) return; // at the limit
      fisMove = d;
      app.querySelectorAll("[data-fis]").forEach((x) => x.classList.toggle("on", x === b));
      app.querySelectorAll(".lever .big")[1].textContent = (next > 0 ? "+" : "") + f1(next * 100) + "%";
    });
    document.getElementById("play").onclick = () => play(step, fisMove);
    document.getElementById("quit").onclick = (e) => { e.preventDefault(); store(); title(); };
    window.scrollTo(0, 0);
  }

  function play(step, fisMove) {
    const eco = G.eco, before = eco.history[eco.history.length - 1], cashBefore = eco.snapshot().national.cash;
    eco.setCashRate(G.cash);
    if (fisMove) {
      G.fis = Math.max(FIS.min, Math.min(FIS.max, +(G.fis + fisMove * FIS.step).toFixed(3)));
      eco.setFiscal({ purchasesAdj: G.fis }, { effective: "now", note: fisMove > 0 ? "Spending boost" : "Spending cuts" });
    }
    const ev = G.pending;
    if (ev) { eco.injectShock({ id: ev.id, mag: ev.mag, months: ev.months, supply: ev.kind === "supply" }); G.events.push({ date: eco.snapshot().date, id: ev.id, title: ev.title, kind: ev.kind }); }
    const rows = [];
    for (let i = 0; i < step; i++) { eco.advanceMonth(); rows.push(eco.history[eco.history.length - 1]); }
    G.turn++;
    const after = rows[rows.length - 1];
    G.last = { before, after, rows, cashBefore, cashAfter: eco.snapshot().national.cash, fisMove, ev };
    G.pending = after.date < GOAL.election ? rollEvent() : null;
    if (after.date >= GOAL.election) { finish(); return; }
    store();
    resultScreen();
  }

  /* Adam Smith's one-paragraph read of the quarter, from what actually moved. */
  function explain(L) {
    const dc = r1(L.after.cpi) - r1(L.before.cpi), du = r1(L.after.unemployment) - r1(L.before.unemployment), dr = L.cashAfter - L.cashBefore;
    const move = (d, w) => Math.abs(d) < 0.05 ? `${w} held steady` : `${w} ${d > 0 ? "rose" : "fell"} ${f1(Math.abs(d))} points`;
    const out = [`${move(dc, "Inflation")} to ${f1(L.after.cpi)}%, and ${move(du, "unemployment").replace("Unemployment", "unemployment")} to ${f1(L.after.unemployment)}%.`];
    if (dr > 0.01) out.push(dc <= 0 ? "Higher rates make mortgages dearer, so households spend less and price rises slow." : "You raised rates, but they take a year or more to bite fully. Watch the trend, not one quarter.");
    else if (dr < -0.01) out.push(du <= 0 ? "Cheaper loans are lifting spending, and businesses are hiring." : "You cut rates; the boost to spending takes time to arrive.");
    if (L.fisMove > 0) out.push("The spending boost adds to demand straight away, but it is borrowed money: debt creeps up.");
    if (L.fisMove < 0) out.push("Spending cuts take demand out of the economy: good for prices and debt, hard on jobs.");
    if (L.ev) out.push(L.ev.kind === "supply" ? `The ${L.ev.title.toLowerCase()} pushed costs up, which lifts prices even as output slips.` : L.ev.kind === "down" ? `The ${L.ev.title.toLowerCase()} took spending out of the economy.` : `The ${L.ev.title.toLowerCase()} added to spending.`);
    if (out.length === 1) out.push(r1(L.after.cpi) > 3 ? "Inflation is still above the band. Higher rates would cool it, at some cost to jobs." : r1(L.after.unemployment) > GOAL.maxU ? "Unemployment is above 5.5%. Lower rates or more spending would help, if inflation allows." : "A steady hand. Small moves are often best when the numbers are close to target.");
    return out;
  }

  function resultScreen() {
    const L = G.last, hist = G.eco.history, s = G.eco.snapshot();
    app.innerHTML = `<div class="fade">
      <div class="bar"><span></span><span class="date">${nice(s.date)}</span><span class="chip">Turn ${G.turn} done</span></div>
      ${goalBar(hist, s.date)}
      <div class="panel">${who("smith", "Adam Smith", "Chief of staff")}
        <div class="months">${L.rows.map((r) => { const c = check(r); return `<div class="month ${c.good ? "good" : "bad"}"><span class="m">${short(r.date)}</span><span>Inflation ${f1(r.cpi)}%</span><span>Jobless ${f1(r.unemployment)}%</span><span class="g" aria-label="${c.good ? "good month" : "missed"}">${c.good ? "&#10003;" : "&times;"}</span></div>`; }).join("")}</div>
        <div style="margin-top:12px">${explain(L).map((t) => `<p class="say">${esc(t)}</p>`).join("")}</div>
      </div>
      ${tiles(hist[hist.length - 1], hist)}
      <button class="btn" id="next">Next quarter</button>
    </div>`;
    document.getElementById("next").onclick = turnScreen;
    window.scrollTo(0, 0);
  }

  function chart(rows) {
    const w = 320, h = 150, pad = 18, lo = 1, hi = 7;
    const x = (i) => pad + (i / Math.max(1, rows.length - 1)) * (w - pad * 2), y = (v) => h - pad - ((Math.max(lo, Math.min(hi, v)) - lo) / (hi - lo)) * (h - pad * 2);
    const line = (k, col) => `<path d="${rows.map((r, i) => (i ? "L" : "M") + x(i).toFixed(1) + " " + y(r[k]).toFixed(1)).join("")}" fill="none" stroke="${col}" stroke-width="2"/>`;
    const grid = [2, 3, 5].map((v) => `<line x1="${pad}" x2="${w - pad}" y1="${y(v)}" y2="${y(v)}" stroke="rgba(244,234,210,0.15)" stroke-dasharray="3 3"/><text x="2" y="${y(v) + 4}" font-size="10" fill="#a59c88">${v}</text>`).join("");
    const goods = rows.map((r, i) => check(r).good ? `<rect x="${x(i) - 2}" y="${h - pad + 4}" width="4" height="6" fill="#8fd08a"/>` : "").join("");
    return `<svg viewBox="0 0 ${w} ${h}" aria-label="Inflation and unemployment over the term"><rect x="${pad}" y="${y(3)}" width="${w - pad * 2}" height="${y(2) - y(3)}" fill="rgba(143,208,138,0.12)"/>${grid}${line("unemployment", "#4d988e")}${line("cpi", "#d6b262")}${goods}</svg>`;
  }

  function finish() {
    G.done = true;
    const hist = G.eco.history, good = goodCount(hist), rows = counted(hist);
    const res = good >= GOAL.landslide ? "landslide" : good >= GOAL.need ? "returned" : "out";
    const head = { landslide: "Returned in a landslide", returned: "Government returned", out: "Voted out" }[res];
    const o = load(), best = Math.max(o.best ?? 0, good), newBest = o.best == null || good > o.best;
    G.last = null;
    store({ best, played: (o.played || 0) + 1 });
    let xp = null;
    try { if (window.StudyXP) xp = StudyXP.add("ozbot", res === "out" ? 20 : 30, "Fought an OzBot election"); } catch (e) { xp = null; }
    const shocks = G.events.length ? G.events.map((e) => `${short(e.date)}: ${esc(e.title)}`).join(" · ") : "A quiet term: no shocks landed.";
    const lesson = res === "out"
      ? "Most losses come from one of two traps: holding rates too high for too long (inflation falls but unemployment climbs past 5.5%), or cutting too early (jobs look fine but inflation never gets back into the band)."
      : "You found the narrow path: enough pressure to pull inflation into the band without pushing unemployment past 5.5%. That trade-off is the short-run Phillips curve at work.";
    app.innerHTML = `<div class="fade">
      <div class="bar"><a class="back" href="../#home">&larr; Margin</a><span class="date">May 2030</span><span class="chip">Election</span></div>
      <div class="panel result">${who("smith", "Adam Smith", "Chief of staff")}
        <h2>${head}</h2><div class="score">${good}</div><p class="small mute" style="text-align:center;margin:0">good months out of ${rows.length}${newBest && o.best != null ? " · a new best" : ""}${xp && xp.gained ? ` · +${xp.gained} study XP` : ""}</p>
        <div class="chart" style="margin-top:12px">${chart(rows)}<div class="legend"><span><i style="background:#d6b262"></i>Inflation</span><span><i style="background:#4d988e"></i>Unemployment</span><span><i style="background:#8fd08a;height:6px;width:6px"></i>Good month</span></div></div>
        <p class="say" style="margin-top:12px">${lesson}</p>
        <p class="hint">${shocks}</p>
      </div>
      <button class="btn" id="again">Play another term</button>
      <a class="btn ghost" style="text-align:center;line-height:48px;text-decoration:none" href="../#t-e9-notes">Read the AD/AS notes</a>
    </div>`;
    document.getElementById("again").onclick = newGame;
    window.scrollTo(0, 0);
  }

  // A test hook: ?seed=123 starts a fixed game, so the smoke test always sees the same world.
  window.OzPocket = { newGame, title, get state() { return G; } };
  if (!window.OzEconomy) { app.innerHTML = `<p style="padding:24px">The economy didn't load. Check your connection and reload the page.</p>`; return; }
  title();
})();
