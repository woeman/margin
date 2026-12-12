// Margin Live test: a host screen and three phones play every class game.
// Run: npm install && npx playwright install chromium && node tests/live.js
// It runs its own tiny MQTT broker on localhost (the same kind of relay the
// live pages use in class), serves the site over http, and then plays all five
// games start to finish with three simulated students: one always right, one
// wrong then right, one always wrong. It checks scores, ranks, reveals, the
// tug of war, removing a player, and that nothing scrolls sideways on a phone.
const path = require('path');
const fs = require('fs');
const http = require('http');
const { WebSocketServer } = require('ws');
const { chromium } = require('playwright');

const ROOT = path.resolve(__dirname, '..');
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.webp': 'image/webp', '.svg': 'image/svg+xml', '.png': 'image/png', '.json': 'application/json', '.webmanifest': 'application/manifest+json' };

function serve() {
  const srv = http.createServer((req, res) => {
    const p = path.join(ROOT, decodeURIComponent(new URL(req.url, 'http://x').pathname));
    if (!p.startsWith(ROOT)) { res.writeHead(403); return res.end(); }
    let f = p;
    try { if (fs.statSync(f).isDirectory()) f = path.join(f, 'index.html'); } catch (e) { res.writeHead(404); return res.end(); }
    fs.readFile(f, (err, data) => { if (err) { res.writeHead(404); return res.end(); } res.writeHead(200, { 'content-type': TYPES[path.extname(f)] || 'application/octet-stream' }); res.end(data); });
  });
  return new Promise(r => srv.listen(0, '127.0.0.1', () => r(srv)));
}

// A minimal MQTT 3.1.1 broker over WebSocket: CONNECT, SUBSCRIBE, PUBLISH (QoS 0), PING.
function broker() {
  const wss = new WebSocketServer({ port: 0, host: '127.0.0.1', handleProtocols: p => (p.has('mqtt') ? 'mqtt' : false) });
  const subs = new Map(); // ws -> Set(topic)
  wss.on('connection', ws => {
    subs.set(ws, new Set());
    let buf = Buffer.alloc(0);
    ws.on('message', d => {
      buf = Buffer.concat([buf, Buffer.from(d)]);
      for (;;) {
        if (buf.length < 2) return;
        let len = 0, mul = 1, k = 1, b;
        do { if (k >= buf.length) return; b = buf[k++]; len += (b & 127) * mul; mul *= 128; } while (b & 128);
        if (buf.length < k + len) return;
        const type = buf[0] >> 4, body = buf.subarray(k, k + len), whole = buf.subarray(0, k + len);
        buf = buf.subarray(k + len);
        if (type === 1) ws.send(Buffer.from([0x20, 2, 0, 0]));
        else if (type === 8) {
          let o = 2; const pid = body.subarray(0, 2);
          while (o < body.length) { const tl = body.readUInt16BE(o); subs.get(ws).add(body.subarray(o + 2, o + 2 + tl).toString()); o += 2 + tl + 1; }
          ws.send(Buffer.concat([Buffer.from([0x90, 3]), pid, Buffer.from([0])]));
        } else if (type === 3) {
          const tl = body.readUInt16BE(0), topic = body.subarray(2, 2 + tl).toString();
          for (const [c, s] of subs) if (s.has(topic) && c.readyState === 1) c.send(Buffer.from(whole));
        } else if (type === 12) ws.send(Buffer.from([0xd0, 0]));
        else if (type === 14) ws.close();
      }
    });
    ws.on('close', () => subs.delete(ws));
  });
  return new Promise(r => wss.on('listening', () => r(wss)));
}

(async () => {
  const srv = await serve(), wss = await broker();
  const base = `http://127.0.0.1:${srv.address().port}/live/`;
  const brokerUrl = `ws://localhost:${wss.address().port}`;
  const exe = process.env.CHROMIUM_PATH;
  const browser = await chromium.launch(exe ? { executablePath: exe, args: ['--no-sandbox', '--disable-gpu', '--no-zygote'] } : {});
  const errors = [], fails = [];
  const watch = (page, who) => {
    page.on('pageerror', e => errors.push(`${who} page error: ${e.message}`));
    page.on('console', m => { if (m.type() === 'error' && !/^Failed to load resource/.test(m.text())) errors.push(`${who} console: ${m.text()}`); });
    page.on('requestfailed', r => { if (!/fonts\.(googleapis|gstatic)\.com/.test(r.url())) errors.push(`${who} failed request: ${r.url()}`); });
  };
  const check = (ok, msg) => { if (!ok) fails.push(msg); };
  const noSideways = async (page, who) => {
    const w = await page.evaluate(() => [document.documentElement.scrollWidth, document.documentElement.clientWidth]);
    check(w[0] <= w[1] + 1, `${who}: scrolls sideways (${w[0]} > ${w[1]})`);
  };

  const host = await (await browser.newContext({ viewport: { width: 1366, height: 800 } })).newPage();
  watch(host, 'host');
  await host.goto(`${base}host.html?broker=${encodeURIComponent(brokerUrl)}`);
  await host.waitForFunction(() => window.__live && window.__live.code, null, { timeout: 10000 });
  const code = await host.evaluate(() => window.__live.code);
  check(/^[A-Z2-9]{6}$/.test(code), 'room code looks wrong: ' + code);
  check(await host.locator('.gcard').count() === 5, 'host should show five game cards');
  await noSideways(host, 'host picker');

  const names = ['Ana', 'Ben', 'Cal'];
  const phones = [];
  for (const n of names) {
    const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
    const p = await ctx.newPage(); watch(p, n); phones.push(p);
  }

  const games = ['jobs', 'adas', 'race', 'cost', 'tug'];
  for (let gi = 0; gi < games.length; gi++) {
    const id = games[gi];
    await host.click(`[data-pick="${id}"]`);
    await host.waitForSelector('svg.qr');
    if (gi === 0) {
      const joinHref = await host.evaluate(() => document.querySelector('.url').textContent);
      check(joinHref.includes('/live/'), 'lobby should show the join link');
      for (let k = 0; k < phones.length; k++) {
        const p = phones[k];
        await p.goto(`${base}?r=${code}&broker=${encodeURIComponent(brokerUrl)}`);
        await p.waitForSelector('#nick');
        check(await p.inputValue('#code') === code, 'QR link should fill in the room code');
        await noSideways(p, `${names[k]} join`);
        await p.fill('#nick', names[k]);
        await p.click('#jf button[type=submit]');
      }
      await host.waitForFunction(() => window.__live.players.size === 3, null, { timeout: 15000 });
      for (const p of phones) await p.waitForFunction(() => document.body.textContent.includes("You're in"), null, { timeout: 10000 });
      check(await host.locator('#plist .chip').count() === 3, 'lobby should list three names');
    } else {
      for (const p of phones) await p.waitForFunction(g => window.__live.st && window.__live.st.ph === 'lobby' && window.__live.st.g && window.__live.st.g.id === g, id, { timeout: 10000 });
    }
    await host.selectOption('[data-set="n"]', '5');
    await host.click('#go');
    const gkind = await host.evaluate(g => window.LiveGames.GAMES.find(x => x.id === g).kind, id);
    for (let qi = 0; qi < 5; qi++) {
      await host.waitForFunction(i => window.__live.ph === 'q' && window.__live.i === i, qi, { timeout: 10000 });
      const q = await host.evaluate(() => { const q = window.__live.qs[window.__live.i]; return { a: q.a, ans: q.ans, n: q.o ? q.o.length : 0 }; });
      for (const p of phones) await p.waitForFunction(i => window.__live.st && window.__live.st.ph === 'q' && window.__live.st.i === i, qi, { timeout: 10000 });
      if (qi === 0) { await noSideways(phones[0], `phone question (${id})`); await noSideways(host, `host question (${id})`); }
      if (gkind === 'num') {
        const tryNum = async (p, v, expect) => { await p.fill('#num', String(v)); await p.click('#nsub'); await p.waitForFunction(t => document.querySelector('#nmsg') && document.querySelector('#nmsg').textContent.includes(t), expect, { timeout: 8000 }); };
        await tryNum(phones[0], q.ans, 'Right');
        await tryNum(phones[1], q.ans + 1000, 'Not quite');
        await tryNum(phones[1], q.ans, 'Right');
        await tryNum(phones[2], q.ans + 1000, 'Not quite');
        await tryNum(phones[2], q.ans + 2000, 'Not quite');
        // Cal's last try ends the round (everyone is done), so the phone may go straight to the answer.
        await phones[2].fill('#num', String(q.ans + 3000)); await phones[2].click('#nsub');
      } else {
        await phones[0].click(`.opt[data-a="${q.a}"]`);
        await phones[1].click(`.opt[data-a="${qi % 2 ? q.a : (q.a + 1) % q.n}"]`);
        await phones[2].click(`.opt[data-a="${(q.a + 1) % q.n}"]`);
      }
      await host.waitForFunction(() => window.__live.ph === 'rev', null, { timeout: 10000 });
      await phones[0].waitForFunction(() => document.querySelector('.result'), null, { timeout: 8000 });
      check(await phones[0].locator('.result.ok').count() === 1, `${id} q${qi + 1}: Ana should see Right`);
      await phones[2].waitForFunction(() => document.querySelector('.result'), null, { timeout: 8000 });
      check(await phones[2].locator('.result.no').count() === 1, `${id} q${qi + 1}: Cal should see Not this time`);
      if (qi === 0) { await noSideways(phones[0], `phone reveal (${id})`); await noSideways(host, `host reveal (${id})`); }
      await host.click('#nx');
    }
    await host.waitForFunction(() => window.__live.ph === 'end', null, { timeout: 10000 });
    check(await host.locator('.pod').count() === 3, `${id}: podium should show three places`);
    const top = await host.evaluate(() => [...window.__live.players.values()].sort((a, b) => b.sc - a.sc).map(p => p.n));
    check(top[0] === 'Ana' && top[2] === 'Cal', `${id}: ranks should be Ana, Ben, Cal (got ${top})`);
    const log = await host.evaluate(() => window.__live.log.map(l => l.right));
    check(log.every(r => r >= 1 && r <= 2), `${id}: class results counted wrong (${log})`);
    if (gkind === 'tug') {
      const pos = await host.evaluate(() => window.__live.tug.pos);
      check(pos !== 0, 'tug: the rope should have moved');
      check(await host.locator('.tug').count() === 1, 'tug: rope shown at the end');
    }
    await phones[0].waitForFunction(() => document.body.textContent.includes('You won'), null, { timeout: 8000 });
    await phones[2].waitForFunction(() => document.body.textContent.includes('Final results'), null, { timeout: 8000 });
    await noSideways(phones[0], `phone end (${id})`); await noSideways(host, `host end (${id})`);
    console.log(`played ${id}: ${top.join(' > ')}`);
    if (gi < games.length - 1) await host.click('#other');
  }

  // Removing a player.
  await host.click('#again');
  await host.waitForSelector('#plist .chip');
  host.once('dialog', d => d.accept());
  await host.click('#plist .chip:has-text("Cal")');
  await phones[2].waitForFunction(() => document.body.textContent.includes('removed'), null, { timeout: 8000 });
  check(await host.evaluate(() => window.__live.players.size) === 2, 'removing Cal should leave two players');

  await browser.close(); srv.close(); wss.close();
  const all = errors.concat(fails);
  if (all.length) { console.error('FAILED\n' + all.join('\n')); process.exit(1); }
  console.log('Live test passed: 5 games, 3 players, host and phones.');
})().catch(e => { console.error(e); process.exit(1); });
