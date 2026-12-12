/* Margin Live: a student's phone. Join with the room code and a nickname, then
   answer on the phone while the questions show on the projector. The nickname
   and a random id live in sessionStorage only, so they go when the tab closes. */
(function () {
  "use strict";
  const N = window.LiveNet, D = window.LiveDraw, esc = D.esc;
  const SH = ["▲", "◆", "●", "■"], L = ["A", "B", "C", "D"], TEAMS = ["Bulls", "Bears"];
  const TOPIC = { jobs: "#t-e8", adas: "#t-e9", race: "#fin", cost: "#fin", tug: "#fin" };
  const $ = s => document.querySelector(s);
  const view = $("#view"), connEl = $("#conn");
  const qs = new URLSearchParams(location.search);

  let me = null;                  // { id, n, code }
  let net = null, conn = "", st = null, lastSeen = 0;
  let hiT = null, ansT = null, pending = null, beats = 0; // pending answer to resend until the host has it
  let chosen = null, typed = "", lastKey = "", tries = 0, deadlineAt = 0, barT = null;
  const mine = [];                // my results this game: [q index, ok]

  try { me = JSON.parse(sessionStorage.getItem("margin-live-me") || "null"); } catch (e) {}
  const urlCode = N.cleanCode(qs.get("r") || "");
  if (me && urlCode && me.code !== urlCode) me = null;

  // ---------- join ----------
  function renderJoin(err) {
    view.innerHTML = `<div class="hero">${D.art("hero-dealing-room", "", "")}</div>
      <div class="rise" style="display:grid;gap:16px">
        <div><span class="cap mute">Margin Live</span><h1>Join the class game</h1></div>
        <form id="jf" style="display:grid;gap:16px" autocomplete="off">
          <div><label for="code">Room code</label><input id="code" type="text" inputmode="text" autocapitalize="characters" spellcheck="false" maxlength="8" placeholder="ABC123" value="${esc(urlCode || (me && me.code) || "")}" aria-describedby="codehelp"><p class="note" id="codehelp">It's on the big screen.</p></div>
          <div><label for="nick">Nickname</label><input id="nick" type="text" maxlength="16" autocapitalize="words" placeholder="Pick a name for the screen" value="${esc((me && me.n) || "")}"></div>
          ${err ? `<p class="err" role="alert">${esc(err)}</p>` : ""}
          <button class="btn full" type="submit">Join</button>
        </form>
        <p class="note">Only your nickname and answers go to the class screen, for this game only. Keep it friendly: everyone can see it.</p>
        <div class="links"><a class="btn ghost full" href="../">Back to Margin</a><a class="note" style="text-align:center" href="host.html">Teaching? Open the host screen</a></div>
      </div>`;
    const f = $("#jf"), c = $("#code"), n = $("#nick");
    c.oninput = () => { const v = N.cleanCode(c.value); if (v !== c.value) c.value = v; };
    if (!c.value) c.focus(); else if (!n.value) n.focus();
    f.onsubmit = e => {
      e.preventDefault();
      const code = N.cleanCode(c.value), nick = n.value.replace(/\s+/g, " ").trim().slice(0, 16);
      if (code.length !== 6) return renderJoin("The room code has 6 letters and numbers.");
      if (!nick) return renderJoin("Type a nickname first.");
      const id = me && me.code === code && me.id ? me.id : N.rid(10);
      me = { id, n: nick, code };
      try { sessionStorage.setItem("margin-live-me", JSON.stringify(me)); } catch (e) {}
      connect();
    };
  }

  // ---------- link ----------
  function connect() {
    if (net) net.close();
    st = null; lastSeen = 0; paintConn("connecting");
    net = N.room(me.code, "player", onMsg, s => { paintConn(s); if (s === "up") hello(); });
    renderWait("Finding your room…", "Keep this page open.");
    clearInterval(hiT); hiT = setInterval(hello, 2000);
    setTimeout(() => { if (!lastSeen && me) renderWait("Still looking for that room…", `Check the code on the big screen is ${me.code}.`, true); }, 9000);
  }
  function hello() {
    if (!net || !me) return;
    const joined = st && st.res && st.res[me.id];
    if (!joined) net.send({ t: "hi", id: me.id, n: me.n });
    else if (++beats % 5 === 0) net.send({ t: "hb", id: me.id }); // a light "still here" every 10 seconds
  }
  function paintConn(s) {
    conn = s || conn;
    const t = { up: "Connected", connecting: "Connecting…", down: "No connection" }[conn] || "Reconnecting…";
    connEl.className = "status " + (conn === "up" ? "up" : conn === "down" ? "down" : "");
    connEl.innerHTML = `<i></i>${t}`;
  }
  function onMsg(m) {
    if (!m || m.t !== "st" || !me) return;
    lastSeen = Date.now();
    if ((m.out || []).includes(me.id)) return kickedOut();
    const prev = st; st = m;
    const r = m.res && m.res[me.id];
    if (!r) { hello(); if (!prev || prev.ph !== m.ph) renderWait("Joining…", ""); return; }
    // drop a pending answer once the host has it
    if (pending && pending.q === m.i && ((m.g && m.g.kind === "num") ? (r.tr || 0) >= pending.n : r.an)) { pending = null; clearInterval(ansT); }
    const key = [m.ph, m.g && m.g.id, m.i].join("|");
    if (key !== lastKey) { // a new screen
      if (m.ph === "q" && (!prev || prev.ph !== "q" || prev.i !== m.i)) { chosen = null; typed = ""; tries = 0; pending = null; clearInterval(ansT); }
      if (m.ph === "rev" && r.an !== undefined && !mine.some(x => x[0] === m.i)) mine.push([m.i, r.ok === 1]);
      if (m.ph === "rev" && !r.an && !mine.some(x => x[0] === m.i)) mine.push([m.i, false]);
      if (m.ph === "lobby" || (m.ph === "q" && m.i === 0 && prev && prev.ph !== "q")) mine.length = 0;
      lastKey = key; render(true);
    } else render(false);
    if (m.ph === "q") { deadlineAt = Date.now() + (m.left || 0); runBar(); }
  }
  function kickedOut() {
    clearInterval(hiT); clearInterval(ansT); if (net) net.close(); net = null;
    try { sessionStorage.removeItem("margin-live-me"); } catch (e) {}
    const code = me.code; me = null;
    view.innerHTML = `<div class="wait rise"><p class="big">You were removed from the room</p><p class="note">The host removed this nickname. You can join again with a different one.</p><a class="btn full" href="?r=${esc(code)}${N.testBroker ? "&broker=" + encodeURIComponent(N.testBroker) : ""}">Join again</a></div>`;
  }

  // ---------- screens ----------
  function render(fresh) {
    const m = st, r = m.res[me.id];
    if (m.ph === "pick" || m.ph === "lobby") return renderLobby(m, r);
    if (m.ph === "q") return fresh ? renderQ(m, r) : updateQ(m, r);
    if (m.ph === "rev") return fresh ? renderRev(m, r) : null;
    if (m.ph === "end") return fresh ? renderEnd(m, r) : null;
  }
  function teamBadge(r) { return st.g && st.g.kind === "tug" ? `<span class="team t${r.tm}">${r.tm ? "Bears ▶" : "◀ Bulls"}</span>` : ""; }
  function renderWait(big, small, retry) {
    view.innerHTML = `<div class="wait rise"><div class="spin"></div><p class="big">${esc(big)}</p>${small ? `<p class="note">${esc(small)}</p>` : ""}${retry ? `<button class="btn ghost full" id="chg">Change the code or name</button>` : ""}</div>`;
    if (retry) $("#chg").onclick = () => { clearInterval(hiT); if (net) net.close(); net = null; renderJoin(); };
  }
  function renderLobby(m, r) {
    const g = m.g;
    view.innerHTML = `${g ? `<div class="hero">${D.art(g.cover, "", "")}</div>` : ""}<div class="wait rise" style="padding-top:${g ? 0 : 30}px">
      <span class="cap mute">You're in</span><p class="big">${esc(me.n)}</p>${teamBadge(r)}
      <p>${g ? `Next game: <b>${esc(g.title)}</b>` : "The host is choosing a game."}</p>
      <p class="note">Watch the big screen. The game starts when the host presses Start.</p>
      <p class="note">${m.np} ${m.np === 1 ? "player" : "players"} in the room</p></div>`;
  }
  function header(m) {
    return `<div class="qhead"><span class="cap mute">Question ${m.i + 1} of ${m.of}</span>${teamBadge(m.res[me.id])}<span class="cap" id="secs"></span></div><div class="bar"><b id="bar"></b></div>`;
  }
  function renderQ(m, r) {
    const q = m.q, num = m.g.kind === "num";
    let body;
    if (num) {
      const pre = q.unit === "$" ? "$" : "", post = q.unit === "%" ? "%" : "";
      body = `<form id="nf" style="display:grid;gap:12px" autocomplete="off"><div class="numrow">${pre ? `<span>${pre}</span>` : ""}<input id="num" inputmode="decimal" enterkeyhint="send" aria-label="Your answer" placeholder="0">${post ? `<span>${post}</span>` : ""}</div>
        <button class="btn full" type="submit" id="nsub">Send answer</button><div style="display:flex;justify-content:space-between;align-items:center"><span class="note">${q.dp ? `Round to ${q.dp} decimal place${q.dp > 1 ? "s" : ""}.` : "Round to whole numbers."}</span><span class="tries" id="tries" aria-label="Tries">${triesHtml(r)}</span></div><p id="nmsg" class="note" role="status"></p></form>`;
    } else if (q.og) {
      body = `<div class="opts gr">${q.og.map((g, k) => `<button class="opt o${k}" data-a="${k}" aria-label="${L[k]}: ${esc(q.o[k])}"><span class="lab"><span class="shape">${SH[k]}</span>${L[k]}</span>${D.adas(g, { small: 1, label: q.o[k] })}</button>`).join("")}</div>`;
    } else {
      body = `<div class="opts">${q.o.map((o, k) => `<button class="opt o${k}" data-a="${k}"><span class="shape">${SH[k]}</span><span>${esc(o)}</span></button>`).join("")}</div>`;
    }
    view.innerHTML = `<div class="rise" style="display:grid;gap:14px">${header(m)}
      <p class="qtext">${esc(q.q)}</p>
      ${q.g ? `<div class="graph">${D.adas(q.g, { label: "The graph for this question" })}</div>` : ""}
      ${body}<p class="note" id="lock" role="status"></p></div>`;
    if (num) {
      const inp = $("#num");
      inp.value = typed; inp.oninput = () => { typed = inp.value; };
      setTimeout(() => inp.focus(), 50);
      $("#nf").onsubmit = e => { e.preventDefault(); sendNum(); };
    } else view.querySelectorAll("[data-a]").forEach(b => b.onclick = () => choose(Number(b.dataset.a)));
    updateQ(m, r);
  }
  function triesHtml(r) { const used = (r && r.tr) || tries; return [0, 1, 2].map(k => `<i class="${k < used ? "used" : ""}"></i>`).join(""); }
  function updateQ(m, r) {
    if (m.g.kind === "num") {
      const t = $("#tries"); if (t) t.innerHTML = triesHtml(r);
      const used = Math.max(r.tr || 0, tries), msg = $("#nmsg"), inp = $("#num"), sub = $("#nsub");
      if (!msg) return;
      if (r.ok === 1) { msg.innerHTML = `<b style="color:var(--good)">Right! You were number ${r.pl}.</b> Watch the big screen.`; inp.disabled = sub.disabled = true; }
      else if (used >= 3 && (r.tr || 0) >= 3) { msg.innerHTML = `<b style="color:var(--bad)">Out of tries.</b> The answer shows when the round ends.`; inp.disabled = sub.disabled = true; }
      else if (pending) { msg.textContent = "Sending…"; sub.disabled = true; }
      else if ((r.tr || 0) > 0) { msg.innerHTML = `<b style="color:var(--bad)">Not quite.</b> ${3 - r.tr} ${3 - r.tr === 1 ? "try" : "tries"} left.`; sub.disabled = false; }
      return;
    }
    const answered = chosen !== null || r.an;
    view.querySelectorAll("[data-a]").forEach(b => { b.disabled = !!answered; b.setAttribute("aria-pressed", String(Number(b.dataset.a) === chosen)); });
    const lk = $("#lock"); if (lk) lk.textContent = answered ? (pending ? "Sending your answer…" : "Answer locked in. Watch the big screen.") : "";
  }
  function choose(k) {
    if (chosen !== null || !st || st.ph !== "q") return;
    chosen = k; pending = { q: st.i, a: k, n: 1 };
    push(); updateQ(st, st.res[me.id]);
  }
  function sendNum() {
    const inp = $("#num"); if (!inp || pending) return;
    const v = inp.value.trim(), r = st.res[me.id];
    if (r.ok === 1 || (r.tr || 0) >= 3) return;
    if (!/^-?[$]?\s*[\d,]*\.?\d+\s*%?$/.test(v)) { $("#nmsg").innerHTML = `<b>Type a number</b>, like 1250 or 12.5.`; return; }
    tries = (r.tr || 0) + 1;
    pending = { q: st.i, a: v, n: tries };
    push(); updateQ(st, r);
  }
  function push() {
    const go = () => { if (pending && net && st && st.ph === "q" && st.i === pending.q) net.send({ t: "ans", id: me.id, q: pending.q, a: pending.a, n: pending.n }); else { clearInterval(ansT); } };
    go(); clearInterval(ansT); ansT = setInterval(go, 900);
  }
  function runBar() {
    clearInterval(barT);
    const total = (st.secs || 30) * 1000;
    const paint = () => {
      const left = Math.max(0, deadlineAt - Date.now()), b = $("#bar"), s = $("#secs");
      if (b) b.style.width = (left / total * 100).toFixed(1) + "%";
      if (s) s.textContent = Math.ceil(left / 1000) + " s";
      if (!left || !st || st.ph !== "q") clearInterval(barT);
    };
    paint(); barT = setInterval(paint, 250);
  }
  function renderRev(m, r) {
    const q = m.q, ok = r.ok === 1, an = !!r.an;
    const yours = an && m.g.kind !== "num" && q.o ? q.o[r.a] : null;
    view.innerHTML = `<div class="rise" style="display:grid;gap:14px">
      <div class="qhead"><span class="cap mute">Question ${m.i + 1} of ${m.of}</span>${teamBadge(r)}</div>
      <div class="result ${ok ? "ok" : "no"}"><p class="big">${ok ? "Right!" : an ? "Not this time" : "No answer"}</p>${ok ? `<p class="cap">+${(r.pts || 0).toLocaleString("en-AU")} points</p>` : yours ? `<p>You said: ${esc(yours)}</p>` : ""}</div>
      <div class="frame x"><span class="cap">Answer</span><p style="font-size:19px;margin:4px 0 8px"><b>${esc(q.ans)}</b></p><p>${esc(q.x)}</p></div>
      ${m.tug && m.tug.last ? `<p class="note" style="text-align:center">Bulls ${m.tug.last[0]}% right · Bears ${m.tug.last[1]}% right</p>` : ""}
      <div class="frame stat"><div><b>${(r.sc || 0).toLocaleString("en-AU")}</b><small>points</small></div><div><b>${ordinal(r.rk)}</b><small>of ${m.np}</small></div></div>
      <p class="note" style="text-align:center">Next question soon. Watch the big screen.</p></div>`;
  }
  function renderEnd(m, r) {
    const right = mine.filter(x => x[1]).length;
    let tugLine = "";
    if (m.tug) { const w = m.tug.pos > 4 ? 0 : m.tug.pos < -4 ? 1 : -1; tugLine = `<p class="big" style="text-align:center">${w < 0 ? "The tug of war is a draw" : w === r.tm ? `Your team, the ${TEAMS[w]}, won!` : `The ${TEAMS[w]} won this time`}</p>`; }
    const top = (m.top || []).map((t, k) => `<li style="display:flex;justify-content:space-between"><span>${k + 1}. ${esc(t[0])}</span><b>${Number(t[1]).toLocaleString("en-AU")}</b></li>`).join("");
    view.innerHTML = `${m.g ? `<div class="hero">${D.art("podium-markets-soar", "", "")}</div>` : ""}<div class="rise" style="display:grid;gap:14px">
      <div style="text-align:center"><span class="cap mute">Final results</span><p class="big">${r.rk === 1 ? "You won!" : `You came ${ordinal(r.rk)}`}</p></div>
      ${tugLine}
      <div class="frame stat"><div><b>${(r.sc || 0).toLocaleString("en-AU")}</b><small>points</small></div><div><b>${right}/${m.of || mine.length}</b><small>right</small></div><div><b>${ordinal(r.rk)}</b><small>of ${m.np}</small></div></div>
      <div class="frame x"><span class="cap">Top five</span><ol style="list-style:none;padding:0;margin:8px 0 0;display:grid;gap:6px">${top}</ol></div>
      <div class="links"><a class="btn full" href="../${TOPIC[m.g.id] || ""}">Revise this topic in Margin</a><p class="note" style="text-align:center">Stay on this page if there's another game.</p></div></div>`;
  }
  function ordinal(n) { n = Number(n) || 0; const s = ["th", "st", "nd", "rd"], v = n % 100; return n + (s[(v - 20) % 10] || s[v] || s[0]); }

  // If the host goes quiet, say so rather than sitting still.
  setInterval(() => {
    if (!me || !lastSeen || !st) return;
    if (Date.now() - lastSeen > 12000 && !$("#lost")) {
      const d = document.createElement("p"); d.id = "lost"; d.className = "err"; d.style.textAlign = "center"; d.setAttribute("role", "status");
      d.textContent = "Lost touch with the big screen. Trying again…"; view.prepend(d);
    } else if (Date.now() - lastSeen <= 12000) { const l = $("#lost"); if (l) l.remove(); }
  }, 2000);
  window.addEventListener("pagehide", () => { if (net && me && st && st.ph !== "end") { /* stay in the room; phones lock often */ } });

  // For the tests only.
  window.__live = { get st() { return st; }, get me() { return me; } };

  if (me && me.code && me.n && (!urlCode || urlCode === me.code)) connect(); else renderJoin();
})();
