// Smoke test for Margin. Run: npm install && npx playwright install chromium && npm test
// Checks: every question generator returns valid questions, every screen renders,
// nothing scrolls sideways at phone width (390px), the page logs no script errors,
// and the restaurant sim (Mise, now its own site) is only linked, not loaded.
const path = require('path');
const { chromium } = require('playwright');

(async () => {
  const url = 'file://' + path.resolve(__dirname, '..', 'index.html');
  const MISE = 'https://woeman.github.io/mise/';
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

  // 3. Every route renders without sideways scroll.
  const ids = await page.evaluate(() => Object.keys(T));
  const news = await page.evaluate(() => NEWS.map(n => n.id));
  const reads = await page.evaluate(() => READS.map(r => r.id));
  const tabs = ['notes', 'graph', 'tut', 'practice', 'try', 'history', 'recall'];
  const routes = ['home', 'biz', 'econ', 'fin', 'news', 'timeline', 'join', 'crash', 'crash-efin', 'mock', 'me', 'cards', 'cards-micro', 'cards-fin', 'cards-acct', 'cards-ethics', 'cards-micro2', 'cards-macro2', 'cards-fin2', 'cards-acct2', 'cards-ethics2', 'cards-je', 'cards-cases',
    ...ids.flatMap(id => tabs.map(t => `t-${id}-${t}`)), ...news.map(n => `n-${n}`), ...reads.map(r => `r-${r}`)];
  const overflow = [];
  for (const r of routes) {
    await page.evaluate(h => { location.hash = h; }, r);
    await page.waitForTimeout(60);
    const w = await page.evaluate(() => document.documentElement.scrollWidth);
    if (w > 390) overflow.push(`${r} (${w}px)`);
  }

  // 4. Margin no longer holds the sim. Home and the Play tab link to Mise, and old #play and #sam links move there.
  const moved = [];
  if (!(await page.evaluate(() => typeof SAM === 'undefined' && typeof SAMUI === 'undefined'))) moved.push('the sim scripts still load on Margin');
  await page.evaluate(() => { location.hash = 'home'; });
  await page.waitForTimeout(60);
  if (!(await page.$(`a.misecard[href="${MISE}#sam"]`))) moved.push('no Mise card on home');
  if (!(await page.$(`.tabbar a[href="${MISE}#play"]`))) moved.push('the Play tab does not open Mise');
  // Stand in for the Mise site so the redirect can be checked offline.
  await page.route(/^https:\/\/woeman\.github\.io\/mise\//, r => r.fulfill({ contentType: 'text/html', body: '<p>Mise</p>' }));
  await page.evaluate(() => { location.hash = 'sam-books-week'; });
  await page.waitForURL(MISE + '#sam-books-week', { timeout: 5000 }).catch(() => moved.push('#sam-books-week did not move to Mise'));

  // 5. The idle business: start it, run 400 days and check the books balance every day.
  await page.evaluate(() => { location.hash = 'home'; });
  await page.waitForTimeout(60);
  const biz = await page.evaluate(() => Biz._test(400));
  await page.evaluate(() => { location.hash = 'biz'; });
  await page.waitForTimeout(200);
  if ((await page.evaluate(() => document.documentElement.scrollWidth)) > 390) biz.push('#biz scrolls sideways after 400 days');
  if (!(await page.$('#bzsw .bzstats, #bzhero .bzstats'))) biz.push('no running business on #biz');
  await page.evaluate(() => localStorage.removeItem('margin-biz-v1'));

  await browser.close();
  const report = [
    ['Generators', genProblems],
    ['Sim linked, not loaded', moved],
    ['Idle business books balance', biz],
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
