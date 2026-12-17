# Margin: project guide for Claude

Margin is a phone-first study companion for first-year students at UOW College Liverpool. It covers **WUCB160 Economics** (micro, then macro) and **WUCB105 Australian Finance**. The owner is Will, a lecturer and tutor who coordinates WUCB160. The goal is one app that gets a student on top of the course and through the exams.

Many students are IT diploma or mixed business/IT cohorts, often with low engagement and varied English proficiency, and many are Chinese international students. Write for them.

## Stack

- Static site: plain HTML, CSS and vanilla JavaScript. No framework, no build step, no bundler.
- Hosted on GitHub Pages from the `main` branch root.
- Fonts come from Google Fonts (Cinzel, EB Garamond, IM Fell English). Nothing else is loaded from outside.
- State lives in `localStorage` under the key `margin-v1`: practice scores, current week, exam date, news toggle, nickname. Wrap every storage access in try/catch (it already is).

## Files

| Path | What it holds |
|---|---|
| `index.html` | Page shell. Loads the scripts in order: utils, content, questions, xp, biz, app. |
| `css/styles.css` | All styling. Design tokens are at the top (`:root`, then the dark theme). |
| `js/utils.js` | Small shared helpers: `esc`, `R`, `pick`, `shuf`, `nf`, `$$`, `pct`, `mk` (builds a shuffled multiple-choice question). |
| `js/content.js` | **All teaching content**: `SUBJ`, `BQ`, `T` (topics), `TH` (timeline of thinkers and events), `NEWS`, `LIVE`, `DECKS`, `FLASH`, `FLASHM` and `FLASHF` (macro, micro and finance flashcards), `FLASHM2`, `FLASH2`, `FLASHF2`, `FLASHA2` and `FLASHE2` (quick-fire micro, macro, finance, accounting and ethics), `FLASHA` and `FLASHE` (accounting and business ethics flashcards), `FLASHJ` (worked journal entries) and `FLASHEC` (ethics cases). Most edits happen here. |
| `js/questions.js` | Randomised question generators `G` and the scenario banks they draw from. |
| `js/biz.js` | Green Lawn & Garden (`Biz`), the idle sole-trader business at `#biz`: round, quotes, gear, books and lessons, stored on the device under `margin-biz-v1`. See `docs/sole-trader.md`. |
| `js/tour.js` | The macro tour (`Tour`) at `#tour`: a guided, step-by-step tutorial on unemployment, inflation and AD/AS told through Mise (demand) and Glowstead (supply), with its own animated AD/AS graph and check questions. Mise and Glowstead link to `#tour-mise` and `#tour-glowstead`, so the back link returns to the game. Progress is stored on the device under `margin-tour-v1`. Pictures are in `art/tour/`; see `docs/tour-art.md`. |
| `ozbot/` | OzBot Pocket (`ozbot/index.html`), a five-minute macro game linked from "More to study" on home. It runs OzBot's real economy (`economy.js` is the classic-script build of woeman/commonwealth's `npm run build:ozbot`; don't edit it by hand, rebuild and copy). The player sets the cash rate and the Budget once a quarter from January 2027 to the May 2030 election; 10 good months (inflation 2 to 3%, unemployment 5.5% or lower, debt 45% or lower) win, 20 is a landslide. `game.js` is the game, `ozbot.css` the look, `faces.js` the four advisers' portraits from woeman/ozbot. Saves to `margin-ozbot-v1`; each finished election adds study XP through `StudyXP.add`. Add `?seed=N` to replay the same events. It is a teaching game, not the full OzBot. |
| `js/xp.js` | Study XP (`StudyXP`): XP, levels, badges, streak, the weekly target and check codes, stored on the device under `study-xp-v1`. Shared with other apps on woeman.github.io; see `docs/study-xp.md`. |
| `js/app.js` | Everything else: engraved SVG artwork, state, views, graphs, practical labs, hash router. |
| `tests/smoke.js` | Playwright smoke test. |
| `brand/`, `icons/` | Logo mark, app icons and favicon (see `brand/README.md`). |

The scripts are classic (non-module) scripts. Top-level `const`s in `utils.js`, `content.js` and `questions.js` are shared globals; `app.js` wraps its own code in a block.

## How the app is organised

- **Home**: kept simple for a tired student on a phone. One hero card with the countdown seal and one big button: TL;DR mode (straight into the deck for the student's next test, `#crash-<deck id>`), or **Get started** on a first visit. Get started is the quick start sheet (`quickStart()`): week, next test, its date and the final exam date, one tap per screen, saved as `week`, `next` (`{k,d}`), `exam` and `setup` in `margin-v1`. Below it, swipeable pages with dots: this week's topics, daily question, weekly target, word of the day and Focus next. Then the two subject notes and a folded "More to study" (extra flashcards, Mise). The level seal top right opens the profile. Keep new home content inside a swipe page or behind the fold, not as another section in the scroll.
- **Subject page**: "Big picture" (the course as a route of big questions) or "By week".
- **Topic page** tabs: Notes, Graph (if any), Tutorial, Practice, Try it, History, Recall (A5 sheet).
- **TL;DR mode** (`#crash`): one card per topic for stressed exam revision.
- **Flashcards** (`#cards` macro, `#cards-micro` micro, `#cards-fin` finance, `#cards-micro2`, `#cards-macro2` and `#cards-fin2` quick-fire micro, macro and finance, `#cards-acct2` and `#cards-ethics2` quick-fire accounting and ethics (answers only, no example line), `#cards-acct` accounting, `#cards-ethics` business ethics, `#cards-je` worked journal entries (`FLASHJ`), `#cards-cases` ethics cases (`FLASHEC`, case text in the seventh field shown above the question)): question-and-answer decks filtered by topic, with extension cards off by default. Macro, micro and finance are linked from the Economics and Finance pages; accounting and ethics are extra subjects outside WUCB160 and WUCB105, linked from "More flashcards" on home, and name their own topics (`FLASHA_T`, `FLASHE_T`).
- **Profile** (`#me`): level, XP, check code for class competitions, study stats, badges and how XP is earned. Home shows a level strip that opens it. XP rules live in `js/xp.js` and `docs/study-xp.md`.
- **Weekly target**: 25 questions, 40 flashcards and a TL;DR deck each week (Monday to Sunday, Sydney time) for 75 bonus XP. Shown on home under the level strip and on the profile. `StudyXP.week()` in `js/xp.js`.
- **Green Lawn & Garden** (`#biz`, in "More to study" on home): an idle mowing and landscaping business run as a sole trader. A working day passes each minute the page is open, up to a week catches up after time away. Quotes teach pricing and demand; the Books page is a balanced income statement, cash summary and balance sheet; events unlock accounting lessons with one question each (study XP through `StudyXP.margin.answer`). Details and ideas for more businesses in `docs/sole-trader.md`.
- **Timeline** (`#timeline`), **News** (`#news`), **Join** (`#join`, simulated QR join and live class quiz).
- Routes are hash based: `#econ`, `#fin`, `#t-e3-graph`, `#n-petrol`, and so on.

## Mise (the restaurant sim) is a separate project

- Margin is the study tool only. Mise, the restaurant sim that used to live here (Sim Hub, Blake's restaurants), is its own site and repository: [woeman/mise](https://github.com/woeman/mise), served at https://woeman.github.io/mise/.
- Margin only links to it: the Play tab and a card on the home screen. Margin's old `#play` and `#sam…` links redirect to the same route on Mise.
- The macro tour (`js/tour.js`) only borrows Mise's and Glowstead's story and art to teach AD/AS; it has no game code. Each game has a button that opens it.
- Don't add sim code back into Margin. Work on the sim happens in woeman/mise. The small sole-trader businesses (`#biz`) are different: they are accounting labs that belong in Margin.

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
  ex: [["Title", ["Given…", "Step 1…", "Step 2…"], "Watch out…"], ...], // worked examples shown in Notes (optional; week 8 has them)
  read: [["Heading", "Paragraph", {box, ex, list, p2, fig}], ...],  // plain-English notes; the optional third item adds a formula box, a short worked example, bullets ([name, definition, example]), a closing paragraph and a diagram (see sFig in app.js)
  terms: [["Term", "Definition"], ...],
  g: "rev",          // graph widget key in WG (app.js) or null (week 9 uses "adx": AD, SRAS and LRAS with shock buttons and a long-run button)
  tut: [["Question", "Model answer", fig], ...], // tutorial questions; fig is an optional diagram spec (or a list of them) drawn under the model answer by sFig: AD/AS by default, {m:"fx"} for the AUD market
  mcq: [["Question", ["A","B","C","D"], correctIndex, "Explanation"], ...], // first one is the TL;DR check
  gen: ["ped", "tr"],   // generator keys in G (questions.js)
  prac: { lab: "pricing" } or { steps: ["...", "..."] },  // Try it tab (weeks 8 and 9 use 14-step phone missions, one decision per screen: "abs" and "adas")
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
- Logo and app icons live in `brand/` and `icons/` (see `brand/README.md` for every file, size and where it shows). `index.html` and `manifest.webmanifest` make Margin installable on a phone's home screen. Swap art in under the same file names.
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
