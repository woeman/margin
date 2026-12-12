/* Margin Live: the host screen (the teacher's laptop on the projector).
   The host keeps every score in this browser tab and sends the room's state to
   the phones a few times a second. Nothing is saved anywhere else; the room and
   its scores last until this tab is closed (sessionStorage only). */
(function () {
  "use strict";
  const { GAMES, isRight, parseNum, fmtAns } = window.LiveGames;
  const N = window.LiveNet, D = window.LiveDraw, esc = D.esc;
  const SH = ["▲", "◆", "●", "■"], L = ["A", "B", "C", "D"];
  const TEAMS = ["Bulls", "Bears"];
  const $ = s => document.querySelector(s);
  const view = $("#view");

  // ---------- state ----------
  let net = null, code = "", conn = "connecting";
  let players = new Map();   // id -> { n, sc, st (streak), tm (team), seen, ok (right answers) }
  const kicked = new Set();
  let game = null, opts = { n: 0, secs: 0 }, qs = [], i = -1, ph = "pick";
  let deadline = 0, qStart = 0, ans = new Map(); // ans: id -> { a, t, ok, pts, tr, fin }
  let raceOrder = [], log = [], tug = { pos: 0, last: null };
  let tick = null, sendT = null, beat = null;

  // ---------- keep the room through a refresh ----------
  const KEY = "margin-live-host";
  function save() {
    try { sessionStorage.setItem(KEY, JSON.stringify({ code, at: Date.now(), players: [...players].map(([id, p]) => [id, { n: p.n, sc: p.sc, tm: p.tm, ok: p.ok, st: p.st }]), kicked: [...kicked] })); } catch (e) {}
  }
  function restore() {
    try {
      const s = JSON.parse(sessionStorage.getItem(KEY) || "null");
      if (!s || Date.now() - s.at > 4 * 3600e3 || !s.code) return "";
      s.players.forEach(([id, p]) => players.set(id, Object.assign({ seen: 0 }, p)));
      (s.kicked || []).forEach(id => kicked.add(id));
      return s.code;
    } catch (e) { return ""; }
  }

  // ---------- network ----------
  function openRoom() {
    const old = restore();
    const onState = s => { conn = s; paintConn(); if (s === "up") send(); };
    if (old && (N.testBroker || N.BROKERS.length)) {
      net = N.room(old, "host", onMsg, onState); code = old; save(); render();
      return;
    }
    N.hostRoom(onMsg, onState).then(r => {
      if (!r) { conn = "down"; paintConn(); render(); return; }
      net = r; code = r.code; conn = "up"; save(); paintConn(); render(); send();
    });
  }
  function onMsg(m) {
    if (!m || typeof m !== "object" || typeof m.id !== "string" || m.id.length > 24) return;
    const id = m.id;
    if (kicked.has(id)) return;
    let p = players.get(id);
    if (m.t === "hi") {
      const n = cleanName(m.n);
      if (!n) return;
      if (!p) {
        p = { n: uniqueName(n, id), sc: 0, st: 0, ok: 0, tm: teamFor(), seen: Date.now() };
        players.set(id, p); save(); if (ph === "lobby") render(); else paintCount();
      }
      p.seen = Date.now(); send(); return;
    }
    if (!p) return;
    p.seen = Date.now();
    if (m.t === "bye") { players.delete(id); save(); if (ph === "lobby") render(); send(); return; }
    if (m.t === "ans" && ph === "q" && m.q === i) answer(id, p, m);
  }
  function teamFor() { let a = 0, b = 0; players.forEach(p => p.tm ? b++ : a++); return a <= b ? 0 : 1; }
  function cleanName(n) { return String(n || "").replace(/[\u0000-\u001f<>]/g, "").replace(/\s+/g, " ").trim().slice(0, 16); }
  function uniqueName(n, id) {
    const taken = new Set([...players.values()].map(p => p.n.toLowerCase()));
    if (!taken.has(n.toLowerCase())) return n;
    for (let k = 2; k < 99; k++) if (!taken.has((n + " " + k).toLowerCase())) return n + " " + k;
    return n + " " + id.slice(0, 3);
  }

  // The state every phone sees. Answers stay hidden until the reveal.
  function snapshot() {
    const q = qs[i], rev = ph === "rev" || ph === "end";
    const ranked = rank();
    const res = {};
    ranked.forEach((p, k) => {
      const a = ans.get(p.id);
      const r = { sc: p.sc, rk: k + 1, tm: p.tm };
      if (a && game) { r.an = 1; if (game.kind === "num") { r.tr = a.tr; r.ok = a.ok ? 1 : 0; if (a.ok) r.pl = a.place + 1; } if (rev) { r.ok = a.ok ? 1 : 0; r.pts = a.pts; r.a = a.a; } }
      res[p.id] = r;
    });
    const s = { t: "st", ph, code, res, out: [...kicked], top: ranked.slice(0, 5).map(p => [p.n, p.sc]), np: players.size };
    if (game) s.g = { id: game.id, title: game.title, kind: game.kind, s: game.s, cover: game.cover };
    if (q && (ph === "q" || ph === "rev")) {
      s.i = i; s.of = qs.length; s.left = ph === "q" ? Math.max(0, deadline - Date.now()) : 0; s.secs = opts.secs;
      const pq = { k: q.k, q: q.q, p: q.p };
      if (q.o) pq.o = q.o; if (q.og) pq.og = q.og; if (q.g) pq.g = q.g;
      if (game.kind === "num") { pq.unit = q.unit; pq.dp = q.dp; }
      if (rev) { pq.a = q.a; pq.ans = game.kind === "num" ? fmtAns(q) : q.o[q.a]; pq.x = q.x; }
      s.q = pq;
    }
    if (game && game.kind === "tug") s.tug = { pos: Math.round(tug.pos), last: tug.last };
    if (ph === "end") s.sum = { right: log.length };
    return s;
  }
  function send() { clearTimeout(sendT); sendT = setTimeout(() => { if (net && conn === "up") net.send(snapshot()); }, 120); }

  // ---------- game flow ----------
  function pick(id) {
    game = GAMES.find(g => g.id === id); opts = { n: game.n, secs: game.secs };
    ph = "lobby"; render(); send();
  }
  function start() {
    qs = game.make(opts.n); i = -1; log = []; tug = { pos: 0, last: null };
    players.forEach(p => { p.sc = 0; p.st = 0; p.ok = 0; });
    next();
  }
  function next() {
    i++;
    if (i >= qs.length) return finish();
    ph = "q"; ans = new Map(); raceOrder = [];
    qStart = Date.now(); deadline = qStart + opts.secs * 1000;
    render(); send();
    clearInterval(tick); tick = setInterval(onTick, 250);
  }
  function active() { const now = Date.now(); return [...players.entries()].filter(([, p]) => now - p.seen < 30000); }
  function onTick() {
    if (ph !== "q") return;
    const left = deadline - Date.now();
    paintTimer(left);
    const act = active();
    const done = act.length > 0 && act.every(([id]) => { const a = ans.get(id); return a && (game.kind !== "num" || a.fin); });
    if (left <= 0 || done) reveal();
  }
  function answer(id, p, m) {
    const q = qs[i], now = Date.now();
    if (now > deadline + 400) return;
    let a = ans.get(id);
    if (game.kind === "num") {
      if (a && a.fin) { send(); return; }
      const tr = (a ? a.tr : 0) + 1;
      if (m.n !== tr) { send(); return; } // a repeat of a try already counted
      const v = parseNum(m.a);
      if (!Number.isFinite(v)) { send(); return; }
      const ok = isRight(q, v);
      a = Object.assign(a || {}, { a: v, tr, t: now - qStart, ok, fin: ok || tr >= 3 });
      if (ok) { a.place = raceOrder.length; raceOrder.push(id); a.pts = a.place === 0 ? 1000 : Math.max(300, 800 - 50 * (a.place - 1)); p.sc += a.pts; p.st++; p.ok++; }
      else { a.pts = 0; if (a.fin) p.st = 0; }
      ans.set(id, a);
      paintLive(); send(); return;
    }
    if (a) { send(); return; } // one answer per question
    const choice = Number(m.a);
    if (!(choice >= 0 && choice < (q.o || []).length)) return;
    const ok = choice === q.a, frac = Math.max(0, (deadline - now) / (opts.secs * 1000));
    a = { a: choice, t: now - qStart, ok, pts: 0 };
    if (ok) { a.pts = Math.round(500 + 500 * frac) + Math.min(p.st, 3) * 50; p.sc += a.pts; p.st++; p.ok++; } else p.st = 0;
    ans.set(id, a);
    paintLive(); send();
  }
  function reveal() {
    if (ph !== "q") return;
    clearInterval(tick); ph = "rev";
    const q = qs[i];
    if (game.kind === "num") players.forEach((p, id) => { const a = ans.get(id); if (!a || !a.ok) p.st = 0; });
    else players.forEach((p, id) => { if (!ans.has(id)) p.st = 0; });
    const act = active().length || players.size, got = [...ans.values()].filter(a => a.ok).length;
    const dist = q.o ? q.o.map((_, k) => [...ans.values()].filter(a => a.a === k).length) : null;
    const row = { k: q.k, q: q.q, ans: game.kind === "num" ? fmtAns(q) : q.o[q.a], right: got, of: act, dist };
    if (game.kind === "tug") {
      const rate = t => { const ids = [...players.entries()].filter(([, p]) => p.tm === t); if (!ids.length) return 0; return ids.filter(([id]) => (ans.get(id) || {}).ok).length / ids.length; };
      const r0 = rate(0), r1 = rate(1), step = (r0 - r1) * 34;
      tug.pos = Math.max(-100, Math.min(100, tug.pos + step));
      tug.last = [Math.round(r0 * 100), Math.round(r1 * 100)];
      row.tug = tug.last;
    }
    log.push(row); save();
    render(); send();
  }
  function finish() { clearInterval(tick); ph = "end"; save(); render(); send(); }
  function rank() { return [...players.entries()].map(([id, p]) => Object.assign({ id }, p)).sort((a, b) => b.sc - a.sc || a.n.localeCompare(b.n)); }
  function kick(id) {
    const p = players.get(id); if (!p) return;
    if (!confirm(`Remove ${p.n} from the room?`)) return;
    kicked.add(id); players.delete(id); save(); render(); send();
  }

  // ---------- drawing ----------
  function paintConn() {
    const el = $("#conn"); if (!el) return;
    const t = { up: "Connected", connecting: "Connecting…", down: "Can't reach the link" }[conn] || "Reconnecting…";
    el.className = "status " + (conn === "up" ? "up" : conn === "down" ? "down" : "");
    el.innerHTML = `<i></i>${t}${code ? ` · Room <b>${esc(code)}</b>` : ""}`;
  }
  function joinUrl() {
    const u = new URL("./", location.href);
    u.search = ""; u.hash = "";
    u.searchParams.set("r", code);
    if (N.testBroker) u.searchParams.set("broker", N.testBroker);
    return u.toString();
  }
  function shortUrl() { return joinUrl().replace(/^https?:\/\//, "").replace(/\?.*$/, ""); }
  const fmtTeam = t => TEAMS[t];

  function render() {
    paintConn();
    if (ph === "pick") return renderPick();
    if (ph === "lobby") return renderLobby();
    if (ph === "q") return renderQ();
    if (ph === "rev") return renderRev();
    if (ph === "end") return renderEnd();
  }

  function card(g) {
    return `<button class="gcard frame" data-pick="${g.id}">
      <div class="pic">${D.art(g.cover, "", "")}<span class="fmt">${esc(g.fmt)}</span></div>
      <div class="body"><span class="tag">${esc(g.tag)}</span><h3>${esc(g.title)}</h3><p>${esc(g.blurb)}</p>
      <span class="mute">${g.n} questions · ${g.secs} seconds each</span></div></button>`;
  }
  function renderPick() {
    const e = GAMES.filter(g => g.s === "e"), f = GAMES.filter(g => g.s === "f");
    view.innerHTML = `<div class="intro rise"><div><span class="cap mute">Margin Live</span><h1>Class games</h1></div>
      <p>Pick a game. Students scan the QR code with their phones and join with a nickname. Nothing is saved: the room ends when you close this tab.</p></div>
      ${conn === "down" ? warnDown() : ""}
      <div class="subj"><span class="dot" style="background:var(--econ)"></span><h2>Economics</h2></div>
      <div class="cards">${e.map(card).join("")}</div>
      <div class="subj"><span class="dot" style="background:var(--fin)"></span><h2>Finance</h2></div>
      <div class="cards">${f.map(card).join("")}</div>
      <div class="help frame"><b>How it works</b><span>1. Pick a game and put this screen on the projector. 2. Students scan the code or go to the link and type the room code. 3. Press Start when everyone's in. Space or Enter moves to the next step.</span></div>`;
    view.querySelectorAll("[data-pick]").forEach(b => b.onclick = () => pick(b.dataset.pick));
  }
  function warnDown() {
    return `<div class="warn"><b>The class link can't connect.</b> This network may block the free relay Margin Live uses. Try a phone hotspot for this laptop, or reload the page. Students' phones need to reach it too.</div>`;
  }
  function renderLobby() {
    const ps = rank();
    const sel = (name, vals, cur, lab) => `<label>${lab}<select data-set="${name}">${vals.map(v => `<option value="${v}"${v === cur ? " selected" : ""}>${v}</option>`).join("")}</select></label>`;
    const nVals = [...new Set([5, 8, 10, 12, 15, game.n])].filter(v => v <= Math.max(game.bank * 2, 15)).sort((a, b) => a - b);
    const sVals = [...new Set([15, 20, 30, 45, 60, 75, 90, game.secs])].sort((a, b) => a - b);
    view.innerHTML = `${conn === "down" ? warnDown() : ""}<div class="lobby rise">
      <div class="join frame">
        <span class="cap">Scan to join</span>
        ${code ? D.qr(joinUrl()) : `<div class="spin" style="margin:120px auto"></div><p class="mute">Opening the room…</p>`}
        <span class="mute">or go to <b class="url">${esc(code ? shortUrl() : "")}</b> and type</span>
        <div class="code">${esc(code || "······")}</div>
      </div>
      <div>
        <div class="ghead">${D.art(game.cover, "", "")}<div><span class="cap mute">${esc(game.fmt)} · ${esc(game.tag)}</span><h1>${esc(game.title)}</h1></div></div>
        <p style="font-size:20px">${esc(game.blurb)}</p>
        ${game.kind === "tug" ? `<p class="mute" style="margin-top:8px">Players are split into Bulls and Bears as they join.</p>` : ""}
        <div class="players" id="plist">${ps.length ? ps.map(p => `<button class="chip${game.kind === "tug" ? " t" + p.tm : ""}" data-kick="${esc(p.id)}" title="Remove ${esc(p.n)}">${esc(p.n)}</button>`).join("") : `<span class="mute" style="font-size:20px">Waiting for players…</span>`}</div>
        <div class="settings">${sel("n", nVals, opts.n, "Questions")}${sel("secs", sVals, opts.secs, "Seconds each")}
          <div class="count" id="pcount">${ps.length} ${ps.length === 1 ? "player" : "players"}</div></div>
        <div class="acts"><button class="btn gold" id="go" ${ps.length ? "" : "disabled"}>Start game</button><button class="btn ghost" id="back">Choose another game</button></div>
        <p class="key" style="margin-top:12px">Click a name to remove it. Students who lose signal can rejoin with the same code.</p>
      </div></div>`;
    view.querySelectorAll("[data-kick]").forEach(b => b.onclick = () => kick(b.dataset.kick));
    view.querySelectorAll("[data-set]").forEach(s => s.onchange = () => { opts[s.dataset.set] = Number(s.value); });
    $("#go").onclick = start;
    $("#back").onclick = () => { ph = "pick"; game = null; ans = new Map(); render(); send(); };
  }
  function paintCount() { const c = $("#acount"); if (c) c.innerHTML = answeredHtml(); }
  function answeredHtml() {
    const n = active().length || players.size, a = game && game.kind === "num" ? [...ans.values()].filter(x => x.fin).length : ans.size;
    return `<b>${a}</b>of ${n} ${game && game.kind === "num" ? "done" : "answered"}`;
  }
  function timerHtml(left) {
    const f = Math.max(0, Math.min(1, left / (opts.secs * 1000))), c = 2 * Math.PI * 42;
    return `<svg viewBox="0 0 96 96"><circle cx="48" cy="48" r="42" fill="none" stroke="var(--surf2)" stroke-width="8"/><circle cx="48" cy="48" r="42" fill="none" stroke="${f < 0.25 ? "var(--bad)" : "var(--hi)"}" stroke-width="8" stroke-dasharray="${c}" stroke-dashoffset="${(c * (1 - f)).toFixed(1)}" stroke-linecap="round"/></svg><b>${Math.ceil(Math.max(0, left) / 1000)}</b>`;
  }
  function paintTimer(left) { const t = $("#timer"); if (t) t.innerHTML = timerHtml(left); }
  function qbar(extra) {
    return `<div class="qbar"><div><span class="cap mute">${esc(game.title)} · Question ${i + 1} of ${qs.length}</span><div class="cap" style="font-size:16px;margin-top:4px">${esc(qs[i].k)}</div></div>${extra}</div>`;
  }
  function optsHtml(q, rev) {
    if (q.og) {
      const dist = rev ? q.og.map((_, k) => [...ans.values()].filter(a => a.a === k).length) : null, tot = Math.max(1, ans.size);
      return `<div class="opts gr">${q.og.map((g, k) => `<div class="opt o${k}${rev && k !== q.a ? " dim" : ""}${rev && k === q.a ? " right" : ""}"><span class="lab"><span class="shape">${SH[k]}</span>${L[k]}${rev ? `<span class="n" style="margin-left:auto">${dist[k]}</span>` : ""}</span>${D.adas(g, { small: 1, label: q.o[k] })}${rev ? `<span>${esc(q.o[k])}</span><span class="fill" style="width:${dist[k] / tot * 100}%"></span>` : ""}</div>`).join("")}</div>`;
    }
    const dist = rev ? q.o.map((_, k) => [...ans.values()].filter(a => a.a === k).length) : null, tot = Math.max(1, ans.size);
    return `<div class="opts">${q.o.map((o, k) => `<div class="opt o${k}${rev && k !== q.a ? " dim" : ""}${rev && k === q.a ? " right" : ""}"><span class="shape">${SH[k]}</span><span>${esc(o)}</span>${rev ? `<span class="n">${dist[k]}</span><span class="fill" style="width:${dist[k] / tot * 100}%"></span>` : ""}</div>`).join("")}</div>`;
  }
  function picture(q) {
    if (q.g) return `<div class="qgraph frame" style="padding:10px">${D.adas(q.g, { label: "The graph for this question" })}</div>`;
    return q.p ? D.art(q.p, "qpic", "") : "";
  }
  function renderQ() {
    const q = qs[i];
    let body;
    if (game.kind === "num") {
      body = `<div class="racebox"><div class="frame x" style="margin:0"><span class="cap">Type the answer on your phone</span><p style="margin-top:8px">Answer in ${q.unit === "$" ? "dollars" : q.unit === "%" ? "per cent" : "numbers"}${q.dp ? `, to ${q.dp} decimal place${q.dp > 1 ? "s" : ""}` : ""}. Three tries each. The first right answer wins 1,000 points.</p>${q.p ? D.art(q.p, "qpic", "") : ""}</div>
        <div><span class="cap">Right so far</span><div class="feed" id="feed">${feedHtml()}</div></div></div>`;
    } else body = optsHtml(q, false);
    view.innerHTML = `<div class="rise">${qbar(`<div class="answered" id="acount">${answeredHtml()}</div><div class="timer" id="timer">${timerHtml(deadline - Date.now())}</div>`)}
      <div class="qwrap"><p class="qtext">${esc(q.q)}</p>${game.kind === "num" ? "" : picture(q)}</div>
      ${game.kind === "tug" ? tugHtml(false) : ""}
      ${body}
      <div class="acts"><button class="btn ghost" id="skip">Show the answer now</button><span class="key" style="align-self:center">Space or Enter shows the answer</span></div></div>`;
    $("#skip").onclick = reveal;
  }
  function feedHtml() {
    if (!raceOrder.length) return `<span class="mute" style="font-size:20px">No one yet…</span>`;
    return raceOrder.slice(0, 8).map((id, k) => { const p = players.get(id), a = ans.get(id); return p ? `<div><span>${k + 1}. ${esc(p.n)}</span><b>${(a.t / 1000).toFixed(1)} s</b></div>` : ""; }).join("");
  }
  function paintLive() {
    if (ph !== "q") return;
    paintCount();
    if (game.kind === "num") { const f = $("#feed"); if (f) f.innerHTML = feedHtml(); }
  }
  function tugHtml(rev) {
    const c = [0, 1].map(t => [...players.values()].filter(p => p.tm === t).length);
    const left = 50 - tug.pos / 2; // Bulls pull to the left
    return `<div class="tug frame" style="margin-bottom:18px"><div class="teams"><span class="t0">◀ Bulls<small>${c[0]} players${rev && tug.last ? ` · ${tug.last[0]}% right` : ""}</small></span><span class="t1" style="text-align:right">Bears ▶<small>${c[1]} players${rev && tug.last ? ` · ${tug.last[1]}% right` : ""}</small></span></div>
      <div class="rope"><div class="line"></div><div class="mid"></div><div class="knot" style="left:${left}%"></div></div></div>`;
  }
  function boardHtml() {
    const r = rank().slice(0, 5);
    return `<div class="board frame"><span class="cap">Leaderboard</span><ol>${r.map((p, k) => `<li><span>${k + 1}. ${esc(p.n)}</span><b>${p.sc.toLocaleString("en-AU")}</b></li>`).join("") || `<li class="mute">No players yet</li>`}</ol></div>`;
  }
  function renderRev() {
    const q = qs[i], last = i === qs.length - 1, row = log[log.length - 1];
    let main;
    if (game.kind === "num") {
      main = `<div class="racebox"><div class="frame x" style="margin:0"><span class="cap">Answer</span><div class="bigans">${esc(fmtAns(q))}</div><p style="margin-top:10px">${esc(q.x)}</p></div><div><span class="cap">Fastest right answers</span><div class="feed">${feedHtml()}</div><p class="mute" style="margin-top:10px;font-size:20px">${row.right} of ${row.of} got it.</p></div></div>`;
    } else {
      main = `${game.kind === "tug" ? tugHtml(true) : ""}${optsHtml(q, true)}<div class="x frame"><div class="ans">${esc(q.o[q.a])}</div>${esc(q.x)}<p class="mute" style="margin-top:8px;font-size:20px">${row.right} of ${row.of} got it right.</p></div>`;
    }
    view.innerHTML = `<div class="rise">${qbar("")}
      <div class="qwrap"><div>${q.g && !q.og ? "" : `<p class="qtext" style="font-size:32px">${esc(q.q)}</p>`}${main}</div>
      <div class="side">${q.g && !q.og ? picture(q) : ""}${boardHtml()}</div></div>
      <div class="acts"><button class="btn gold" id="nx">${last ? "See the results" : "Next question"}</button><span class="key" style="align-self:center">Space or Enter for the next step</span></div></div>`;
    $("#nx").onclick = next;
  }
  function renderEnd() {
    const r = rank(), top = r.slice(0, 3);
    const order = [top[1], top[0], top[2]], cls = ["p2", "p1", "p3"];
    let tugLine = "";
    if (game.kind === "tug") {
      const w = tug.pos > 4 ? 0 : tug.pos < -4 ? 1 : -1;
      tugLine = `<h2 style="text-align:center;margin-top:6px">${w < 0 ? "The rope ended in the middle. It's a draw!" : `The ${TEAMS[w]} win the tug of war!`}</h2>${tugHtml(false)}`;
    }
    const topics = {};
    log.forEach(l => { const t = topics[l.k] || (topics[l.k] = { r: 0, n: 0 }); t.r += l.right; t.n += l.of; });
    const weak = Object.entries(topics).map(([k, t]) => [k, t.n ? t.r / t.n : 0]).sort((a, b) => a[1] - b[1]).filter(t => t[1] < 0.6).slice(0, 3);
    view.innerHTML = `<div class="rise"><div style="text-align:center"><span class="cap mute">${esc(game.title)} · final results</span><h1>Well played</h1></div>
      ${tugLine}
      <div class="podium">${order.map((p, k) => p ? `<div class="pod ${cls[k]}"><div class="nm">${esc(p.n)}</div><div class="sc">${p.sc.toLocaleString("en-AU")} points</div><div class="blk">${cls[k].slice(1)}</div></div>` : "").join("")}</div>
      <div class="endgrid">
        <div class="frame" style="padding:16px 20px"><span class="cap">Everyone</span><table><tbody>${r.map((p, k) => `<tr><td>${k + 1}</td><td>${esc(p.n)}${game.kind === "tug" ? ` <span class="mute">(${TEAMS[p.tm]})</span>` : ""}</td><td>${p.ok}/${log.length} right</td><td class="pct">${p.sc.toLocaleString("en-AU")}</td></tr>`).join("")}</tbody></table></div>
        <div class="frame" style="padding:16px 20px"><span class="cap">How the class went</span>
          ${weak.length ? `<p style="margin:8px 0 4px;font-size:19px">Worth going over again: <b>${weak.map(w => esc(w[0])).join(", ")}</b>.</p>` : `<p style="margin:8px 0 4px;font-size:19px">Most of the class got most questions right.</p>`}
          <table><thead><tr><th>Question</th><th>Answer</th><th>Right</th></tr></thead><tbody>${log.map((l, k) => { const pc = l.of ? Math.round(l.right / l.of * 100) : 0; return `<tr><td>${k + 1}. ${esc(l.k)}<div class="mute" style="font-size:15px">${esc(l.q.length > 110 ? l.q.slice(0, 107) + "…" : l.q)}</div></td><td>${esc(l.ans)}</td><td class="pct">${pc}%<div class="meter${pc < 50 ? " lo" : ""}"><b style="width:${pc}%"></b></div></td></tr>`; }).join("")}</tbody></table></div>
      </div>
      <div class="acts" style="justify-content:center"><button class="btn gold" id="again">Play again</button><button class="btn ghost" id="other">Choose another game</button></div>
      <p class="key" style="text-align:center;margin-top:12px">Students stay in the room for the next game. Close this tab to end the class.</p></div>`;
    $("#again").onclick = () => { ph = "lobby"; ans = new Map(); render(); send(); };
    $("#other").onclick = () => { ph = "pick"; game = null; ans = new Map(); render(); send(); };
  }

  // ---------- keyboard ----------
  document.addEventListener("keydown", e => {
    if (e.target.closest("select,input,textarea") || e.metaKey || e.ctrlKey || e.altKey) return;
    if (e.key !== " " && e.key !== "Enter" && e.key !== "ArrowRight") return;
    if (e.target.closest("button") && e.key !== "ArrowRight") return; // let buttons handle their own Enter
    e.preventDefault();
    if (ph === "q") reveal(); else if (ph === "rev") next(); else if (ph === "lobby" && players.size) start();
  });
  // Tell phones every few seconds that the host is still here.
  beat = setInterval(() => { send(); if (ph === "lobby") { const c = $("#pcount"); if (c) c.textContent = `${players.size} ${players.size === 1 ? "player" : "players"}`; } }, 2500);
  window.addEventListener("pagehide", save);

  // For the tests only: a read-only peek at the room.
  window.__live = { get ph() { return ph; }, get code() { return code; }, get players() { return players; }, get i() { return i; }, get qs() { return qs; }, get tug() { return tug; }, get log() { return log; } };

  render();
  openRoom();
})();
