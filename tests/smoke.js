// Smoke test for Margin. Run: npm install && npx playwright install chromium && npm test
// Checks: every question generator returns valid questions, every screen renders,
// nothing scrolls sideways at phone width (390px), and the page logs no script errors.
const path = require('path');
const { chromium } = require('playwright');

(async () => {
  const url = 'file://' + path.resolve(__dirname, '..', 'index.html');
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
  const errors = [];
  page.on('pageerror', e => errors.push('page error: ' + e.message));
  // Web fonts may be blocked offline or in CI; any other failed request counts.
  page.on('requestfailed', r => { if (!/fonts\.(googleapis|gstatic)\.com/.test(r.url())) errors.push('failed request: ' + r.url()); });
  page.on('console', m => { if (m.type() === 'error' && !/^Failed to load resource/.test(m.text())) errors.push('console: ' + m.text()); });
  await page.goto(url);
  await page.waitForTimeout(500);

  // 1. Generators: 300 runs each, no NaN/undefined, answer index valid.
  const genProblems = await page.evaluate(() => {
    const out = [];
    for (const k of Object.keys(G)) {
      for (let i = 0; i < 300; i++) {
        let q;
        try { q = G[k](); } catch (e) { out.push(`${k} threw: ${e.message}`); break; }
        const text = q.q + q.o.join('|') + q.x;
        if (q.a < 0 || q.o.length < 2 || /NaN|undefined|Infinity/.test(text)) { out.push(`${k} bad: ${JSON.stringify(q).slice(0, 200)}`); break; }
      }
    }
    // every generator named by a topic must exist
    for (const t of Object.values(T)) for (const g of t.gen) if (!G[g]) out.push(`topic ${t.id} names missing generator ${g}`);
    return out;
  });

  // 2. Sam's restaurants: five weeks of trading from a fresh start, then the books must balance,
  //    figures must be numbers, and the Excel and Xero files must build.
  const simProblems = await page.evaluate(() => {
    const out = [], now = Date.now(), st = SAM.fresh(now - 35 * SAM.DAY);
    SAM.advance(st, now);
    const tb = SAM.tb(st);
    if (Math.abs(tb.dr - tb.cr) > 0.01) out.push(`trial balance out by ${tb.dr - tb.cr}`);
    if (!st.weeks.length) out.push('no weekly summary after five weeks');
    if (/NaN|undefined|Infinity/.test(JSON.stringify(st))) out.push('a NaN or undefined crept into the sim state');
    for (const d of st.days) if (d.dow === 1 && (d.fine.open || d.pizza.open)) out.push(`traded on a Monday (${d.ymd})`);
    const x = SAM.xlsx(st);
    if (x[0] !== 0x50 || x[1] !== 0x4b) out.push('xlsx is not a zip');
    const csv = SAM.xeroCsv(st).split('\r\n');
    if (csv[0] !== SAM.XERO_HEAD.join(',')) out.push('xero header changed');
    const byNarr = {}; for (const line of csv.slice(1)) { const m = line.match(/,(-?\d+\.\d\d),/); if (!m) out.push('xero line without amount: ' + line); }
    for (let i = 0; i < 200; i++) { const d = SAM.daily(now + i * SAM.DAY); if (!(d.best.profit > 0)) { out.push(`daily special ${d.ymd} has no profitable answer`); break } }
    return out;
  });

  // 3. Every route renders without sideways scroll.
  const ids = await page.evaluate(() => Object.keys(T));
  const news = await page.evaluate(() => NEWS.map(n => n.id));
  const tabs = ['notes', 'graph', 'tut', 'practice', 'try', 'history', 'recall'];
  const lessons = await page.evaluate(() => SAMM.LESSONS.length);
  const sims = ['play', 'sam', 'sam-fine', 'sam-pizza', 'sam-books', 'sam-books-week', 'sam-books-nights', 'sam-books-tb', 'sam-books-xl', 'sam-books-xero',
    'sam-learn', ...Array.from({ length: lessons }, (_, i) => `sam-learn-${i + 1}`), 'sam-daily', 'sam-room'];
  const routes = ['home', 'econ', 'fin', 'news', 'timeline', 'join', 'crash',
    ...ids.flatMap(id => tabs.map(t => `t-${id}-${t}`)), ...news.map(n => `n-${n}`), ...sims];
  const overflow = [];
  for (const r of routes) {
    await page.evaluate(h => { location.hash = h; }, r);
    await page.waitForTimeout(60);
    const w = await page.evaluate(() => document.documentElement.scrollWidth);
    if (w > 390) overflow.push(`${r} (${w}px)`);
  }

  await browser.close();
  const report = [
    ['Generators', genProblems],
    ['Sam\'s restaurants engine', simProblems],
    ['Sideways overflow', overflow],
    ['Script errors', errors],
  ];
  let failed = false;
  for (const [name, list] of report) {
    console.log(`${list.length ? '✗' : '✓'} ${name}${list.length ? ':\n  ' + list.join('\n  ') : ''}`);
    if (list.length) failed = true;
  }
  console.log(`Checked ${routes.length} screens.`);
  process.exit(failed ? 1 : 0);
})();
