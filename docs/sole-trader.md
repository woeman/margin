# Green Lawn & Garden: the idle sole-trader business

An idle business inside Margin, at `#biz` (home → More to study). The student runs a mowing and landscaping round as a sole trader. It is a study tool: every money event is booked properly and unlocks a short lesson tied to WUCB105 and the accounting deck.

The name follows Green Lawn Services, the sole trader in the accounting flashcards.

## How it plays

- **One first tap.** "Start your round" opens the business with $2,000 of capital, a push mower and three lawns.
- **Time.** One working day passes every minute while the page is open. Up to a week catches up after time away, with a "While you were away" summary. Beyond a week the business just waits, so nobody is punished for a holiday.
- **Work.** Monday to Friday 7.5 hours a day (plus 7.5 for each casual worker), Saturday 4, Sunday off. Lawns due today are mowed in order until the hours run out. Leftover hours go to landscaping jobs. A lawn left more than a week past due leaves the round.
- **Seasons** follow Sydney's calendar. Grass grows fastest in summer and spring; in winter lawns need mowing half as often. Spring brings the most enquiries; autumn brings leaf clean-ups; winter brings paver paths and pruning.
- **Quotes.** Each enquiry offers three prices: cheap (wins about 90%), fair (65%) and premium (35%), each with what it earns an hour. The customer replies the next day. Some landscaping jobs need a hedge trimmer or a trailer first.
- **Gear and help.** Self-propelled mower, leaf blower, hedge trimmer, trailer and ride-on. Casual workers cost $32 an hour for 37.5 hours, paid every Friday whether busy or not. "Pay yourself" takes drawings.
- **Books.** This month's income statement, cash in and out, and a balance sheet that always balances (assets = liabilities + equity). A negative bank balance becomes an overdraft with 1% interest a month.

All prices, wages and costs are made-up game examples, labelled as such on the page.

## Lessons it unlocks

Each lesson has one line, a "Why it matters" paragraph and one quick question. The first answer to each earns study XP like a practice question.

| Lesson | Unlocks when | Course link |
|---|---|---|
| You're a sole trader | Start | Business structures |
| Capital is what you put in | Start | Accounting equation |
| Fixed and variable costs | Day 4 | Cost behaviour |
| Earned isn't paid | First invoice on credit | Accrual accounting, receivables |
| Cash comes in | First invoice paid | Receivables to cash |
| Price and demand | First quote sent | Law of demand |
| You pay before you're paid | First job with materials | Working capital, cash flow |
| An asset, not an expense | First gear bought | Assets, depreciation |
| Depreciation isn't cash | First month end | Non-cash expenses |
| Out of hours | A lawn skipped for lack of hours | Capacity, opportunity cost |
| The marginal worker | First hire | Marginal cost and revenue |
| A late payer | An invoice goes past due | Receivables |
| A bad debt | An invoice is written off | Bad debts |
| Drawings aren't an expense | First drawings | Drawings and equity |
| In overdraft | Cash below zero | Liabilities, interest |
| Winter is slow | First winter | Seasonality, cash buffers |
| Time to think about GST | Revenue passes $75,000 | GST registration (points to the ATO for current rules) |

## Code

- `js/biz.js`: the whole business (one global, `Biz`). State is saved under `margin-biz-v1` on the device.
- `js/app.js`: the `#biz` route and the home card (`bizCard()`).
- `css/styles.css`: the block that starts "Green Lawn & Garden".
- `tests/smoke.js` runs 400 days and checks the balance sheet balances every day.

## More businesses that would fit

Not built yet. Each could reuse the same engine (round, quotes, gear, books, lessons):

1. **Pool cleaning round:** weekly service contracts, chemicals as inventory and cost of goods sold, a big summer peak.
2. **Window and gutter cleaning:** repeat customers, an autumn gutter rush, insurance for working at height as a fixed cost.
3. **Weekend coffee cart:** stock that spoils, a stall fee per market, weather changing demand, cost of goods sold per cup.
4. **Mobile dog wash van:** prices by dog size, bookings that fill a week, a van loan with interest.
5. **Bookkeeping for small businesses:** selling your hours, opportunity cost, and the GST threshold arriving sooner.

## Art prompt (optional, for ChatGPT)

The page works without art. To add a banner, paste this into ChatGPT:

```
Make one image for a phone study app called Margin. Style: an old engraved banknote, fine line engraving in faded regal green ink on aged cream paper, no text, no real money, no portraits, no seals.

Subject: a suburban Sydney front lawn being mowed in neat stripes, a small ute with a trailer at the kerb, a jacaranda tree, a low brick house. Calm morning light.

Size: 1200 x 600 pixels, landscape. Save it as a WebP file named banner.webp.

Save to GitHub repository woeman/margin, on a new branch named art/biz-banner, at the path art/biz/banner.webp. If you can't push to GitHub, give me the file to download with that exact name.
```

When it's saved, ask Claude to wire `art/biz/banner.webp` into the top of the `#biz` page.
