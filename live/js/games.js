/* Margin Live: the five class games and their questions.
   Each game makes a fresh set of questions every time it runs.

   Question shapes
   mcq  { k, q, o:[options], a, x, g?:graph, og?:[graphs for options], p?:picture }
   num  { k, q, ans, unit:"$"|"%"|"", dp, tol, x, p? }   first right answer wins
   tug  same as mcq; the class plays as two teams

   Australian rules and figures in the finance games were checked against ASIC's
   Moneysmart site and ASIC's buy now pay later licensing page on 12 December 2026.
   Fee and rate numbers inside scenarios are made up for practice unless a
   question says they are the legal limit. */
(function () {
  "use strict";
  const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const pick = a => a[Math.floor(Math.random() * a.length)];
  const shuf = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const r2 = x => Math.round(x * 100) / 100;
  const r1 = x => Math.round(x * 10) / 10;
  const nf = (x, d = 0) => x.toLocaleString("en-AU", { minimumFractionDigits: d, maximumFractionDigits: d });
  const $ = (x, d) => "$" + nf(x, d == null ? (Math.round(x) === x ? 0 : 2) : d);
  const pc = (x, d = 1) => nf(x, d) + "%";
  const sg = x => (x > 0 ? "+" : "") + pc(x);

  // Multiple choice from a right answer and wrong answers (duplicates dropped).
  function mc(k, q, right, wrong, x, extra) {
    const seen = new Set([right]), w = [];
    for (const o of wrong) if (!seen.has(o) && w.length < 3) { seen.add(o); w.push(o); }
    const o = shuf([right, ...w]);
    return Object.assign({ k, q, o, a: o.indexOf(right), x }, extra || {});
  }
  // A fixed question: [cat, question, [right, wrong...], explanation, picture]
  const fixed = ([k, q, opts, x, p]) => () => mc(k, q, opts[0], opts.slice(1), x, p ? { p } : null);
  const tf = ([k, q, isTrue, x, p]) => () => ({ k, q, o: ["True", "False"], a: isTrue ? 0 : 1, x, p, tf: 1 });

  // Draw n questions from a list of makers, no maker twice until all are used.
  function draw(makers, n) {
    let bag = [], out = [];
    while (out.length < n) {
      if (!bag.length) bag = shuf(makers);
      const q = bag.pop()();
      if (q && !out.some(o => o.q === q.q)) out.push(q);
    }
    return out;
  }

  /* ======================= ECONOMICS: JOBS AND PRICES ======================= */
  const JOBS = [
    () => { // unemployment rate
      const lf = R(8, 30) * 1000, u = Math.round(lf * R(30, 80) / 1000 / 10) * 10, e = lf - u, nilf = R(4, 9) * 1000, pop = lf + nilf;
      const ok = r1(u / lf * 100);
      return mc("Unemployment rate", `A town has ${nf(e)} people employed, ${nf(u)} unemployed and ${nf(nilf)} not in the labour force (all aged 15+). What is the unemployment rate?`,
        pc(ok), [pc(r1(u / pop * 100)), pc(r1(u / e * 100)), pc(r1(nilf / pop * 100)), pc(r1(ok + 1.2))],
        `Labour force = ${nf(e)} + ${nf(u)} = ${nf(lf)}. Unemployment rate = ${nf(u)} ÷ ${nf(lf)} × 100 = ${pc(ok)}. Divide by the labour force, not the whole population.`, { p: "jobs-cafe-till" });
    },
    () => { // participation rate
      const e = R(10, 24) * 1000, u = R(4, 12) * 100, nilf = R(5, 10) * 1000, lf = e + u, pop = lf + nilf, ok = r1(lf / pop * 100);
      return mc("Participation rate", `${nf(e)} employed, ${nf(u)} unemployed, ${nf(nilf)} not in the labour force (aged 15+). What is the participation rate?`,
        pc(ok), [pc(r1(e / pop * 100)), pc(r1(lf / (pop + u) * 100)), pc(r1(nilf / pop * 100)), pc(r1(100 - u / lf * 100))],
        `Labour force = ${nf(lf)}. Population 15+ = ${nf(pop)}. Participation rate = ${nf(lf)} ÷ ${nf(pop)} × 100 = ${pc(ok)}.`, { p: "jobs-ute-boxes" });
    },
    () => { // CPI inflation
      const a = R(1100, 1300) / 10, inf = R(15, 65) / 10, b = r1(a * (1 + inf / 100)), ok = r1((b - a) / a * 100);
      return mc("Inflation", `The CPI was ${nf(a, 1)} a year ago and is ${nf(b, 1)} today. What is the inflation rate?`,
        pc(ok), [pc(r1(b - a)), pc(r1((b - a) / b * 100)), pc(r1(ok + 1)), pc(r1(ok - 0.8)), pc(r1(ok * 2))],
        `Inflation = (${nf(b, 1)} − ${nf(a, 1)}) ÷ ${nf(a, 1)} × 100 = ${pc(ok)}. Index points are not percentages: divide by the old CPI.`, { p: "jobs-bread-scales" });
    },
    () => { // real wage growth
      const w = R(20, 55) / 10, i = R(15, 60) / 10, ok = r1(w - i);
      return mc("Real wages", `Wages rose ${pc(w)} this year and inflation was ${pc(i)}. Roughly how much did real wages change?`,
        sg(ok), [sg(r1(w + i)), sg(w), sg(r1(-ok)), sg(r1(ok - 1)), sg(r1(ok + 1))],
        `Real wage growth ≈ wage growth − inflation = ${pc(w)} − ${pc(i)} = ${pc(ok)}. ${ok < 0 ? "Prices rose faster than pay, so workers can buy less." : "Pay rose faster than prices, so workers can buy a bit more."}`, { p: "jobs-bread-scales" });
    },
    () => { // people give up looking
      const e = R(11, 20) * 1000, u = R(5, 9) * 100, gone = R(1, 3) * 100, lf = e + u;
      const before = r1(u / lf * 100), after = r1((u - gone) / (lf - gone) * 100);
      return mc("Discouraged workers", `Unemployment is ${pc(before)}. Then ${gone} unemployed people stop looking for work. Nobody finds a job. What happens to the unemployment rate?`,
        `It falls to ${pc(after)}`, [`It stays at ${pc(before)}`, `It rises to ${pc(r1(u / (lf - gone) * 100))}`, `It falls to ${pc(r1((u - gone) / lf * 100))}`],
        `They leave the labour force, so unemployed = ${nf(u - gone)} and labour force = ${nf(lf - gone)}. Rate = ${pc(after)}. It falls, but nobody found work. Check participation too.`, { p: "jobs-ute-boxes" });
    },
    fixed(["Who counts?", "Mia worked 3 paid hours at a café last week and wants more hours. How does the ABS count her?", ["Employed (and underemployed)", "Unemployed", "Not in the labour force", "Part employed, part unemployed"], "One hour or more of paid work in the survey week counts as employed. Wanting more hours makes her underemployed.", "jobs-cafe-till"]),
    fixed(["Who counts?", "Raj lost his job, has applied for five jobs in the last four weeks, and could start tomorrow. How does the ABS count him?", ["Unemployed", "Employed", "Not in the labour force", "Underemployed"], "No work, looked in the last four weeks, and able to start: that is unemployed.", "jobs-cafe-till"]),
    fixed(["Who counts?", "Ana stopped looking for work months ago because she thinks there are no jobs. How does the ABS count her?", ["Not in the labour force", "Unemployed", "Employed", "Structurally unemployed"], "She is not looking, so she is not in the labour force. People like Ana are called discouraged workers.", "jobs-ute-boxes"]),
    fixed(["Who counts?", "Leo is a full-time student who is not looking for a job. How does the ABS count him?", ["Not in the labour force", "Unemployed", "Employed", "Frictionally unemployed"], "He is not working and not looking, so he is outside the labour force.", "jobs-ute-boxes"]),
    fixed(["Type of unemployment", "A new graduate spends two months applying for jobs before starting one. What type of unemployment is this?", ["Frictional", "Structural", "Cyclical", "Discouraged"], "Frictional: the short search time between jobs, or before a first job.", "jobs-cafe-till"]),
    fixed(["Type of unemployment", "A car factory closes for good and its workers' skills don't match the jobs on offer nearby. What type of unemployment is this?", ["Structural", "Frictional", "Cyclical", "Seasonal"], "Structural: a mismatch between workers' skills or location and the jobs that exist.", "jobs-ute-boxes"]),
    fixed(["Type of unemployment", "A recession hits. Shops sell less and lay off staff across the country. What type of unemployment rises?", ["Cyclical", "Structural", "Frictional", "Natural"], "Cyclical unemployment is the part a downturn causes. It falls again when spending recovers.", "jobs-ute-boxes"]),
    fixed(["Natural rate", "The natural rate of unemployment is made up of which types?", ["Frictional + structural", "Cyclical + structural", "Frictional + cyclical", "All three types"], "Natural rate = frictional + structural. It is the unemployment left when the economy is at full employment.", "jobs-thermostat"]),
    fixed(["RBA target", "What is the RBA's inflation target?", ["2–3%, aiming for the 2.5% midpoint", "0%: stable prices", "Below 5%", "1–2%"], "The RBA aims to keep inflation between 2 and 3%, aiming for the 2.5% midpoint.", "jobs-thermostat"]),
    fixed(["Causes of inflation", "Households and firms suddenly spend much more than the economy can produce. Prices rise. What kind of inflation is this?", ["Demand-pull", "Cost-push", "Imported deflation", "Structural"], "Demand-pull: too much spending chasing the goods and services available.", "jobs-cover-price-tags"]),
    fixed(["Causes of inflation", "World oil prices jump, so transport and production costs rise and firms lift their prices. What kind of inflation is this?", ["Cost-push", "Demand-pull", "Expectations-led", "Disinflation"], "Cost-push: higher input costs push prices up even without more spending.", "jobs-cover-price-tags"]),
    fixed(["Causes of inflation", "Workers expect prices to rise 5% next year, so they ask for 5% pay rises, and firms pass the cost on. What drives this?", ["Inflation expectations", "Cyclical unemployment", "Falling productivity only", "Deflation"], "Expectations can feed themselves. That is one reason the RBA cares about keeping inflation expectations near the target.", "jobs-thermostat"]),
    fixed(["Who loses?", "Inflation turns out much higher than everyone expected. Who is most likely to lose?", ["Savers earning a fixed interest rate", "Borrowers with a fixed-rate loan", "Firms that raise their prices", "The government's debt"], "Fixed payments buy less when prices rise. Savers and lenders on fixed rates lose. Borrowers repay in dollars worth less.", "jobs-bread-scales"]),
    fixed(["Phillips curve", "What does the short-run Phillips curve show?", ["Lower unemployment goes with higher inflation", "Higher unemployment goes with higher inflation", "No link between them at all", "Unemployment causes deflation"], "In the short run there is a trade-off. In the long run the curve is vertical: no lasting trade-off.", "jobs-thermostat"]),
    fixed(["Words", "Prices are still rising, but more slowly than last year. What is this called?", ["Disinflation", "Deflation", "Stagflation", "Hyperinflation"], "Disinflation: inflation falls but stays above zero. Deflation means prices actually fall.", "jobs-cover-price-tags"]),
    fixed(["Words", "High inflation and high unemployment at the same time is called…", ["Stagflation", "Disinflation", "Full employment", "A boom"], "Stagflation, as in the 1970s oil shocks.", "jobs-cover-price-tags"]),
    fixed(["Underemployment", "Which of these people is underemployed?", ["A part-timer who wants more hours", "A full-time student", "Someone looking for their first job", "A retiree"], "Underemployed: working, but wanting and able to work more hours.", "jobs-cafe-till"])
  ];

  /* ======================= ECONOMICS: READ THE AD/AS GRAPH ======================= */
  // A graph spec: { ad, sras, lras } shifts (−1 left, 0 none, +1 right).
  const EVENTS = [
    ["Households feel richer as house prices climb, and spend more", { ad: 1 }],
    ["The RBA cuts the cash rate and borrowing gets cheaper", { ad: 1 }],
    ["The government cuts income tax", { ad: 1 }],
    ["China buys much more Australian iron ore", { ad: 1 }],
    ["The government spends billions on new roads and rail", { ad: 1 }],
    ["The RBA raises the cash rate several times", { ad: -1 }],
    ["Business confidence falls and firms put off investment", { ad: -1 }],
    ["The government cuts its spending to reduce debt", { ad: -1 }],
    ["A recession overseas means the world buys fewer Australian exports", { ad: -1 }],
    ["Households get worried about their jobs and save more", { ad: -1 }],
    ["World oil prices jump", { sras: -1 }],
    ["A drought cuts farm output and raises food costs", { sras: -1 }],
    ["Wages rise much faster than productivity", { sras: -1 }],
    ["Shipping and energy costs fall sharply", { sras: 1 }],
    ["Prices of imported parts and materials fall", { sras: 1 }],
    ["A new technology lets every firm produce more with the same workers", { sras: 1, lras: 1 }],
    ["More skilled workers arrive through migration", { sras: 1, lras: 1 }]
  ];
  const DESC = { ad1: "AD shifts right", "ad-1": "AD shifts left", sras1: "SRAS shifts right", "sras-1": "SRAS shifts left", lras1: "LRAS and SRAS shift right" };
  const keyOf = g => g.lras ? "lras1" : g.ad ? "ad" + g.ad : "sras" + g.sras;
  // Short-run equilibrium after the shifts (matches the drawing in draw.js).
  const eq = g => { const a = (g.ad || 0) * 18, s = (g.sras || 0) * 18; const Y = 50 + (a + s) / 2; return { Y, P: 10 + 0.8 * (Y - s) }; };
  const moveWords = g => { const e = eq(g), dp = e.P - 50, dy = e.Y - 50; return `${dp > 0.5 ? "Price level rises" : dp < -0.5 ? "Price level falls" : "Price level stays the same"}, ${dy > 0.5 ? "real GDP rises" : dy < -0.5 ? "real GDP falls" : "real GDP stays the same"}`; };
  const MOVES = ["Price level rises, real GDP rises", "Price level rises, real GDP falls", "Price level falls, real GDP rises", "Price level falls, real GDP falls"];
  const WHY = {
    ad1: "Spending rises at every price level, so AD shifts right. In the short run the price level and real GDP both rise.",
    "ad-1": "Spending falls at every price level, so AD shifts left. In the short run the price level and real GDP both fall.",
    sras1: "Costs fall, so firms supply more at every price level: SRAS shifts right. Prices fall and real GDP rises.",
    "sras-1": "Costs rise, so firms supply less at every price level: SRAS shifts left. Prices rise and real GDP falls: stagflation.",
    lras1: "The economy can produce more, so potential output grows: LRAS shifts right, and SRAS with it. Prices fall and real GDP rises."
  };
  const ADAS = [
    () => { // event → which graph (pictures as options)
      const [ev, g] = pick(EVENTS.filter(e => !e[1].lras));
      const opts = shuf([{ ad: 1 }, { ad: -1 }, { sras: 1 }, { sras: -1 }]);
      return { k: "Pick the graph", q: `${ev}. Which graph shows it?`, o: opts.map(o => DESC[keyOf(o)]), og: opts, a: opts.findIndex(o => keyOf(o) === keyOf(g)), x: WHY[keyOf(g)], p: "adas-captain-wheel" };
    },
    () => { // graph → what happened
      const [ev, g] = pick(EVENTS), right = ev;
      const others = shuf(EVENTS.filter(e => keyOf(e[1]) !== keyOf(g) && !(e[1].sras === 1 && g.sras === 1))).map(e => e[0]);
      return Object.assign(mc("What caused it?", "Which event could cause the shift in this graph?", right, others, WHY[keyOf(g)]), { g, p: "adas-dam-spillway" });
    },
    () => { // graph → price level and GDP
      const [, g] = pick(EVENTS);
      return Object.assign(mc("Read the result", "Compare E1 with E2. What happens in the short run?", moveWords(g), MOVES, WHY[keyOf(g)]), { g, p: "adas-cover-rollercoaster" });
    },
    () => { // event → result, no picture
      const [ev, g] = pick(EVENTS);
      return mc("Think it through", `${ev}. In the short run, what happens to the price level and real GDP?`, moveWords(g), MOVES, WHY[keyOf(g)], { p: "adas-mining-truck" });
    },
    () => { // event → which curve
      const [ev, g] = pick(EVENTS);
      return mc("Which curve?", `${ev}. Which curve shifts, and which way?`, DESC[keyOf(g)], shuf(Object.values(DESC)), WHY[keyOf(g)], { p: "adas-captain-wheel" });
    },
    () => Object.assign(mc("Name it", "This graph shows a supply shock. What is the name for the result?", "Stagflation: higher prices and lower output", ["Demand-pull inflation", "Disinflation", "A boom in real GDP"], "SRAS shifts left: the price level rises while real GDP falls. That mix is called stagflation."), { g: { sras: -1 }, p: "adas-dam-spillway" }),
    () => Object.assign(mc("The long run", "AD has shifted right, past potential output (LRAS). If nothing else changes, what happens in the long run?", "Wages and costs rise, SRAS shifts left, and output returns to LRAS at a higher price level", ["Output stays above LRAS for good", "LRAS shifts right to meet the new AD", "AD shifts back left by itself and prices fall"], "Above potential, workers are scarce, so wages rise. SRAS shifts left until real GDP is back at LRAS. The lasting change is a higher price level."), { g: { ad: 1 }, p: "adas-captain-wheel" }),
    () => Object.assign(mc("Policy", "AD has shifted left and unemployment is rising. Which RBA move would shift AD back to the right?", "Cut the cash rate", ["Raise the cash rate", "Raise income tax", "Cut government spending"], "Lower interest rates make borrowing cheaper, so consumption and investment rise and AD shifts right."), { g: { ad: -1 }, p: "adas-captain-wheel" })
  ];

  /* ======================= FINANCE: FIRST TO THE FIGURE (race) ======================= */
  const pmt = (P, rYear, n) => { const r = rYear / 12; return r ? P * r / (1 - Math.pow(1 + r, -n)) : P / n; };
  const RACE = [
    () => { const b = R(8, 60) * 50, r = pick([17.99, 19.99, 20.99, 21.49, 22.99]), ans = r2(b * r / 100 / 12);
      return { k: "Credit card interest", q: `You owe ${$(b)} on a credit card charging ${r}% p.a. Interest is the yearly rate ÷ 12 each month. How much interest is charged for one month?`, ans, unit: "$", dp: 2, x: `${$(b)} × ${r}% ÷ 12 = ${$(ans, 2)}.`, p: "race-budget-envelopes" }; },
    () => { const x = R(4, 20) * 100, m = R(3, 12), ans = r2(x * 0.2 + x * 0.04 * m);
      return { k: "Payday loan fees", q: `You borrow ${$(x)} on a payday loan for ${m} months. The lender charges the legal maximum: a 20% establishment fee plus 4% of the amount borrowed each month. Total fees?`, ans, unit: "$", dp: 0, x: `20% × ${$(x)} = ${$(x * 0.2)}. 4% × ${$(x)} × ${m} months = ${$(r2(x * 0.04 * m))}. Total fees = ${$(ans)}. Moneysmart's example: $2,000 over a year costs $1,360 in fees.`, p: "cost-vault-door" }; },
    () => { const x = R(4, 20) * 100, m = R(3, 12), f = x * 0.2 + x * 0.04 * m, ans = r1(f / x * 100);
      return { k: "Payday loan cost", q: `A payday loan over ${m} months charges a 20% establishment fee plus 4% a month. The total fees are what percentage of the amount you borrowed?`, ans, unit: "%", dp: 0, x: `20% + 4% × ${m} = ${pc(ans, 0)} of what you borrowed, whatever the amount.`, p: "cost-vault-door" }; },
    () => { const p = R(12, 60) * 25, k = R(1, 3), fee = pick([10, 10, 15]), ans = r1(k * fee / p * 100);
      return { k: "BNPL late fees", q: `You buy a ${$(p)} phone with buy now pay later in 4 instalments. You miss ${k} payment${k > 1 ? "s" : ""}, and this provider charges a ${$(fee)} late fee each time. The late fees are what % of the price?`, ans, unit: "%", dp: 1, x: `${k} × ${$(fee)} = ${$(k * fee)}. ${$(k * fee)} ÷ ${$(p)} × 100 = ${pc(ans)}.`, p: "race-budget-envelopes" }; },
    () => { const L = R(5, 20) * 1000, r = pick([0.099, 0.119, 0.129, 0.149]), n = pick([24, 36, 48]), fee = pick([150, 250, 300]);
      const m = Math.round(pmt(L, r, n)), ans = m * n + fee - L;
      return { k: "Personal loan cost", q: `A ${$(L)} personal loan has a ${$(fee)} establishment fee (paid up front) and repayments of ${$(m)} a month for ${n} months. What is the total cost of borrowing: everything you pay above the ${$(L)}?`, ans, unit: "$", dp: 0, x: `${$(m)} × ${n} = ${$(m * n)}. Add the ${$(fee)} fee: ${$(m * n + fee)}. Take away the ${$(L)} borrowed: ${$(ans)}.`, p: "cost-mortgage-key" }; },
    () => { const fee = pick([0, 59, 99, 129, 199]), b = R(4, 30) * 100, r = pick([12.99, 17.99, 19.99, 20.74]), ans = r2(fee + b * r / 100);
      return { k: "Card yearly cost", q: `A credit card has a ${$(fee)} annual fee and charges ${r}% p.a. You carry a ${$(b)} balance all year. Roughly what does the card cost you in a year (fee + interest)?`, ans, unit: "$", dp: 2, x: `Interest ≈ ${$(b)} × ${r}% = ${$(r2(b * r / 100), 2)}. Plus the ${$(fee)} fee = ${$(ans, 2)}.`, p: "race-budget-envelopes" }; },
    () => { const b = R(6, 80) * 50, ans = Math.max(25, r2(b * 0.02));
      return { k: "Minimum repayment", q: `Your card's statement balance is ${$(b)}. This card's minimum repayment is 2% of the balance or $25, whichever is more. What is the minimum repayment?`, ans, unit: "$", dp: 2, x: `2% × ${$(b)} = ${$(r2(b * 0.02), 2)}. ${ans === 25 ? "That's under $25, so the minimum is $25." : "That's more than $25, so that's the minimum."} Paying only the minimum can keep you in debt for a long time.`, p: "race-budget-envelopes" }; },
    () => { const r = pick([12.99, 17.99, 19.99, 21.99, 24.99]), ans = r2((Math.pow(1 + r / 1200, 12) - 1) * 100);
      return { k: "Effective annual rate", q: `A credit card charges ${r}% p.a., compounded monthly. What is the effective annual rate (EAR)? Answer in % to 2 decimal places.`, ans, unit: "%", dp: 2, tol: 0.05, x: `EAR = (1 + ${r}% ÷ 12)¹² − 1 = ${pc(ans, 2)}. Monthly compounding makes the true yearly cost higher than the headline rate.`, p: "race-cover-adding-machine" }; },
    () => { const p = R(8, 48) * 25, ans = r2(p / 4);
      return { k: "BNPL instalment", q: `A ${$(p)} pair of sneakers is split into 4 equal buy now pay later instalments. How much is each instalment?`, ans, unit: "$", dp: 2, x: `${$(p)} ÷ 4 = ${$(ans, 2)}. Check you can cover every instalment before you buy.`, p: "race-budget-envelopes" }; },
    () => { const x = R(5, 20) * 100, m = R(3, 12), ans = r2(x * 1.2 + x * 0.04 * m);
      return { k: "Payday loan total", q: `You borrow ${$(x)} for ${m} months on a payday loan with the maximum fees (20% up front, 4% a month). How much do you repay in total?`, ans, unit: "$", dp: 0, x: `Fees = ${$(x * 0.2)} + ${$(r2(x * 0.04 * m))} = ${$(r2(x * 0.2 + x * 0.04 * m))}. Total = ${$(x)} + fees = ${$(ans)}.`, p: "cost-vault-door" }; }
  ];

  /* ======================= FINANCE: SPOT THE TRUE COST ======================= */
  function cardCost(B, rYear, pay) { let b = B, i = 0, m = 0; while (b > 0.005 && m < 600) { const int = b * rYear / 12; i += int; b = b + int - pay; m++; } return { cost: r2(i), months: m }; }
  const COST = [
    () => {
      for (;;) {
        const need = pick([600, 800, 1000, 1200, 1500]), ccR = pick([19.99, 20.99, 21.99]), pay = pick([100, 150, 200]);
        const card = cardCost(need, ccR / 100, pay);
        const pm = pick([3, 4, 6]), pay1 = r2(need * 0.2 + need * 0.04 * pm);
        const miss = R(1, 3), late = pick([10, 15]), bnpl = miss * late;
        const plN = 12, plFee = pick([150, 200, 250]), plM = r2(pmt(need, 0.139, plN)), pl = r2(plM * plN + plFee - need);
        const plan = pick([30, 40, 60]);
        const pool = [
          [`Credit card at ${ccR}% p.a., paying ${$(pay)} a month`, card.cost, `about ${card.months} months of interest`],
          [`Payday loan over ${pm} months (20% up front + 4% a month)`, pay1, `${$(need * 0.2)} + ${$(r2(need * 0.04 * pm))}`],
          [`Buy now pay later, but you miss ${miss} payment${miss > 1 ? "s" : ""} ($${late} late fee each)`, bnpl, `${miss} × $${late}`],
          [`Personal loan at 13.9% p.a. over 12 months, plus a $${plFee} fee`, pl, `12 × ${$(plM, 2)} + $${plFee} − ${$(need)}`],
          [`The mechanic's payment plan: 3 monthly payments plus a $${plan} admin fee`, plan, `the $${plan} fee`]
        ];
        const all = shuf(pool).slice(0, 4), most = Math.random() < 0.4;
        const sorted = all.slice().sort((a, b) => most ? b[1] - a[1] : a[1] - b[1]);
        if (Math.abs(sorted[0][1] - sorted[1][1]) < 5) continue; // no near-ties
        const name = x => x[0].split(" (")[0].split(",")[0].split(":")[0];
        return { k: most ? "Most expensive" : "Cheapest", q: `You need ${$(need)} for car repairs. Which way costs the ${most ? "most" : "least"} in total?`, o: all.map(x => x[0]), a: all.indexOf(sorted[0]), x: all.map(x => `${name(x)}: ${$(x[1], 0)} (${x[2]})`).join(". ") + ".", costs: all.map(x => $(x[1], 0)), p: "cost-cover-signature-tray" };
      }
    },
    () => {
      for (;;) {
        const L = pick([10000, 15000, 20000]), A = { rate: 8.9, fees: pick([300, 600, 900]) }, B = { rate: pick([9.6, 10.9, 11.9]), fees: 0 };
        const n = 36, ca = r2(pmt(L, A.rate / 100, n) * n + A.fees - L), cb = r2(pmt(L, B.rate / 100, n) * n - L);
        if (Math.abs(ca - cb) < 40) continue;
        const o = ["Loan A", "Loan B", "They cost about the same"];
        return { k: "Rate or fees?", q: `You borrow ${$(L)} over 3 years. Loan A: ${A.rate}% p.a. plus ${$(A.fees)} in fees. Loan B: ${B.rate}% p.a. and no fees. Which costs less in total?`, o, a: ca < cb ? 0 : 1, x: `Loan A costs about ${$(ca, 0)} in interest and fees. Loan B costs about ${$(cb, 0)}. The comparison rate exists for exactly this: it rolls the interest rate and most fees into one figure.`, p: "cost-mortgage-key" };
      }
    },
    fixed(["Comparison rate", "Loan A advertises 8.9% p.a. with a comparison rate of 10.6%. Loan B advertises 9.5% p.a. with a comparison rate of 9.5%. Which is likely cheaper overall?", ["Loan B: its comparison rate is lower", "Loan A: its advertised rate is lower", "They cost the same", "You can't tell anything from these"], "The comparison rate includes the interest rate and most fees. Loan A's fees push its true cost above Loan B's. Comparison rates are only accurate for the example the lender used.", "cost-mortgage-key"]),
    fixed(["Comparison rate", "What does a comparison rate include?", ["The interest rate and most fees, as one percentage", "Only the interest rate", "Only the fees", "Your credit score"], "Moneysmart: a comparison rate includes the interest rate and most fees and charges, reduced to a single percentage.", "cost-mortgage-key"]),
    fixed(["Interest-free days", "Your card offers up to 55 interest-free days. When do they actually apply?", ["Only if you pay the full balance by the due date", "On every purchase, whatever you repay", "Only on cash advances", "Only in your first year"], "Moneysmart: interest-free days only apply if you pay the full balance by the due date.", "race-budget-envelopes"]),
    fixed(["Balance transfer", "You move $3,000 to a card at 0% for 6 months, but can only repay $1,500 in that time. What's the catch?", ["The rest starts charging the card's normal, higher rate", "The 0% lasts until it's all repaid", "The debt is forgiven", "Nothing changes"], "A balance transfer may not save you money if you don't pay it off during the introductory period.", "cost-cover-signature-tray"]),
    fixed(["Secured or not?", "Why is a car loan secured by the car usually cheaper than an unsecured personal loan?", ["The lender can take and sell the car if you don't repay", "Cars always go up in value", "Unsecured loans are illegal", "Secured loans have no fees"], "Security lowers the lender's risk, so unsecured loans usually have higher interest rates.", "cost-mortgage-key"]),
    fixed(["Payday loan", "In Moneysmart's example, Alisha borrows $1,200 on a payday loan over one year with the maximum fees. How much does she repay in total?", ["$2,016", "$1,440", "$1,296", "$3,360"], "$240 establishment fee + $48 a month × 12 = $816 in fees. $1,200 + $816 = $2,016.", "cost-vault-door"]),
    fixed(["Minimum repayments", "What happens if you only ever pay the minimum on a credit card?", ["It takes much longer to clear and costs far more interest", "The bank cancels the interest", "Your credit limit falls to zero", "The debt is cleared in a year"], "Paying more than the minimum helps you pay the debt off sooner and pay less interest (Moneysmart).", "race-budget-envelopes"])
  ];

  /* ======================= FINANCE: CREDIT TUG OF WAR (teams) ======================= */
  const TUG = [
    ["Payday loans", "A payday loan can have an establishment fee of up to 20% of the amount borrowed.", true, "True. The maximum establishment fee is 20% of the amount borrowed (Moneysmart).", "cost-vault-door"],
    ["Payday loans", "Payday lenders can charge a monthly fee of up to 10% of the amount borrowed.", false, "False. The maximum monthly fee is 4% of the amount borrowed.", "cost-vault-door"],
    ["Payday loans", "A payday (small amount) loan can be up to $5,000.", false, "False. A payday loan lets you borrow up to $2,000, repaid over 16 days to one year.", "cost-vault-door"],
    ["Payday loans", "Payday loan repayments must be no more than 10% of your after-tax income.", true, "True, over the repayment period (Moneysmart).", "cost-vault-door"],
    ["Payday loans", "Licensed payday lenders make their money by charging interest.", false, "False. Licensed payday lenders can't charge interest, but their fees can still be very high.", "cost-vault-door"],
    ["Payday loans", "If you default on a payday loan, the most you can be charged is double what you borrowed.", true, "True. That is the legal cap on what you can be charged if you default.", "cost-vault-door"],
    ["Credit cards", "Interest-free days apply even if you only pay part of the balance.", false, "False. They only apply if you pay the full balance by the due date.", "race-budget-envelopes"],
    ["Credit cards", "Your credit card limit is based on your ability to pay it back within three years.", true, "True (Moneysmart). You don't have to accept the full limit offered.", "race-budget-envelopes"],
    ["Credit cards", "Interest-free periods usually start on the day you buy something.", false, "False. They usually start on the first day of your billing cycle.", "race-budget-envelopes"],
    ["Credit cards", "Paying more than the minimum repayment reduces the interest you pay.", true, "True. You clear the debt sooner and pay less interest.", "race-budget-envelopes"],
    ["Buy now pay later", "Buy now pay later never charges any fees.", false, "False. Late fees, account-keeping fees and other fees are common. Check the contract.", "race-budget-envelopes"],
    ["Buy now pay later", "Every time you apply for buy now pay later, it triggers a credit check.", true, "True (Moneysmart). Late or missed BNPL payments can also lower your credit score.", "race-budget-envelopes"],
    ["Buy now pay later", "Since 10 June 2025, buy now pay later providers in Australia need an Australian credit licence.", true, "True. BNPL is now regulated as credit (ASIC).", "cost-cover-signature-tray"],
    ["Credit scores", "Applying for credit several times in a short period can harm your credit score.", true, "True. Each application shows on your credit report.", "tug-tightrope"],
    ["Credit scores", "You can get a free copy of your credit report every 3 months.", true, "True. Moneysmart suggests checking it at least once a year.", "tug-tightrope"],
    ["Credit scores", "A default stays on your credit report for ten years.", false, "False. Defaults stay for five years (seven for a clearout).", "tug-tightrope"],
    ["Credit scores", "Australian credit scores run from 0 to either 1,000 or 1,200, depending on the agency.", true, "True (Moneysmart).", "tug-tightrope"],
    ["Comparing loans", "The loan with the lowest advertised interest rate is always the cheapest.", false, "False. Fees can make it dearer. Use the comparison rate.", "cost-mortgage-key"],
    ["Comparing loans", "A comparison rate includes the interest rate and most fees.", true, "True. It is a guide to the true cost of a loan.", "cost-mortgage-key"],
    ["Comparing loans", "Unsecured loans usually have higher interest rates than secured loans.", true, "True. With no asset as security, the lender takes more risk.", "cost-mortgage-key"],
    ["Getting help", "The National Debt Helpline (1800 007 007) gives free financial counselling.", true, "True. It's free and confidential.", "tug-tightrope"],
    ["Balance transfers", "A 0% balance transfer always saves money, even if you don't repay it before the offer ends.", false, "False. It may not save you money if you don't pay it off during the introductory period.", "cost-cover-signature-tray"]
  ].map(tf);
  // a few four-option rounds to mix it up
  TUG.push(
    fixed(["Payday loans", "What is the most a payday lender can charge as a monthly fee on a $1,000 loan?", ["$40", "$100", "$20", "$200"], "4% of $1,000 = $40 a month.", "cost-vault-door"]),
    fixed(["Payday loans", "What is the largest establishment fee on a $1,500 payday loan?", ["$300", "$150", "$60", "$600"], "20% of $1,500 = $300.", "cost-vault-door"]),
    fixed(["Credit reports", "How long does a default stay on your credit report?", ["Five years", "One year", "Two years", "Forever"], "Five years, or seven for a clearout. A hardship listing goes after 12 months if you stick to the arrangement.", "tug-tightrope"])
  );

  /* ======================= THE GAME LIST ======================= */
  const GAMES = [
    { id: "jobs", s: "e", title: "The Jobs & Prices Desk", tag: "Economics · weeks 8–9 · Unemployment and inflation", fmt: "Quiz", kind: "mcq",
      blurb: "Count the labour force, name the type of unemployment, work out inflation from the CPI. Fast right answers score most.",
      cover: "jobs-cover-price-tags", n: 10, secs: 30, make: n => draw(JOBS, n), bank: JOBS.length },
    { id: "adas", s: "e", title: "Read the Graph", tag: "Economics · week 9 · Aggregate demand and supply", fmt: "Picture quiz", kind: "mcq",
      blurb: "Shifts in AD, SRAS and LRAS shown as pictures. Pick the graph for the news, or read what the shift did to prices and output.",
      cover: "adas-cover-rollercoaster", n: 8, secs: 35, make: n => draw(ADAS, n), bank: ADAS.length },
    { id: "race", s: "f", title: "First to the Figure", tag: "Finance · week 9 · Consumer credit", fmt: "Calculation race", kind: "num",
      blurb: "Credit card interest, payday loan fees, BNPL late fees, loan costs. The first student to type the right number wins the round.",
      cover: "race-cover-adding-machine", n: 8, secs: 75, make: n => draw(RACE, n), bank: RACE.length },
    { id: "cost", s: "f", title: "Spot the True Cost", tag: "Finance · week 9 · Consumer credit", fmt: "Compare the deals", kind: "mcq",
      blurb: "Credit card, BNPL, payday loan or personal loan: which really costs least? The answer screen shows every total, worked out.",
      cover: "cost-cover-signature-tray", n: 8, secs: 45, make: n => draw(COST, n), bank: COST.length },
    { id: "tug", s: "f", title: "Credit Tug of War", tag: "Finance · week 9 · Consumer credit", fmt: "Bulls v Bears teams", kind: "tug",
      blurb: "The class splits into Bulls and Bears. Every right answer pulls the rope. Rules on payday loans, BNPL, cards and credit scores.",
      cover: "tug-cover-bull-bear", n: 12, secs: 20, make: n => draw(TUG, n), bank: TUG.length }
  ];

  // Accept "$1,234.50", "1234.5", "12.5%"; return a number or NaN.
  const parseNum = s => { const t = String(s).replace(/[$,%\s]/g, ""); return /^-?\d*\.?\d+$/.test(t) ? parseFloat(t) : NaN; };
  // Sensible rounding: within half a percent of the answer, or 50 cents / 0.1 points, whichever is bigger.
  const tolOf = q => q.tol != null ? q.tol : Math.max(Math.abs(q.ans) * 0.005, q.unit === "%" ? 0.1 : 0.5);
  const isRight = (q, v) => Number.isFinite(v) && Math.abs(v - q.ans) <= tolOf(q) + 1e-9;
  const fmtAns = q => q.unit === "$" ? $(q.ans, q.dp) : q.unit === "%" ? pc(q.ans, q.dp) : nf(q.ans, q.dp);

  window.LiveGames = { GAMES, parseNum, isRight, tolOf, fmtAns, eq, _banks: { JOBS, ADAS, RACE, COST, TUG } };
})();
