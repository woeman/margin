# Margin

A phone-first study companion for first-year **economics** (WUCB160) and **finance** (WUCB105), styled like a vintage engraved banknote.

**Open it:** https://woeman.github.io/margin/ (works best on a phone; add it to your home screen)

## What's in it

- **Big picture or by week**: each subject drawn as a route of big questions ("What sets the price?", "What is money worth over time?").
- **Every topic**: plain-English notes, a live graph you drag, tutorial questions with model answers, endless randomised practice, a hands-on lab, the history of the ideas, and an A5 recall sheet.
- **TL;DR mode** for the week before an exam: one card per topic with a quick check.
- **News, decoded**: stories linked to the concept behind them (sample stories for now).
- **Timeline** of economic and financial thought, with the context each idea came from.
- **Join**: a QR join screen and a live class quiz (simulated in this prototype).
- **Mise**: a restaurant sim on its own page (`mise/`, opened from the Play tab or the home card). Two made-up Italian restaurants trade on Sydney time; watch a service, read the books, and learn what moves the numbers.

The course content is sample material written for the prototype.

## Run it locally

No build step. Open `index.html` in a browser, or serve the folder:

```bash
npm run serve      # then open http://localhost:4173
```

## Test it

```bash
npm install
npx playwright install chromium
npm test
```

## Working on it with Claude

See [`CLAUDE.md`](CLAUDE.md) for the project guide (file map, content schema, writing and design rules) and [`docs/claude-project.md`](docs/claude-project.md) for setting it up in Claude.
