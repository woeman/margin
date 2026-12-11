# Review of quizzes.md (Grok's question bank)

Checked 11 December 2026. 120 questions in 12 topics, 10 each.

- **102 fine as written.**
- **18 changed.** 6 had a real problem (a second correct answer, an answer that is wrong for Australia, a duplicate, or stale RBA wording). 12 were clarity or explanation fixes.
- **None dropped.** The one duplicate was replaced with a new question.

The bank is not wired into the app yet.

## Real problems (fixed)

| Topic | Q | Problem | Fix |
|---|---|---|---|
| Consumer Choice | 4 | "The consumer **can**: A. Buy less of it" is also true, so two answers worked. | Asked where the consumer's best choice now sits; options are indifference curves only. |
| Exchange Rates | 7 | A falling AUD also raises export prices **in AUD** (iron ore is priced in USD), so B was also correct. | B is now "The price of Australian exports for foreign buyers" (this falls). |
| Exchange Rates | 10 | Said a current account deficit means Australia imports more than it exports. Wrong for Australia: the ABS reported a goods and services **surplus** alongside a current account **deficit** in 2025, because of income paid to foreign investors. | Answer now covers trade and income together; explanation says a trade surplus and current account deficit can happen at once. |
| Money and the RBA | 2 | Exact duplicate of Unemployment and Inflation Q7 (inflation target). | Replaced with "Who decides the cash rate?" (the RBA's Monetary Policy Board, since 2025). |
| Unemployment and Inflation | 7 | Explanation used the old wording "on average over time". | Now says 2 to 3 percent, aiming for the midpoint, 2.5 percent. |
| Money and the RBA | 7 | Called low inflation "the main goal". The RBA has two goals: price stability and full employment. | Asked "Which of these is a goal…"; explanation names both goals. |

## Clarity and explanation fixes

| Topic | Q | Change |
|---|---|---|
| Demand and Supply | 2 | Stem said the price rise was "a change in supply". Now says the heatwave changes supply. |
| Elasticity | 1 | Added "(ignore the minus sign)". |
| Elasticity | 9 | "Cut use a lot" replaced with numbers (10% price rise, 20% cut). |
| Consumer Choice | 6 | Budget line option now says "when spending all their income". |
| Costs of Production | 7 | "less and less extra meals" to "fewer and fewer extra meals". |
| Market Structures | 8 | Explanation said two firms dominate; now Coles and Woolworths plus Aldi. |
| GDP | 1 | Added "final" so it agrees with Q7 (double counting). |
| GDP | 5 | Explanation no longer implies imports reduce GDP just because they are subtracted. |
| GDP | 10 | Explanation also mentions mining investment. |
| Money and the RBA | 1 | "Sets the cash rate" to "sets a target for the cash rate". |
| Money and the RBA | 6 | Explanation now says buying bonds raises bond prices and lowers yields. |
| Interest Rates and Bonds | 7 | "Safe" to "low risk"; the price can still change. |

## Other notes

- **Answer letters:** 100 of the 120 answers are B. In the app this does not matter, because `bankQ` in `js/app.js` shuffles options. If the bank is printed or used in a live class quiz without shuffling, the letters need shuffling first.
- **Money and the RBA Q8** (people holding more cash slows money growth) uses the textbook money multiplier. Fine for first year; left as is.
- No question states a current cash rate, inflation figure or exchange rate, so none will go out of date that way.

Sources checked: RBA speech "Recent Refinements to the Dual Mandate and Navigating Back to Target" (March 2026) for the target, the two goals and the Monetary Policy Board; ABS media release "Australia records ninth straight current account deficit" for the June quarter 2025 trade surplus and current account deficit.
