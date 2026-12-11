# Margin: project guide for Claude

Margin is a phone-first study companion for first-year students at UOW College Liverpool. It covers **WUCB160 Economics** (micro, then macro) and **WUCB105 Australian Finance**. The owner is Will, a lecturer and tutor who coordinates WUCB160. The goal is one app that gets a student on top of the course and through the exams.

Many students are IT diploma or mixed business/IT cohorts, often with low engagement and varied English proficiency, and many are Chinese international students. Write for them.

## Stack

- Static site: plain HTML, CSS and vanilla JavaScript. No framework, no build step, no bundler.
- Hosted on GitHub Pages from the `main` branch root.
- Fonts come from Google Fonts (Cinzel, EB Garamond, IM Fell English). Nothing else is loaded from outside.
- State lives in `localStorage` under the key `margin-v1`: practice scores, current week, exam date, news toggle, nickname. Mise (the restaurant sim) keeps its own state under `margin-sam-v1` (books, settings, scores). Mise is a separate page on the same site, so it shares this storage; the key keeps its old name so existing saves carry over. Wrap every storage access in try/catch (it already is).

## Files

| Path | What it holds |
|---|---|
| `index.html` | Page shell. Loads the scripts in order: utils, content, questions, app. |
| `css/styles.css` | All styling. Design tokens are at the top (`:root`, then the dark theme). |
| `js/utils.js` | Small shared helpers: `esc`, `R`, `pick`, `shuf`, `nf`, `$$`, `pct`, `mk` (builds a shuffled multiple-choice question). |
| `js/content.js` | **All teaching content**: `SUBJ`, `BQ`, `T` (topics), `TH` (timeline of thinkers and events), `NEWS`, `LIVE`, `DECKS`. Most edits happen here. |
| `js/questions.js` | Randomised question generators `G` and the scenario banks they draw from. |
| `js/app.js` | Everything else: engraved SVG artwork, state, views, graphs, practical labs, hash router. |
| `mise/index.html` | **Mise**, the restaurant sim, on its own page (`/margin/mise/`). Loads Margin's `css/styles.css`, `js/utils.js` and `js/content.js` (for links back to the notes), then its own files below. |
| `mise/css/mise.css` | Mise's warmer trattoria look (`body.warm`). |
| `mise/js/engine.js` | The engine (`SAM`): the two restaurants, the quarter-hour clock on Sydney time, catch-up while away, the double-entry journal, Monday consolidation, the .xlsx writer and the Xero CSV. No screen code. |
| `mise/js/screens.js` | Sim Hub and Blake's screens (`SAMUI`): artwork drawn in code (Blake, the two dining rooms), live and replayed service, the books. |
| `mise/js/modes.js` | Learn lessons, the Daily Special and Read the Room (`SAMM`). |
| `mise/js/main.js` | Mise's hash router. |
| `tests/smoke.js` | Playwright smoke test for both pages. |

The scripts are classic (non-module) scripts. Top-level `const`s in `utils.js`, `content.js` and `questions.js` are shared globals; `app.js` wraps its own code in a block.

## How the app is organised

- **Home**: two engraved banknotes (Economics, Finance), the exam countdown seal, this week's topics, concept of the day, daily question.
- **Subject page**: "Big picture" (the course as a route of big questions) or "By week".
- **Topic page** tabs: Notes, Graph (if any), Tutorial, Practice, Try it, History, Recall (A5 sheet).
- **TL;DR mode** (`#crash`): one card per topic for stressed exam revision.
- **Timeline** (`#timeline`), **News** (`#news`), **Join** (`#join`, simulated QR join and live class quiz).
- Routes are hash based: `#econ`, `#fin`, `#t-e3-graph`, `#n-petrol`, and so on.

## Mise: the Sim Hub and Blake's restaurants

- Mise lives on its own page, `mise/index.html`, so it can grow without weighing down the study app. Margin links to it from the home card and the Play tab. Margin's old `#play` and `#sam…` links redirect to the same route on the Mise page.
- Routes on the Mise page: `#play` (Sim Hub), `#sam` (the default), `#sam-fine`, `#sam-pizza`, `#sam-books-{journal,week,nights,tb,xl,xero}`, `#sam-learn`, `#sam-learn-N`, `#sam-daily`, `#sam-room`. Code names (`SAM`, `SAMUI`, `samFace`, the `sam-` routes) kept their old names; only the text the player sees changed.
- Don't use real restaurant names. The restaurants and characters are made up.
- Will's spec: you and Frank co-own two Italian restaurants that Blake (bald, operations manager, $150k) runs. **Il Margine**: fine dining, 60 seats, 5 BOH and 10 FOH. **Trattoria Pronto**: high volume, 90 seats, 10 BOH and 20 FOH. Both open Tue–Sun, three 2-hour sittings from 5 pm; about 100/200 guests on Fri and Sat, 50/150 on other nights. Head chefs $120k, managers $90k, each owner draws about $200k a year. Tips: fine dining about $150 quiet and $300–500 busy; high volume about $100 quiet and $300–500 busy.
- **Monday is books day**: both restaurants are closed, takings from each restaurant's own till account are banked into the one business account (consolidation), the supplier, casual wages and tips are paid, salaries, rent and drawings go out, and the weekly summary is written.
- The engine runs in 15-minute ticks with seeded randomness, so watching live and coming back later give the same figures. It catches up at most 35 days. Never punish absence.
- Accounting rules shown to students: tips are a liability (held for staff), not revenue; casual wages and food are accrued at the service and paid on Monday; drawings reduce equity and never appear in the P&L.
- Every price, cost and demand setting is a made-up game number. Keep saying so in the UI. Real pay rates: point to the Fair Work Ombudsman's Pay Guide, don't quote them.
- The Xero export follows the manual journal import layout as we understand it (`*Narration, *Date, Description, *AccountCode, *TaxRate, *Amount, TrackingName1, TrackingOption1`). It hasn't been checked against Xero's own template, so the in-app guide tells students to compare headings first.
- Menu items (`REST[rid].menu`: name, price, food cost, share of guests who order it) drive the order ticker only. They are the hook for Will's opt-in menu designer later.
- Art style is warmer than the banknote look (`body.warm` in `styles.css`): terracotta awning, cream, basil and candlelight. Keep fonts the same.

## Topic schema (`T` in `js/content.js`)

```js
e3: {
  s: "e",            // subject: "e" economics, "f" finance
  w: 3,              // teaching week
  t: "Elasticity",   // title
  q: "q3",           // big question key in BQ
  tl: "...",         // one or two sentence TL;DR
  must: ["..."],     // exactly five must-know points (used by Notes, Recall and TL;DR mode)
  f: ["..."],        // formulas (optional)
  read: [["Heading", "Paragraph"], ...],  // plain-English notes
  terms: [["Term", "Definition"], ...],
  g: "rev",          // graph widget key in WG (app.js) or null
  tut: [["Question", "Model answer"], ...], // tutorial questions
  mcq: [["Question", ["A","B","C","D"], correctIndex, "Explanation"], ...], // first one is the TL;DR check
  gen: ["ped", "tr"],   // generator keys in G (questions.js)
  prac: { lab: "pricing" } or { steps: ["...", "..."] },  // Try it tab
  who: ["marshall"],     // thinker ids in TH
  lens: ["Incentives ...", "Institutions ...", "Power ..."] // political economy lens
}
```

To add a week: add the topic to `T`, add it to the right `SUBJ[s].weeks` row, make sure its `q` exists in `BQ`, and link any thinkers by id. The big-question map and TL;DR decks update from this data (add the id to a deck in `DECKS` if it should be in exam revision).

To add a generator: add a function to `G` in `questions.js` that returns `mk(question, rightAnswer, [wrongAnswers], workedExplanation)`. Wrong answers should be the mistakes students actually make (simple instead of compound, wrong base for a percentage, sign errors). Then list its key in the topic's `gen`.

## Content rules

- **Plain English.** Short sentences, everyday words, Australian examples. Explain a term the first time it appears. Avoid idioms that won't translate.
- **Australian spelling and context**: RBA, ABS, ASX, APRA, ASIC, super, the AUD.
- **Never invent sources, quotes or statistics.** If a figure might be out of date (cash rate, inflation, super rate), describe how to look it up rather than hard-coding it, or check it first. Will has been burned by a fabricated citation before.
- **The notes are sample content** written for the prototype. The plan is to replace them with plain-English paraphrases of the set textbook chapters and to drop in the official tutorial sets. Keep sample labels until that happens.
- News stories in `NEWS` are illustrative samples, clearly labelled in the UI. Don't present them as real headlines.
- **WUCB160 structure**: micro in weeks 1–5, mid-session exam in week 6, macro in weeks 7–11 (week 7 also has the externalities tutorial), review in week 12, final exam in week 13. The final exam is macro only.
- **WUCB105 time value of money scope**: PV, FV, solving for i and n, compounding frequency, simple interest, APR v EAR. NPV is not assessable.
- Every topic keeps the political economy layer: thinkers on the timeline with the context they wrote in, and the three questions (incentives, institutions, power).

## Design system: vintage banknote

The look is an old engraved banknote: aged cream rag paper, faded regal green ink, lathe-work borders, seals, engraved numerals.

- Display: IM Fell English. Engraved capitals, labels, buttons and numbers: Cinzel. Body text: EB Garamond (17.5px+).
- Colour tokens live at the top of `styles.css`. Economics leans olive green (`--econ`), finance leans teal green (`--fin`), exam mode is antique gold (`--gh`). Dark mode is the same idea on green-black.
- Artwork is generated in code in `app.js`: an SVG sprite with `#ros` (guilloche rosette), `#wav` (lathe waves), `#frame` (note border) and `#sealb` (seal), and `bankNote()` for the home notes.
- **Do not copy real currency.** No portraits, Treasury or Federal Reserve seals, government wording, real serial numbers or real denominations. The seals say "Margin · think at the margin".
- Panels use a hairline double rule (`outline` with a negative offset). Keep tap targets 44px or more and text 13px or more.

## Checking your work

```bash
npm install
npx playwright install chromium
npm test
```

The smoke test runs every generator 300 times, visits every screen at 390px wide, and fails on sideways scroll or script errors. Also open `index.html` in a browser (or `npm run serve`) and look at the screens you changed on a phone-sized window.

## Ideas on the roadmap

- Paraphrased textbook notes and official tutorial questions for every week.
- Real live class sessions (a host screen and a backend), possibly shared with the Cthulhoo classroom mode.
- A live news feed tagged to topics.
- Per-topic engraved emblems; progress sync across devices.
- More subjects later (business ethics), as a third note on the home screen.
