// OzBot Mini (ozbot/): plays a whole game at phone width and checks for script errors, sideways scroll,
// a report card at the end, and study XP that stays inside Margin's cap for games. SHOTS=dir saves screenshots.
const path = require('path');
const { chromium } = require('playwright');
(async () => {
  const url = 'file://' + path.resolve(__dirname, '..', 'ozbot', 'index.html');
  const shots = process.env.SHOTS;
  const browser = await chromium.launch(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : {});
  const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
  const errors = [];
  page.on('pageerror', e => errors.push('page error: ' + e.message));
  page.on('requestfailed', r => { if (!/fonts\.(googleapis|gstatic)\.com/.test(r.url())) errors.push('failed request: ' + r.url()); });
  await page.goto(url);
  // give the student some study XP first, so the game's share has room under the 10% cap
  await page.evaluate(() => { localStorage.clear(); for (let i = 0; i < 30; i++) StudyXP.margin.answer(true); });
  await page.reload();
  const wide = async where => { const w = await page.evaluate(() => document.documentElement.scrollWidth); if (w > 391) errors.push(`${where}: sideways scroll (${w}px)`); };
  await wide('title'); if (shots) await page.screenshot({ path: `${shots}/ozbot-1-title.png` });
  await page.click('[data-go="new"]');
  for (let q = 0; q < 8; q++) {
    await wide('quarter ' + (q + 1));
    await page.click(`[data-rate="${q < 3 ? 0.25 : 0}"]`);
    await page.click(`[data-budget="${q === 4 ? 2 : 1}"]`);
    if (shots && (q === 0 || q === 3)) await page.screenshot({ path: `${shots}/ozbot-${q + 2}-quarter.png`, fullPage: true });
    await page.click('[data-go="run"]');
  }
  if (!(await page.$('.grade'))) errors.push('no report card after 8 quarters');
  for (let n = 0; n < 3; n++) { const b = await page.$(`[data-ans^="${n}:"]`); if (b) await b.click(); }
  await wide('report'); if (shots) await page.screenshot({ path: `${shots}/ozbot-9-report.png`, fullPage: true });
  const xp = await page.evaluate(() => StudyXP.get());
  if (xp.games > Math.floor(xp.study * 0.1)) errors.push(`game XP ${xp.games} is over the cap for ${xp.study} study XP`);
  if (xp.games < 1) errors.push('no study XP from finishing the game');
  // Margin's home links to it
  await page.goto('file://' + path.resolve(__dirname, '..', 'index.html'));
  await page.waitForTimeout(400);
  if (!(await page.$('a.ozcard[href="ozbot/"]'))) errors.push('Margin home has no OzBot Mini card');
  await browser.close();
  if (errors.length) { console.error(errors.join('\n')); process.exit(1); }
  console.log(`OzBot Mini: 8 quarters played, report card shown, ${xp.games} game XP (study ${xp.study}). OK`);
})();
