# Margin UI and content review

12 December 2026 · [Live app](https://woeman.github.io/margin/) · [Main at 7f2d8c2](https://github.com/woeman/margin/tree/7f2d8c2bb1ab34f7f389ca95185b023170d3997c)

**Make the next study action obvious and keep the method beside the question.** The updated Week 8 CPI section shows how well this works. The formula and calculation now sit together. Finding them still means scrolling through more than four phone screens. A student preparing for Finance can follow the suggested week into Economics. An Accounting student can reasonably conclude their subject is missing.

Keep the engraved notes, green and cream inks, contrasting subject colours, big gold revision button, conversational questions and familiar Australian examples. The strongest moment is answering a question and immediately seeing why. Give reading, graphing and revision that same short feedback loop.

[Phone and laptop](#phone-and-laptop) · [Revision and progress](#revision-and-progress) · [Accounting](#accounting) · [Weekly edits](#weekly-edits) · [Week 8](#week-8) · [Ranked top 15](#ranked-top-15)

**Update during the audit.** [PR #25](https://github.com/woeman/margin/pull/25) landed after the first walkthrough. I checked the new Week 8 and 9 notes, the changed AD/AS graphs and all 35 newly illustrated answer figures across Economics Tutorials 9–11 on both layouts. The two requested Week 8 formats are now live. The examples below refine them and provide a pattern for the other lessons.

### What I checked

I used the live site first at **390 × 844** and then **1366 × 768** CSS pixels in a browser with a dark colour preference. These were viewport simulations. Heights below describe those renders, including the page chrome within the app. They will vary with fonts and device settings. This was a walkthrough and source review, without student research, hardware testing or a full accessibility certification.

- I opened each available section of all 22 lessons at each size. That gives 145 views per size across Notes, Tutorial, Practice, Try it, History, Recall and 13 Graph views. The weekly tables cover all 107 reading headings. There are 230 tutorial questions, including extension work, and 16 checklists plus six interactive Try it placements.
- I followed first visit and returning student flows, opened both subject views, all four revision sets, all 12 card sets, the mock exam and feedback, profile, target, extra resources, business activity, News, Timeline, Join, Settings and both Mise destinations. I sampled answers, misses, reveals, graph limits and return paths. I checked the question selection, progress and routing rules in source. I did not play every random permutation, simulate a real class, or test an entire week of resets.
- **Evidence** below distinguishes rendered behaviour from conclusions based on the code. All replacement teaching copy and changes to marking or coverage are proposals. Confirm examinable scope with the subject coordinator, especially Week 7. Margin describes its course material as a prototype.

## Phone and laptop

### Starting a study session

| Screen | What a student encounters | Smallest useful change |
|---|---|---|
| [Home](https://woeman.github.io/margin/#home), first visit | Get started and Straight to TL;DR mode stand out. A new student has to recognise the abbreviation. Practice exam is absent from this first version of the hero. Week 8 can look like an assigned week before set-up. | Keep both actions. Add “TL;DR · quick exam revision” and a visible Practice exam link. Mark the week as a suggestion until chosen. |
| [Quick start](https://woeman.github.io/margin/#home) | Choose Week 8 → Finance whole course → This week. On Saturday 12 December, the summary gave five days, i.e. Thursday 17 December. The revision link was Finance, but the recommended weekly reading was Unemployment and inflation. | Preview the exact date on each choice. Keep the existing date picker and “Not sure yet”. Use the selected subject for the weekly link, here [Risk and return](https://woeman.github.io/margin/#t-f8). Recheck Sunday, month ends and both Week 7 Economics units. |
| Quick start and Settings | The four progress segments are fixed even when a final skips the fourth question. One tap advances with no Back. Code uses fixed offsets of 5, 10, 14 and 30 days. An undated test loses its deck in the home recommendation. A blank exam date can produce a rolling 28-day countdown. An older saved date can survive a skip. | Show Back and the true step count. Store subject, test and date independently. Show “Date not set” or “Test passed · choose another” when appropriate. Let Settings edit the date currently driving Home. Show which exam a change affects before saving. |
| Returning home | The large gold button is easy to tap. The smaller Change control combines week and date. The level seal is a 44 px link with an accessible label, but looks like decoration. | Label the button with the chosen test, add “Me” beside the seal and keep Edit plan separate from Practice exam. Show a single Resume link with the last unit and section. |
| Home swipe cards | Week, Question, Target, Word and sometimes Focus share one slot. Only the active label is readable. A sliver of “Da…” and dots are poor directions. The dots have usable hit areas. | Retain swipe. Add short visible labels, current position and keyboard controls. Surface a due target or weak topic as a direct link above the carousel. Keep the last panel selected on return. |
| Daily question and word | The answer and explanation work. A first daily answer moved the weekly tally from 11/25 to 12/25. “Automatic stabilisers” took me to the top of Week 10. Both draws use a shared course pool. | Link to the exact definition, show subject and week, and offer “Another from my subject”. Make a cross-subject pick explicit. |
| Your subjects and More to study | At 390 px the subject heading was around 676 px down, and More around 1,117 px, closed after both notes. Six extra decks, Green Lawn & Garden and Mise are behind it. | Put Economics, Finance and Accounting in a compact labelled row above the artwork. Keep the two illustrated notes. Give More a preview such as “Ethics · business simulations” and remember when it was open. |
| [Economics](https://woeman.github.io/margin/#econ) and [Finance](https://woeman.github.io/margin/#fin) | Big picture connects a question to a week well. Its card links are at the far end. Switching to By week removes them. A lesson's Big question pill goes back to the saved view, sometimes By week, without finding that question. | Put Flashcards and Exam in the shared subject header. Open the matching Big picture question and return to the previous week position. Distinguish Week 7A and 7B. Give exam rows their own subject and deck. |

See [plan and home logic](https://github.com/woeman/margin/blob/7f2d8c2bb1ab34f7f389ca95185b023170d3997c/js/app.js#L64-L135) and [subject navigation](https://github.com/woeman/margin/blob/7f2d8c2bb1ab34f7f389ca95185b023170d3997c/js/app.js#L143-L158).

### Finding the lesson and staying in it

**Phone.** In [Week 8](https://woeman.github.io/margin/#t-e8), Notes, Graph and Tutorial started at x = 18, 130 and 244. Practice began at 379, leaving 11 px of its 130 px button. Try it, History and Recall started at 514, 624 and 751. The hidden scrollbar gives little indication that more exists. On a fresh [Practice link](https://woeman.github.io/margin/#t-e8-practice) the selected tab could still be outside the visible strip. Tapping a visible tab scrolls it into view. The code replaces the current history entry, so Back can leave the lesson.

Keep sticky **Notes**, **Practice** and **Sections** in view. Put all other named destinations in a labelled second row or menu, mark the current one and give Try it a plain description such as “Phone mission”. Bring a deep-linked tab into view on load. Preserve scroll position, current question and unfinished work on return. A student must be able to open a model answer, check the formula and resume without getting a new question.

**Laptop.** At 1366 px the main column stayed around 480 px wide, with about 443 px either side. Long text is readable but the same hidden controls persist. Week 8 Notes still occupied about 9,801 px. On wide screens, use roughly 900–960 px for the shell. Keep a comfortable reading column and use the remaining width for a sticky section list, current formula or live graph. Allow all tabs to wrap. Show the two subject notes side by side where they fit. The banknote look can stay intact.

| Lesson surface | Finding | Proposed behaviour |
|---|---|---|
| Notes | A square source image in a landscape crop and the header pushed “The five things to know” to about y = 792 in Week 8, under a dock starting near 764 at first load. The updated document was about 11,272 px, over 13 phone heights. | Start with the learning question and jump links. Keep a shallow engraving or move it under the first answer. Reuse the five points as links. A first-time reader should see a useful answer before scrolling. |
| Formulas and worked examples | In the first pass the CPI heading was 3,831 px from its example. After the update the heading is at y ≈ 3,692, the local formula at 3,767 and a new worked example at 3,871, only 179 px from the heading. The second example remains near 8,921. Only this unit has a dedicated worked-example section. Other units often have maths in prose or in a revealed tutorial answer. | Place each formula, a substitution, units, interpretation and one practice link together. Keep a linked summary for revision. Reuse the same content on Recall so the formula cannot drift. |
| Tutorial | Week 8 has 25 questions and about 6,510 px of scrolling. Finance Week 4 has 27 and about 5,967 px with answers closed. The model-answer reveal is worth keeping. | Show groups by skill and a question number index. Keep a student's open answer and position. Link back to the matching method. Label extension tasks once and collapse the group. |
| Practice | Immediate feedback helps. A lifetime score at the top looks like today's score. Practice can cycle through just two fixed questions in Finance Weeks 2 and 10. The extra tutorial panel correctly labels these as “2 more”. | Offer five-question sets where possible, show session and lifetime counts separately, use “2 available” for short banks and add more variants for those weeks. Explain one likely wrong choice and retry it later. |
| Try it | On Week 2 I ticked a step, opened Notes and returned to an empty checklist. Standard checks are 32 × 32, each named “Mark done”, with no programmatic checked state. | Use labelled native checkboxes with a tappable whole row and a 44 px design target. Save by unit and step. Include a sample data option for tasks requiring a bank, news article or outside website. |
| History | The chronological stories and links to the wider timeline add context. A name and year are weak clues when a student returns from an exam question. | Lead each item with the relevant idea, then person and date. End with “Use this in…” linking to a specific example. Keep background detail expandable. |
| Recall | Test me blurs much of the A5 sheet. The reveal is tied to clicks on text. A blurred formula leaves very little prompt and CSS blur alone does not reliably conceal an answer from assistive technology. | Keep each cue visible, for example “What goes under the unemployment figure?” Use focusable Show answer buttons with expanded state and hidden answer content. Keep Show all and printable A5. |

I found no widespread horizontal page overflow across the lesson views. The most important clipping was **inside** the tab strip and individual drawings. The fixed dock generally left enough room to reach the last control after scrolling. An XP notification briefly covered part of Next even though taps could pass through it. Reserve space for a short inline status and combine simultaneous XP and badge messages.

### Colour, reach and focus

- **Dark theme.** The cream week text and completed ticks on pale green and teal have calculated contrast of about 1.55:1 and 1.60:1 respectively. The corresponding light-theme week labels are much clearer. In the mock header the muted grey-green week text against the gold gradient falls to roughly 1.3–1.5:1 at the stops. Use dark ink such as `#122016` on these light fills. Keep the engraving behind quiet areas. Recheck against the rendered pattern.
- **Interaction.** Aim for 44 × 44 CSS px on frequent controls. This is a design goal. WCAG 2.2 AA uses a 24 px minimum with exceptions, including spacing. The crowded timeline dots are a stronger problem than a separated 32 px check. Check normal text at 4.5:1, large text at 3:1 and visible focus in both themes.
- **Acceptance test.** At both widths and 200% zoom, use only Tab, Shift+Tab, Enter, Space and arrows to move through setup, a lesson, a graph and a quiz. Keep focus visible above the dock, announce changed results once and return focus to the opener after closing a sheet. Repeat with large phone text and reduced motion before shipping.

[Lesson rendering](https://github.com/woeman/margin/blob/7f2d8c2bb1ab34f7f389ca95185b023170d3997c/js/app.js#L151-L173) · [Styles](https://github.com/woeman/margin/blob/7f2d8c2bb1ab34f7f389ca95185b023170d3997c/css/styles.css) · [WCAG contrast](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html) · [WCAG target sizing](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html)

## Revision and progress

### Flashcards

**Reproducible stop.** Open [Micro quick-fire](https://woeman.github.io/margin/#cards-micro2), leave extensions off, choose Week 1 Scarcity and tap **Start 0 cards**. Nothing opens. The only matching card is number 71, marked as an extension. The filter is built before the extension exclusion and the [card renderer](https://github.com/woeman/margin/blob/7f2d8c2bb1ab34f7f389ca95185b023170d3997c/js/app.js#L221-L235) then reads a topic from a missing card. Add core cards. Derive counts from the active pool, disable an empty start and offer “Include 1 extension” or “All micro”. Test every filter with extensions on and off, including after changing the checkbox.

I opened the following sets. Counts come from the [card banks](https://github.com/woeman/margin/blob/7f2d8c2bb1ab34f7f389ca95185b023170d3997c/js/content.js). **Core / total** explains why a button can promise 80 cards and the next screen offer 62.

| Subject | Explained cards | Quick-fire | Other | Editorial action |
|---|---|---|---|---|
| Micro | [68 / 80](https://woeman.github.io/margin/#cards-micro) | [70 / 84](https://woeman.github.io/margin/#cards-micro2) | — | Fix the Week 1 filter. Flag Week 7 externalities separately from the mid-session set. |
| Macro | [62 / 80](https://woeman.github.io/margin/#cards) | [88 / 104](https://woeman.github.io/margin/#cards-macro2) | — | Use the same Week 8 definitions as the mission. Pair a classification card with a calculation. |
| Finance | [62 / 82](https://woeman.github.io/margin/#cards-fin) | [89 / 101](https://woeman.github.io/margin/#cards-fin2) | — | Neither set has Week 9 tags. Quick-fire also lacks Weeks 5 and 8. Add two-way AUD conversions, monthly EAR and weighted returns, or label gaps. |
| Accounting | [67 / 80](https://woeman.github.io/margin/#cards-acct) | [114 / 116](https://woeman.github.io/margin/#cards-acct2) | [30 journals](https://woeman.github.io/margin/#cards-je) | Quick-fire skips bank reconciliation. Put an entry attempt between explanation and speed practice. |
| Business ethics | [50 / 60](https://woeman.github.io/margin/#cards-ethics) | [89 / 90](https://woeman.github.io/margin/#cards-ethics2) | [20 cases](https://woeman.github.io/margin/#cards-cases) | Map differing topic names across sets. Give each case three prompts covering who is affected, the principle and the next action. |

**Keep** the speak-before-flipping cue, first-try result and second chance. On the first Ethics case, “Not yet” moved 1 of 20 to 2 of 21. Repeated misses can grow the queue indefinitely. Say “2 of 20 · 1 retry”, offer a five- or ten-card round, save the queue and give a Finish for now option. Show the number of distinct cards separately from reviews. Bring long cases back to the newly revealed answer with focus. On completion, offer a specific next exercise.

### TL;DR mode and practice exams

| Student task | Finding | Fix and check |
|---|---|---|
| [Choose revision](https://woeman.github.io/margin/#crash) | Economics mid-session covers five units, final five, Finance time value of money two and Finance whole course eleven. Externalities appears in Micro flashcards but neither Economics exam set. Accounting has no exam path. | Show a topic preview, time estimate and scope beside each set. Verify the Week 7 exclusion before changing it. Give Accounting a clearly labelled card round. |
| [Take a quick check](https://woeman.github.io/margin/#crash-ftvm) | Each topic always uses its first fixed multiple-choice question. Skipping both Finance checks gave 0/2, yet completed the weekly deck, unlocked Calm and ready and triggered the 30 XP completion award. | Separate “Read 2”, “Attempted 0” and “Correct 0”. Let students read freely, then resume missed checks. Reserve checked completion for attempting each one, rotate questions and test all-skip, partial and all-wrong runs. |
| [Choose 10 or 20](https://woeman.github.io/margin/#mock) | The prompt promises every topic. Source cycles through the ordered list **before** shuffling. For 10 questions in Finance whole course, Weeks 1–10 always appear and Week 11 never does. With 20, Weeks 1–9 get two each, Weeks 10–11 one each. | Offer 11 or 22 for full coverage, or label a 10-question sample and rotate omissions. In 20, assign one per topic then randomise the remaining nine. Verify topic counts before shuffling and show “not tested” in results. |
| Sit a paper | One prompt per screen and immediate workings are effective for guided practice. A small fixed bank can repeat. The best mark is stored per deck regardless of length. | Tell students whether feedback is immediate. Offer an exam rehearsal with feedback at the end. Display length, attempts and most recent result with the best. Distinguish the XP bonus for beating the best across all papers from a new best in one deck. Avoid inferring readiness from repeated items. |
| Leave and return | The Exams button warns that answers will not be scored, yet the app saves per-topic attempts and XP on each answer. The dock and browser Back can bypass that warning. The attempt has no resumable route. | Save question order, answers and position. Offer Resume or End attempt on all exits. Explain “Your practice answers count. A final exam score is saved when you finish.” Test at question 3, after a reload and after Play. |
| Find weakest topics | A 10-question time value of money run showed 0/5 in Week 4 and 1/5 in Week 5. “Go over these first” lists this paper's topics below 75% and opens Notes. Home's Focus next uses the lowest three lifetime topic scores below 75% with at least three attempts and opens Practice. It is hidden until eligible. | Label the lists “This paper” and “Across practice and exams”. Show the denominator and flag a one-question result as limited evidence. Show each missed prompt, chosen answer, worked correction, then **Retry this skill**. Link the same view from Me. Give new students “Answer three questions in a topic to see your focus list”. |

[Revision and mock selection](https://github.com/woeman/margin/blob/7f2d8c2bb1ab34f7f389ca95185b023170d3997c/js/app.js#L240-L275) · [Home ranking](https://github.com/woeman/margin/blob/7f2d8c2bb1ab34f7f389ca95185b023170d3997c/js/app.js#L59-L60) · [Question generation](https://github.com/woeman/margin/blob/7f2d8c2bb1ab34f7f389ca95185b023170d3997c/js/questions.js)

### [Me](https://woeman.github.io/margin/#me), weekly target and Settings

- **Progress first.** The 3,703 px phone profile shows the certificate, name/check code and competition instructions before the study figures. Keep the level seal and clear distance to the next level. At 83 XP the remaining 17 was easy to understand. Surface the next action, weekly count and recent mistakes alongside it. Collapse lecturer tools, earned badges and detailed rules. Keep the on-device storage warning visible near the name.
- **What progress means.** Level thresholds start at 100, 300 and 600 XP after level 1. Show the current threshold on the bar. The 18 badges mix study actions and outcomes. Put the closest two in view, retain criteria after an award and distinguish earned mastery (at least 10 answers and 80% correct at award time) from recent performance. A past award can coexist with a current weak topic. Give accuracy a numerator, denominator and included activities.
- **Make the target actionable.** The week runs Monday to Sunday in Sydney. Answer 25 questions, review 40 cards and complete one TL;DR deck for 75 XP. Saturday's “2 days left” counts today. “Ends Sunday night · Sydney time” is clearer. The three links currently lead to Economics, Macro cards and the generic deck list, even for Finance. Use the chosen subject and next eligible activity. Let an Accounting student fulfil an equivalent target using their resources.
- **Make the count predictable.** The first daily answer and attempted TL;DR checks count. Card retries count as reviews even when the 120 daily card XP cap is reached. The 14-question statistics mission did not increment the question target. Show what counts before starting. Count each scored mission response once or clearly explain the exclusion. Keep Home and Me in sync after an answer and a level change.
- **Settings and reset.** Week, exam and News changes save immediately. Say “Saved on this device”. Spell out the separate effects of clearing topic practice and resetting XP, streaks and badges. The Settings action clears topic attempts while keeping mock and mission bests. Name the affected data in the confirmation and give Cancel equal prominence. Keep the existing second confirmation. These effects were checked in code without erasing progress.

[Profile and Settings](https://github.com/woeman/margin/blob/7f2d8c2bb1ab34f7f389ca95185b023170d3997c/js/app.js#L280-L320) · [XP, weekly counters and awards](https://github.com/woeman/margin/blob/7f2d8c2bb1ab34f7f389ca95185b023170d3997c/js/xp.js)

### Other routes a student can reach

| Route | Observation | Change |
|---|---|---|
| [News](https://woeman.github.io/margin/#news) | The 11 story pages connect examples to lessons. Students can filter by subject or turn News off, yet Week 2 still asks them to open News. | Show publication and data dates, keep the filter and scroll position on return, link to the exact method and provide an offline scenario if hidden. Use “Why it matters” on Finance stories. |
| [Timeline](https://woeman.github.io/margin/#timeline) | About 16,503 px tall on phone. The filter row crept past the right edge, with document width about 393 px. Several 16 px markers overlap. The two 1962 buttons for Buchanan and Tullock and Mundell/Fleming shared x ≈ 301. | Wrap filters, combine coincident years into a named chooser, and offer a searchable list with decade jumps. Verify both 1962 entries by touch and keyboard. |
| [Join](https://woeman.github.io/margin/#join) | Scanner, room 4821, waiting room and first question simulate a live class. The later lecturer and leaderboard states are in the demo code. A student may wait for a real lecturer or assume answers were sent. | Keep “Practice room · simulated class” through scan, wait, question and results. Identify sample names and scores. Keep manual entry and add a clear exit. The demo lobby says 24, yet the final board constructs 12 sample names plus the student. Use a consistent count. |
| [Play](https://woeman.github.io/mise/#play) and [Mise in More](https://woeman.github.io/mise/#sam) | Both links opened successfully. Play enters the Mise hub with a way back to Margin. The other opens the restaurant experience directly. Same-tab departure can discard an active task. | Label “Play · opens Mise” and “Go to restaurants”. Save study progress before departure. Provide a clear way back to the exact lesson or paper. The different destinations are useful if named. |
| More to study | The extra subjects, two simulations and “answers only” decks sit in a single expansion. Returning from extras often means finding it again. | Group study materials by subject, then simulations. Explain “quick-fire” with “short answers, fewer examples”. Preserve the expanded group on return. |

## Accounting

The live [course map](https://github.com/woeman/margin/blob/7f2d8c2bb1ab34f7f389ca95185b023170d3997c/js/content.js#L4-L10) defines weekly Economics and Finance units. Accounting has a real bank of cards, journals and the sole-trader activity. It has no numbered weekly notes, dedicated mock or TL;DR deck here. The sequence below follows its topic filters. It does not assign invented teaching weeks.

| Existing topic | Best next teaching format |
|---|---|
| Accounting equation | Use three running balances. Put owner investment, a loan and an equipment purchase on separate rows. Recheck assets = liabilities + equity after each. |
| Recording and ledger | Give a debit/credit increase guide by account class, then show journal → ledger balances → trial balance. Include one balanced entry posted to the wrong account. |
| Financial statements | Match each report to the question it answers and “at a date” or “over a period”. Link profit to closing equity and show a credit sale before cash collection. |
| Accruals | Use a short timeline for cash, delivery and recognition. Pair a prepaid cost with an outstanding expense and write the adjustment. |
| Depreciation | Show (cost − residual value) ÷ useful life, then opening carrying value, expense and closing value. Separate accumulated depreciation from cash. |
| Inventory | Work through units bought, units sold and units left. Show the sales and cost entries separately. Reconcile opening inventory + purchases − closing inventory to cost of sales in the simple case. |
| GST | Split inclusive, tax and net amounts. State registration and credit assumptions. Use side-by-side purchase and sale entries. |
| Bank reconciliation | Start with bank and cash-ledger balances. Sort timing differences from missing book entries. Update each side and check the adjusted balances agree. Add quick-fire practice here. |
| Ratios | Put formula, units, prior result and one cautious interpretation on each card. Use a current ratio example before a margin measured in per cent. |

#### Student example · [Journal entry 27](https://woeman.github.io/margin/#cards-je)

River Books buys office supplies on credit for \$110, including \$10 GST. Assume it can claim the full GST credit and records unused supplies as an asset. **Which account changes today if cash stays the same?**

| Account | Debit | Credit |
|---|---:|---:|
| Supplies | \$100 | — |
| GST receivable | \$10 | — |
| Accounts payable | — | \$110 |
| **Total** | **\$110** | **\$110** |

Supplies cost \$110 − \$10 = \$100. Both supplies and the GST credit increase assets. River Books owes the supplier \$110, so accounts payable increases. No money has left the bank.

**Try it.** River Books pays the supplier next week. Which two accounts change?

**Check.** Debit accounts payable \$110 and credit cash \$110. The debt is cleared. Recording supplies again would double the purchase.

**[Green Lawn & Garden](https://woeman.github.io/margin/#biz).** The opening books are a useful second example. Cash \$1,370 + equipment \$350 = assets \$1,720. With no liabilities, the owner's \$2,000 less \$280 expense also gives \$1,720. Ask students to explain why cash and profit differ, then jump to the entry behind the expense. The five activity labels were around y = 1,099 in the opening phone view. Put a compact selector including Books above the first long panel and keep the balance equation visible as the business changes.

## Weekly edits

[1](#week-1) · [2](#week-2) · [3](#week-3) · [4](#week-4) · [5](#week-5) · [6](#week-6) · [7](#week-7) · [8](#week-8) · [9](#week-9) · [10](#week-10) · [11](#week-11) · [12](#week-12) · [13](#week-13)

**Reading key.** Each table follows the actual Notes headings in order and specifies where lists, tables, steps or a formula would help. Each student example is proposed replacement copy. The activity line after each example covers the associated graph where present, tutorial, practice or phone task. Week 6 Economics and Weeks 12–13 are presently revision links. The review activities there are suggestions.

**Use one small lesson pattern.** Ask an everyday question. Give the rule or formula in a bordered cream panel. Put a short worked answer immediately below it. Explain what the result means in one sentence. Let the student try one change before moving on. Use numbered steps for procedures, bullets for categories and two or three columns for comparisons. On a narrow screen, stack wide tables as labelled rows. Keep a short paragraph when it tells a single story.

**Reuse what now works.** The [new renderer](https://github.com/woeman/margin/blob/7f2d8c2bb1ab34f7f389ca95185b023170d3997c/js/app.js#L327-L355) already supports a formula box, example, bullet list, closing text and figures. Keep those building blocks. For the new Economics 8–11 captions, use “Price level rises. Firms may hire more as output grows.” A one-off change in the price level does not establish that inflation accelerated. Separate what students can read off a graph from assumptions about the labour market.

**Across all weeks.** Turn each of the five takeaways into one retrieval prompt. Reuse the 43 formula entries at the point of use and on Recall. Expand symbols on first use, label the period, show negatives clearly and round only the final result. Distinguish per cent from percentage points. Keep the 138 term entries as tappable definitions. Explain informal phrases such as “running hot” in exam language. Keep history and related news optional. For every graph, provide the starting values, what to change, the expected result in words and Reset. A short values table should carry the same information as colour and motion.

[Teaching material](https://github.com/woeman/margin/blob/7f2d8c2bb1ab34f7f389ca95185b023170d3997c/js/content.js) · [Graphs](https://github.com/woeman/margin/blob/7f2d8c2bb1ab34f7f389ca95185b023170d3997c/js/app.js#L323-L465) · [Phone activities](https://github.com/woeman/margin/blob/7f2d8c2bb1ab34f7f389ca95185b023170d3997c/js/app.js#L468-L521)

## Week 1

### Economics · [Scarcity, choice and the PPF](https://woeman.github.io/margin/#t-e1)

| Current note | Restructure here |
|---|---|
| The problem every economy has | Keep one sentence on scarcity. Follow it with a three-row choice table for a student, business and government, each with a scarce resource and a trade-off. |
| The real cost of anything | Separate explicit costs from the best alternative forgone. Show hours × pay, then include only extra travel costs. Avoid counting the same time twice. |
| The PPF in one picture | Label on, inside and outside the production possibilities frontier (PPF) next to the graph. Give one feasible move and compute units forgone per unit gained. |
| Why the curve bows out | Compare two successive 10-tonne moves in a table. Show increasing opportunity cost, then distinguish movement, idle resources and a shift in capacity. |
| Why trade makes both sides richer | Put output per hour and cost per cake together. Separate absolute and comparative advantage and show a trade price between the two costs. |

#### Student example · Who should bake the cakes?

**Opportunity cost of one cake = pizzas given up ÷ cakes gained.** Each person has one hour and can spend it all on either product.

| Person | One hour makes | Cost of one cake |
|---|---|---|
| Mia | 12 pizzas or 6 cakes | 12 ÷ 6 = 2 pizzas |
| Leo | 4 pizzas or 4 cakes | 4 ÷ 4 = 1 pizza |

Mia makes more of either product in an hour. She has **absolute advantage** in both. Leo gives up fewer pizzas per cake. He has **comparative advantage** in cakes.

If Leo trades two cakes for three pizzas, he gets three pizzas for work that would have made two. Mia gives up three pizzas for cakes that would have cost her four. Each gains the equivalent of one pizza.

**Use it in the app.** Link Tutorial 4 to this calculation. On the wheat/apps graph show the change in apps beside each step. In the lecture calculator, \$28 × 3 hours with −\$100 other costs returned −\$16 and a negative drink count. Reject negative expenses and label any savings separately. [Graph](https://woeman.github.io/margin/#t-e1-graph) · [Tutorial · 4](https://woeman.github.io/margin/#t-e1-tut) · [Practice](https://woeman.github.io/margin/#t-e1-practice) · [Try it](https://woeman.github.io/margin/#t-e1-try)

### Finance · [The Australian financial system](https://woeman.github.io/margin/#t-f1)

| Current note | Restructure here |
|---|---|
| Why we need a financial system | Start with a saver and a business. Show spare cash, need for funds, payment today and future claim. |
| Two routes | Use parallel arrows for direct and indirect finance, then ask who owes the saver money. Keep the broker in the direct route. |
| What banks really do | Compare size, maturity, liquidity and risk before and after intermediation. Explain what risk stays with the bank. |
| Markets by type | Use two separate decisions. New issue or resale determines primary or secondary. Instrument and maturity determine money or capital market. |

#### Student example · Where does my \$500 go?

| Route | What happens | Who owes me? |
|---|---|---|
| Direct finance | I buy a new \$500 bond from a company through a broker. | The company promises to repay me. |
| Indirect finance | I deposit \$500 with a bank. The bank makes loans to businesses. | The bank owes me my deposit. The business owes the bank. |

**Check.** I sell my bond to another investor tomorrow. Who gets the sale money?

I do. This is a **secondary market** trade. The company raised funds when it first sold the bond in the primary market.

**Use it in the app.** Label each direction in the flow drawing with money or claim. Ask the student to trace the \$500 before Tutorial 1. Give Try it a sample deposit, loan and insurance policy. A person can borrow and save at once, and a premium buys cover. [Graph](https://woeman.github.io/margin/#t-f1-graph) · [Tutorial · 3](https://woeman.github.io/margin/#t-f1-tut) · [Practice](https://woeman.github.io/margin/#t-f1-practice) · [Try it](https://woeman.github.io/margin/#t-f1-try)

## Week 2

### Economics · [Supply and demand](https://woeman.github.io/margin/#t-e2)

| Current note | Restructure here |
|---|---|
| Demand: what buyers want | Split own-price movement from a shift. List income, related prices, tastes, expectations and buyer numbers with one direction example each. State whether the good is normal or inferior. |
| Supply: what sellers will sell | Mirror the demand layout. Show higher price along the curve, then costs, technology, seller numbers and weather as shifters. |
| Where they meet | Add shortage, equilibrium and surplus rows showing quantity demanded versus supplied and pressure on price. Work Qd = Qs from Tutorial 5. |
| The four-step method | Replace inline numbering with four labelled steps and a second case where two curves shift and one outcome is uncertain. |

#### Student example · A cyclone hits banana farms

1. **Which curve?** Farms lose fruit. Sellers have fewer bananas at each price, so supply changes.
2. **Which way?** Shift supply left. Leave demand where it is.
3. **Where is the new equilibrium?** Mark where the new supply curve crosses demand. It is higher and further left.
4. **What changes?** The price rises and fewer bananas are sold.

At the higher price, buyers move along their existing demand curve. Their preferences have stayed the same.

**Check with numbers.** In a separate market, quantity demanded is 100 − 2P and quantity supplied is 20 + 2P. Equate them. Then 80 = 4P, so P = \$20. Both sides give 60 units at that price.

**Use it in the app.** Set the graph's supply control left and mark the two crossings. Group Tutorials 1–5 as core, then sort 6–16 into shift and movement practice. In the shopping mission ask for evidence of a cause. A sale sticker alone cannot identify a curve shift. [Graph](https://woeman.github.io/margin/#t-e2-graph) · [Tutorial · 16](https://woeman.github.io/margin/#t-e2-tut) · [Practice](https://woeman.github.io/margin/#t-e2-practice) · [Try it](https://woeman.github.io/margin/#t-e2-try)

### Finance · [Financial institutions](https://woeman.github.io/margin/#t-f2)

| Current note | Restructure here |
|---|---|
| Banks and other ADIs | Define authorised deposit-taking institution (ADI) once. Compare bank, credit union and building society. Separate brand, legal institution and deposit protection. |
| Contractual savings institutions | Use a timeline of contributions now and payouts later. Compare super funds and life insurers by obligation and investment horizon. |
| Insurers | Turn pooling into a small premiums and claims calculation. Contrast general cover with life and disability cover. |
| Non-banks and fintech | Use columns for service, funding and oversight. Replace the generalisation about lighter rules with a dated buy now, pay later example and ASIC link. |

#### Student example · How can a small premium cover a large repair?

1. **Pool the money.** In a simplified year, 100 drivers each pay \$200. The insurer collects \$20,000.
2. **Pay claims.** Four drivers each make an approved \$4,000 claim. Payments total \$16,000.
3. **Check the balance.** \$20,000 − \$16,000 = \$4,000 before other costs.

This is **risk pooling**. Each driver pays a known premium to share the risk of a much larger bill. Claims vary each year. The \$4,000 left here still has to cover costs.

**Try it.** Six claims of \$4,000 would cost \$24,000, which is \$4,000 more than this year's premiums.

**Use it in the app.** Add a third scenario to the two fixed Practice questions. Replace the personal myGov task with two fictional fund summaries. Move the unconditional departure claim out of the steps and use the eligibility check in Week 11. [Tutorial · 2](https://woeman.github.io/margin/#t-f2-tut) · [Practice](https://woeman.github.io/margin/#t-f2-practice) · [Try it](https://woeman.github.io/margin/#t-f2-try)

## Week 3

### Economics · [Elasticity](https://woeman.github.io/margin/#t-e3)

| Current note | Restructure here |
|---|---|
| What elasticity measures | Define price elasticity of demand (PED) as responsiveness. Use a magnitude scale below, equal to and above 1. Qualify the examples by market and time horizon. |
| Working it out | Box the midpoint percentage formula with × 100. Show signed changes, then take the magnitude for classification. Keep numerator and denominator labelled. |
| The revenue rule | Give price rises and cuts in a compact table against elastic, unit elastic and inelastic demand. Separate revenue from profit. Link the midpoint to the revenue peak for linear demand. |
| What makes demand elastic | Make a checklist of alternatives, necessity, budget share, time and market definition. Pair brand versus category and today versus next year. |
| Other elasticities | Separate income, cross-price and supply elasticity. For each give the variable that changes, the quantity responding and the sign or size to interpret. |

#### Student example · Should the tea stall charge \$7?

> **Midpoint percentage change = change ÷ average of the two values × 100.**
>
> **PED magnitude = absolute percentage change in quantity demanded ÷ absolute percentage change in price.**

Price rises from \$6 to \$7. Daily sales fall from 220 to 180 cups.

1. Quantity changes by −40 cups. Average sales are 200. The change is −40 ÷ 200 × 100 = −20%.
2. Price changes by \$1. Average price is \$6.50. The change is 1 ÷ 6.50 × 100 ≈ 15.38%.
3. PED magnitude is 20 ÷ 15.38 ≈ **1.30**. Demand is elastic over this range.
4. Revenue falls from \$6 × 220 = \$1,320 to \$7 × 180 = \$1,260.

The price rise costs the stall \$60 in daily revenue. To judge profit, we would also need its costs.

**Use it in the app.** At \$7, Notes sells 180 cups, Graph 60 (\$420) and Try it 120 (\$840). Align the demand schedules or label three different stalls. Move the \$95 rectangle label inside the chart at \$0.50. Tutorial 8 uses +15% and −15% from starting values. These give a simple ratio of 1, but midpoint PED ≈ 1.16 and revenue changes by 1.15 × 0.85 − 1 = −2.25%. Name the method or replace the numbers. [Graph](https://woeman.github.io/margin/#t-e3-graph) · [Tutorial · 8](https://woeman.github.io/margin/#t-e3-tut) · [Practice](https://woeman.github.io/margin/#t-e3-practice) · [Try it](https://woeman.github.io/margin/#t-e3-try)

### Finance · [Interest rates and the RBA](https://woeman.github.io/margin/#t-f3)

| Current note | Restructure here |
|---|---|
| The price of money | Pair saver and borrower examples on the same principal and period. Define per annum and separate an interest rate from dollar interest. |
| Real and nominal | Place approximate and exact real rates together. Distinguish expected inflation at signing from actual inflation afterwards. |
| The RBA and the cash rate | Draw the path from policy target to overnight market to retail rates. Label a 0.25 percentage point change and allow for incomplete pass-through. |
| Why rates differ | Group term, default and liquidity risk. Use two small yield-curve descriptions and keep an inversion a signal with uncertainty. |

#### Student example · Did my savings buy more?

> **Approximate real rate = nominal rate − inflation.**
>
> **Exact real rate = (1 + nominal rate) ÷ (1 + inflation) − 1.** Enter both rates as decimals.

A deposit earns 4.5% over a year. Prices rise 3.2% over the same year.

- The quick estimate is 4.5% − 3.2% = **1.3%**.
- Using the exact formula gives 1.045 ÷ 1.032 − 1 ≈ 0.0126, or **1.26%**.

Before tax and fees, the savings buy about 1.26% more. If the quoted rate rose from 4.50% to 4.75%, the rise would be **0.25 percentage points**.

**Use it in the app.** Use Tutorial 1 as the short check. In the phone comparison capture the date, rate type and conditions. A lending rate minus a deposit rate is a spread. Funding costs, losses and expenses also matter. [Tutorial · 7](https://woeman.github.io/margin/#t-f3-tut) · [Practice](https://woeman.github.io/margin/#t-f3-practice) · [Try it](https://woeman.github.io/margin/#t-f3-try)

## Week 4

### Economics · [Markets, surplus and government](https://woeman.github.io/margin/#t-e4)

| Current note | Restructure here |
|---|---|
| Who gains from a sale | Use one receipt with maximum willingness to pay, price, minimum acceptable price and both individual surpluses. Add the market triangle only after that. |
| Why equilibrium is efficient | Show gains from the last efficient trade. Give a separate distribution question and state competitive assumptions, including no spillovers. |
| Price ceilings and floors | Compare maximum versus minimum, where each binds, quantity traded, shortage or surplus. Include a non-binding control. |
| Taxes and deadweight loss | Number the tax wedge, new quantity, tax revenue, lost trades and incidence. Give the linear triangle rule with units. Add the subsidy mirror case needed for Tutorial 15. |

#### Student example · Where did the \$6 gain come from?

You would pay up to \$10 for a cinema ticket. A cinema would accept \$4. You pay \$7.

| Measure | Calculation | Gain |
|---|---|---:|
| Consumer surplus | Maximum you would pay − price = \$10 − \$7 | \$3 |
| Producer surplus | Price − minimum the cinema accepts = \$7 − \$4 | \$3 |
| Total surplus | Add both gains | **\$6** |

**Try it.** The same ticket sells for \$8. You gain \$2 and the cinema gains \$4. The split changes. The total gain from this trade is still \$6.

**Use it in the app.** Give the tax graph two direct labels for buyer price and seller receipt and a key for each shaded area. Group Tutorials 5–8, 9–12 and 13–17 by surplus, price controls and tax/subsidy. Offer a fictional equilibrium for the price-control mission so students can tell whether it binds. [Graph](https://woeman.github.io/margin/#t-e4-graph) · [Tutorial · 17](https://woeman.github.io/margin/#t-e4-tut) · [Practice](https://woeman.github.io/margin/#t-e4-practice) · [Try it](https://woeman.github.io/margin/#t-e4-try)

### Finance · [Time value of money: simple and compound](https://woeman.github.io/margin/#t-f4)

| Current note | Restructure here |
|---|---|
| Why time matters | Begin with a now-to-later timeline. Choose future value (FV) for a future balance, present value (PV) for today's deposit and interest for earnings alone. |
| Simple interest | Put I = P × r × t above a worked line. Split interest from the total repayment P + I. Match time and rate units. |
| Compound interest | Use the same deposit as the simple case. Show opening balance, interest and closing balance year by year. |
| Present value | Reverse the timeline. Put PV = FV ÷ (1 + r)ⁿ beside the car-deposit calculation, then check by compounding forward. |
| Rule of 72 | Display 72 ÷ annual percentage rate as a quick estimate. Show 6 here and 0.06 in the compound formula. Label the estimate approximate. |

#### Student example · Two ways to earn 6%

Deposit \$5,000 for three years. No extra deposits or withdrawals. The annual rate is 6%, or 0.06.

> **Simple balance = starting amount × (1 + rate × years).**  
> \$5,000 × (1 + 0.06 × 3) = **\$5,900**.
>
> **Compound balance = starting amount × (1 + rate)ⁿ**, where n is the number of years at annual compounding.  
> \$5,000 × 1.06³ = **\$5,955.08**.

| Year | Interest that year, compounded | Closing balance |
|---|---:|---:|
| 1 | \$300.00 | \$5,300.00 |
| 2 | \$318.00 | \$5,618.00 |
| 3 | \$337.08 | \$5,955.08 |

The extra \$55.08 comes from earning interest on earlier interest. **Check.** With simple interest the earnings alone are \$900. The other \$5,000 was yours at the start.

**Use it in the app.** Add a three-year graph preset matching the notes. Index Tutorials 1–4 core, 5–8 simple, 9–15 compound and comparisons, 16–18 PV, 19 repayment and 20–27 concepts. The shared goal planner asks students to solve for time and rate before Week 5. Start with a balance or deposit task. [Graph](https://woeman.github.io/margin/#t-f4-graph) · [Tutorial · 27](https://woeman.github.io/margin/#t-f4-tut) · [Practice](https://woeman.github.io/margin/#t-f4-practice) · [Try it](https://woeman.github.io/margin/#t-f4-try)

## Week 5

### Economics · [Firms and market power](https://woeman.github.io/margin/#t-e5)

| Current note | Restructure here |
|---|---|
| Costs | Build a bakery cost table from fixed and variable cost to total, marginal and average costs. Add AFC = FC/Q, AVC = VC/Q and ATC = TC/Q for Q above zero, a shutdown check and long-run economies of scale for Tutorials 5–10. |
| The golden rule: MR = MC | Use three cases for marginal revenue (MR) above, equal to or below marginal cost (MC). Explain a crossing from above, feasible output and the separate decision to operate. Avoid a universal equality for whole units. |
| From many sellers to one | Compare perfect competition, monopolistic competition, oligopoly and monopoly by number of sellers, product differences, barriers and price control. |
| Why a monopoly makes less | Number the steps from demand to MR, quantity, price and lost trades. Mark the competitive benchmark separately. |
| Oligopoly and game theory | Draw the two-by-two payoff matrix with the student's payoff first. Highlight each best response. Compare a single round with the repeated phone game. |

#### Student example · What price should the only seller charge?

> **Demand gives price. MR = MC gives the candidate output.** In this continuous model, price P = 20 − Q, marginal revenue = 20 − 2Q and marginal cost = 2 + 0.5Q.

1. Set 20 − 2Q = 2 + 0.5Q.
2. Rearrange to 18 = 2.5Q. Divide by 2.5 to get **Q = 7.2**.
3. Check the crossing. MR and MC both equal \$5.60. Beyond this point extra cost exceeds extra revenue.
4. Read the price from demand. P = 20 − 7.2 = **\$12.80**.

The seller charges \$12.80 per unit. The \$5.60 figure tells us about the next small change in output.

**Check.** A competitive firm taking the market price as given compares price with MC. In the short run, if price is below minimum average variable cost, it shuts down.

**Use it in the app.** The Graph slider steps by 0.5. At 7.0 it shows \$6.00 versus \$5.50 and calls profit at its peak, yet the stated 7.2 cannot be selected. Use 0.1 steps or snap to the crossing, derive readouts from Q and show negative MR for Q above 10 or constrain the range. In Price war show the last payoff pair and explain the rival's copying rule after play. [Graph](https://woeman.github.io/margin/#t-e5-graph) · [Tutorial · 14](https://woeman.github.io/margin/#t-e5-tut) · [Practice](https://woeman.github.io/margin/#t-e5-practice) · [Try it](https://woeman.github.io/margin/#t-e5-try)

### Finance · [Compounding frequency, APR and EAR](https://woeman.github.io/margin/#t-f5)

| Current note | Restructure here |
|---|---|
| More often, more interest | Show annual, quarterly, monthly and daily compounding in a frequency table. Pair rate per period with total periods. |
| APR versus EAR | Put nominal annual percentage rate (APR) and effective annual rate (EAR) side by side. Give one equal-principal example, holding fees and withdrawals at zero. |
| Finding the rate | Show ending ÷ starting value, take the nth root, subtract 1, convert to per cent. Specify rate per period. |
| Finding the time | Show the two logarithms on separate lines, then divide. Explain fractional time and the next whole crediting period. |

#### Student example · What does 6% compounded monthly earn?

> **EAR = (1 + APR ÷ m)ᵐ − 1**, where m is the number of interest payments a year.

1. Write 6% as 0.06 and set m = 12.
2. Monthly rate = 0.06 ÷ 12 = 0.005, or 0.5%.
3. Annual growth factor = 1.005¹² ≈ 1.061678.
4. Subtract 1. The effective annual rate is **6.17%**, rounded.

With \$1,000, you finish the year with \$1,061.68. At 6% compounded annually, you finish with \$1,060. Monthly compounding added \$1.68 in this example.

**Use it in the app.** Start the shared graph at one year and switch Yearly to Monthly. Have students predict the change first. In the planner show the rate and period convention. Group Tutorials 1–8 as core and keep the existing beyond-course warning for 9–14 on a closed extension group. [Graph](https://woeman.github.io/margin/#t-f5-graph) · [Tutorial · 14](https://woeman.github.io/margin/#t-f5-tut) · [Practice](https://woeman.github.io/margin/#t-f5-practice) · [Try it](https://woeman.github.io/margin/#t-f5-try)

## Week 6

### Economics · Mid-session exam

This row currently opens the general selector. Link to [Weeks 1–5 revision](https://woeman.github.io/margin/#crash-emid), show the scope and give students a choice between a short recall round and practice. Use a checklist covering opportunity cost, curve shifts, elasticity, surplus and firm decisions.

#### Student example · Separate a supply shock from a price change

A flood damages farms. The price of a box rises from \$10 to \$12. Sales fall from 100 to 90 boxes.

1. **Cause.** Farms can supply fewer boxes at each price. Supply shifts left. Buyers move along demand.
2. **Revenue before.** \$10 × 100 = \$1,000.
3. **Revenue after.** \$12 × 90 = \$1,080.
4. **Explain.** Revenue rose \$80. The percentage fall in sales was smaller than the percentage rise in price. Demand was inelastic over this range.

**Check.** Can we conclude that profit increased? No. We also need the change in costs.

### Finance · [Debt markets: bonds](https://woeman.github.io/margin/#t-f6)

| Current note | Restructure here |
|---|---|
| An IOU you can trade | Label a payment timeline with face value, coupon rate, coupon dollars, maturity and investor yield. Compare the rights of a lender and shareholder. |
| Pricing a bond | Keep the zero-coupon formula. Add the present value of each coupon and the final face payment for Tutorials 4–6. Match yield periods to coupon dates. |
| Why prices fall when rates rise | Show coupon rate below, equal to and above the required yield, and discount, par and premium respectively for a plain fixed-rate bond on a coupon date. |
| Who issues bonds | Compare Commonwealth, state and corporate issuers. List default, term and liquidity risk separately. Explain what a credit rating assesses. |

#### Student example · A bond with three payments

> **Bond price = sum of the present values of the promised payments.** Divide each payment by (1 + yield) raised to the number of periods until it arrives.

A \$1,000 bond pays 5% once a year. It matures in three years. The required yield is 6% a year. Each coupon is \$1,000 × 0.05 = \$50.

| End of year | Cash received | Value today |
|---|---:|---:|
| 1 | \$50 | 50 ÷ 1.06 = \$47.17 |
| 2 | \$50 | 50 ÷ 1.06² = \$44.50 |
| 3 | \$50 + \$1,000 | 1,050 ÷ 1.06³ = \$881.60 |

**Price today ≈ \$973.27.** The yield investors require exceeds the coupon rate, so this bond sells below face value. In year three you receive both the last coupon and the principal.

**Use it in the app.** Put the timeline before Tutorial 4. Add a coupon-bond variant alongside the zero-coupon generator. The mission compares any issue with a 10-year yield. Supply the selected bond's own yield on a stated date and match compounding conventions. [Tutorial · 10](https://woeman.github.io/margin/#t-f6-tut) · [Practice](https://woeman.github.io/margin/#t-f6-practice) · [Try it](https://woeman.github.io/margin/#t-f6-try)

## Week 7

### Economics 7A · [Externalities](https://woeman.github.io/margin/#t-e7a)

| Current note | Restructure here |
|---|---|
| Costs that land on someone else | Show producer, third party and uncompensated cost. Separate private marginal cost, external marginal cost and social marginal cost. Mark excess output. |
| Benefits that spill over | Mirror the cost diagram for private and social benefit. Use training that helps colleagues and show underproduction. |
| How to fix it | Compare a corrective tax, subsidy, rule, permit and bargaining by target and limitation. State that the simple tax uses marginal harm at the efficient quantity. |
| Public goods | Build a two-question classification using rivalry and exclusion. Show a private good, club good, common resource and public good. Put free riding below the table. |

#### Student example · Who pays for the smoke?

> **Marginal social cost = marginal private cost + marginal external cost.**

A workshop pays \$8 to make one more chair. Smoke from that chair creates \$3 of cleaning costs for neighbours. The buyer values the chair at \$10.

- The workshop compares \$10 with \$8. Making the chair looks worthwhile.
- The community counts \$8 + \$3 = **\$11** of cost.
- The chair creates \$10 of benefit and \$11 of cost. Total surplus falls by \$1.

The \$3 passed to neighbours is a **negative externality**. If the workshop faced that extra cost, it would skip this chair.

**Use it in the app.** Use the chair beside Tutorial 4 and a park-versus-pool grid beside 8–11. Give the walk-to-campus task a three-field answer for action, outsider and effect. End with a clear Next link to 7B. [Tutorial · 11](https://woeman.github.io/margin/#t-e7a-tut) · [Practice](https://woeman.github.io/margin/#t-e7a-practice) · [Try it](https://woeman.github.io/margin/#t-e7a-try)

### Economics 7B · [GDP and the business cycle](https://woeman.github.io/margin/#t-e7b)

| Current note | Restructure here |
|---|---|
| Measuring a whole economy | Use a four-part inclusion test for new output, final use, domestic production and reference period. Add the missing cycle sequence of expansion, peak, contraction and trough. |
| The spending formula | Put the spending identity and symbol key first. Isolate net exports, investment including inventories, imports and transfers in Tutorial 1. |
| Final goods only | Use a bread supply chain to compare final value with value added. Classify used sales, newly provided resale services and financial trades. |
| Real versus nominal | Pair current and constant prices. Box nominal GDP ÷ deflator × 100 for a base-100 index, then percentage growth. Add real GDP per person. |
| What GDP misses | Group unpaid activity, hidden production, environment, leisure and distribution. Avoid implying all unreported production is automatically absent from estimates. |

#### Student example · What gets counted in GDP?

> **Gross domestic product (GDP) = C + I + G + (X − M).** All amounts below are billions of dollars for the same year.

1. Consumption C is 1,100. Investment I is 500. Government purchases G are 450.
2. Exports X are 520 and imports M are 490. Net exports = 520 − 490 = 30.
3. GDP = 1,100 + 500 + 450 + 30 = **\$2,080 billion**.

The government also pays \$120 billion in benefits. Leave this transfer out of G. A household's later purchase of a new service can enter C. We subtract imports because overseas production can already be included in spending.

**Use it in the app.** Label peak to trough on the cycle illustration and ask which way real GDP moved. Link Tutorials 7–10 to this added explanation. In the ABS task record quarter, real series, quarterly growth and contributions in percentage points. Distinguish fastest growth from biggest contribution. [Graph](https://woeman.github.io/margin/#t-e7b-graph) · [Tutorial · 10](https://woeman.github.io/margin/#t-e7b-tut) · [Practice](https://woeman.github.io/margin/#t-e7b-practice) · [Try it](https://woeman.github.io/margin/#t-e7b-try)

### Finance · [Equity markets: shares and the ASX](https://woeman.github.io/margin/#t-f7)

| Current note | Restructure here |
|---|---|
| Owning a slice | Use a rights and risks list for ordinary shares, including possible votes, variable dividends and the residual claim after creditors. |
| Where shares trade | Trace a new issue and a later resale using who pays, who receives and whether the company raises funds. |
| Measuring returns | Separate the price change from dividends. Divide their sum by the starting price and label the holding period. |
| Quick valuation ratios | Compare dividend yield and price-to-earnings (P/E). Expand earnings per share, mark % versus times and explain why a high multiple has several possible causes. |
| Franking credits | Use a flow from pre-tax profit to company tax, cash dividend and any attached credit. Flag investor eligibility and avoid assuming a fixed personal tax result. |

#### Student example · How much did the share earn?

> **Holding period return = (selling price − buying price + dividends) ÷ buying price × 100.**

You buy a share for \$40, receive a \$2 dividend and sell for \$44. Ignore fees and tax.

| Source | Amount | Share of starting price |
|---|---:|---:|
| Price gain | \$44 − \$40 = \$4 | 10% |
| Dividend | \$2 | 5% |
| **Total** | **\$6** | **15%** |

You earned 15% over the time you held the share. The dividend alone contributed 5 percentage points. **Check.** A sale at \$38 would give a \$2 price loss. The \$2 dividend would bring the total return to zero.

**Use it in the app.** Use Tutorials 1 and 6 for total return and 4–5 for yield. Give Try it a dated sample share, a full year's dividends and a specified price so students use the same denominator. [Tutorial · 10](https://woeman.github.io/margin/#t-f7-tut) · [Practice](https://woeman.github.io/margin/#t-f7-practice) · [Try it](https://woeman.github.io/margin/#t-f7-try)

## Week 8

### Economics · [Unemployment and inflation](https://woeman.github.io/margin/#t-e8)

| Current note | Restructure here |
|---|---|
| Who counts as unemployed | Use the three-way status test below. Teach the family business and imminent-start exceptions used by the mission. Apply the same tests to the five points, glossary, cards and questions. |
| The labour force in one picture | Show population aged 15+ splitting into labour force and outside it. Split the labour force into employed and unemployed. Put all three counts next to the picture. |
| Two rates to know | Box the two fractions side by side with the denominators in bold. Move the suburb example here, then the 200 people who stop searching. Make the changing denominator visible. |
| Unemployment hides some people | Contrast employed but underemployed, unemployed, discouraged and other non-participants. For the part-time case include availability. Put (unemployed + underemployed) ÷ labour force × 100 here. |
| Three kinds of unemployment | Keep the new three bullets and closing sentence. The rewrite below gives the same structure with campus and IT examples. Flag seasonal work separately because fixed question 24 tests it. |
| Why unemployment hurts | Split effects into the individual, the government budget and the economy. Reuse the point inside Week 1's frontier and distinguish longer-term skill loss. |
| Measuring inflation: the CPI | Keep the new formula → 120.0 to 123.6 calculation → explanation order. Use the existing 118.0 to 122.1 case below for a second round testing index points. Add a second small table for weights and contributions from Tutorial 6. |
| Headline and underlying inflation | Compare all-items and trimmed mean with a petrol shock. Show 15%, 70%, 15% by expenditure weight after ordering price changes. Explain why the middle is informative. |
| Why prices rise | Use three chains for demand-pull, cost-push and expectations with a separate everyday cause and likely price effect. Expectations can influence behaviour without guaranteeing the outcome. |
| Who wins and who loses | Compare a fixed income, cash savings, fixed-rate debt and variable-rate debt under unexpected inflation. Move the \$30 to \$30.90 real wage example here. Group menu costs and bracket creep separately. |
| Why 2–3% and not zero? | Contrast falling prices with slower price growth using −1%, 4% and 2%. Show the 2–3% target and 2.5% midpoint over time, then give the rationale for room to cut rates. |
| The Phillips curve | Give three labelled states for a movement, a shift after expectations change and the vertical long-run line. Distinguish the original wage data from the price-inflation model. Add a supply shock caveat. |
| Australia's recent story | Timestamp observations in separate rows. Label month, reference period and units. Separate the July and December 2022 readings and pair October 2026 figures only with matching dates. One pair cannot establish causality. |
| Looking ahead: the AD/AS graph | Keep the preview as an optional bridge. Name the axes literally. Separate the direct reading of output and prices from what that may mean for hiring or inflation. Use the short example in Week 9. |

#### Student example · Three kinds of unemployment

- **Frictional** means spending time finding a suitable job. A graduate is applying for their first IT support role and can start this week.
- **Structural** means the jobs available need different skills or are in another place. A local print shop closes and the nearby vacancies require network qualifications the worker lacks.
- **Cyclical** means jobs disappear when spending falls across the economy. During a recession, fewer people eat out and a café lays off a cook.

**Ask why the person is out of work.** A short search, a mismatch and a downturn point to different causes. Some job search and mismatch remain even when demand is strong. That is why full employment can include some unemployment. A predictable end to the summer tourist season is a separate seasonal pattern.

#### Student example · Measuring inflation with the CPI

> **Inflation rate (%) = (new CPI − old CPI) ÷ old CPI × 100**
>
> **Worked example**  
> A year ago the CPI was 118.0. Today it is 122.1.
>
> 1. Find the change. 122.1 − 118.0 = 4.1 index points.
> 2. Divide by the starting index. 4.1 ÷ 118.0 ≈ 0.03475.
> 3. Convert to a percentage. 0.03475 × 100 ≈ **3.5% annual inflation**.

The **Consumer Price Index (CPI)** tracks the prices of a basket of goods and services households buy. Categories that account for more household spending get more weight. The basket cost about 3.5% more than a year earlier. Individual prices may have changed by different amounts.

The index moved **4.1 points**. Dividing by the old index turns that change into a rate. The 3.5% result is above the Reserve Bank's 2–3% range for this year. The target is assessed over time.

**Try it.** The CPI moves from 140.0 to 145.6 in a year. What is the annual rate?

**Check.** (145.6 − 140.0) ÷ 140.0 × 100 = **4.0%**.

#### Student example · Count the street before doing the maths

1. **Employed?** Count anyone who worked at least one hour for pay or profit in the survey week. Unpaid work of at least one hour in a family business also counts. Some workers temporarily away from their jobs also count. Josh's 20 hours helping on the family farm count.
2. **Unemployed?** If the person was not employed, check for active search in the past four weeks and availability to start in the survey week. A person due to start a job within four weeks who could have started in the survey week can also count. Liam starts in two weeks and was available.
3. **Outside the labour force?** If neither test applies, count the person here. A student without a job who is studying and has stopped looking is one example.

A suburb has 11,400 employed people, 600 unemployed people and 6,000 others aged 15 or over. Labour force = 11,400 + 600 = **12,000**.

| Measure | Calculation | Result |
|---|---|---:|
| Unemployment rate | 600 ÷ **12,000** × 100 | 5.0% |
| Participation rate | 12,000 ÷ **18,000** × 100 | 66.7% |

If 200 unemployed people stop searching and leave the labour force, unemployment becomes 400 ÷ 11,800 × 100 ≈ **3.4%** and participation becomes 11,800 ÷ 18,000 × 100 ≈ **65.6%**. Employment is still 11,400. Nobody found a job in this example.

**Use it in the app.** Split the 25 tutorials by skill. Start with classification and rates (1–4, 12–20), prices and purchasing power (5–9, 21–25), then Phillips curve and target (10–11). Retain question numbers for tutors. [Graph](https://woeman.github.io/margin/#t-e8-graph) · [Tutorial · 25](https://woeman.github.io/margin/#t-e8-tut) · [Practice](https://woeman.github.io/margin/#t-e8-practice) · [Try it](https://woeman.github.io/margin/#t-e8-try)

#### Week 8 checks that need to agree

| Stage | Problem | Acceptance test |
|---|---|---|
| [A morning at the statistics office](https://woeman.github.io/margin/#t-e8-try) | The four-part sequence of 6 classifications, 2 rates, 3 price questions and 3 diagnoses is an effective phone lesson. The second calculation says “Same street” after the counts have disappeared. Leaving resets the attempt. Only the best result persists. | Pin the counts across both rate questions. Leave at 8/14, check Notes and return to the same people, values and score. Show missed decisions on finish and reserve “Spotless” for 14/14. The current threshold includes 13. |
| Fixed questions and scenarios | Item 13 omits availability. Item 29 and the Ana explanation infer underemployment from wanting hours alone. Rosa's answer assumes availability. Item 32 compares a participation rate with an employment headcount. | Use the same status test as above. State the missing availability facts. For 32 use “100 join the labour force and 100 more people are employed”. With 500 unemployed, 500/10,000 becomes 500/10,100, a small fall in the rate. |
| [Generated CPI checks](https://github.com/woeman/margin/blob/7f2d8c2bb1ab34f7f389ca95185b023170d3997c/js/questions.js#L73-L75) | A randomly falling index can still be described as “rises”. The target check rounds the result before comparison. | Say “moves from” or choose the verb from the sign. Label the year. Specify the precision rule. Check a fall, both endpoints and an unrounded 3.04% just above the band. |
| [Graph and real data](https://woeman.github.io/margin/#t-e8-graph) | Try it asks for both observed rates on a graph that accepts only unemployment in 0.25-point steps and calculates inflation. It cannot plot the October pair of 4.9% and 4.9%. With higher expectations turned on, even 9% unemployment gives about 3.9% inflation. The advice about getting back inside the band cannot be demonstrated with this control. | Either add two independent inputs for an observed marker or ask students to compare an observed pair with the nearest model result. Show the exact slider value, label the model assumptions and explain when the target is out of range. |

[Mission implementation](https://github.com/woeman/margin/blob/7f2d8c2bb1ab34f7f389ca95185b023170d3997c/js/app.js#L468-L490) · [Model and slider](https://github.com/woeman/margin/blob/7f2d8c2bb1ab34f7f389ca95185b023170d3997c/js/app.js#L451-L464)

### Finance · [Risk and return](https://woeman.github.io/margin/#t-f8)

| Current note | Restructure here |
|---|---|
| No free lunch | Replace the absolute claim about loss probability with a distinction between expected reward and actual outcomes. List price variability, potential losses and investment horizon. |
| Expected return | Use a three-row probability table. Check that probabilities add to one before summing contributions. |
| Diversification | Compare firm-specific and economy-wide events, with a column for what diversification can reduce. Explain that holdings can move together. |
| Beta and CAPM | Define beta as sensitivity and the market premium as expected market return less the risk-free rate. Work the capital asset pricing model (CAPM) in two lines. |

#### Student example · Is an 8% return guaranteed?

> **Expected return = sum of each probability × its possible return.**

| Probability | Possible return | Contribution |
|---:|---:|---:|
| 0.30 | 20% | 6 percentage points |
| 0.50 | 8% | 4 percentage points |
| 0.20 | −10% | −2 percentage points |

The probabilities add to 1. Expected return = 6 + 4 − 2 = **8%**. There is still a 20% chance of losing 10% in this example.

**A different question.** What return would CAPM require for a share with beta 1.2 if the risk-free rate is 4% and the expected market return is 10%?

The market premium is 10% − 4% = 6 percentage points. Required return = 4% + 1.2 × 6% = **11.2%**. That figure is a model estimate.

**Use it in the app.** Pair Tutorials 1 and 2 under “Which method?” Add a quick-fire check for each. In Try it let students classify a sample portfolio's risks without looking up or changing their own super. [Tutorial · 6](https://woeman.github.io/margin/#t-f8-tut) · [Practice](https://woeman.github.io/margin/#t-f8-practice) · [Try it](https://woeman.github.io/margin/#t-f8-try)

## Week 9

### Economics · [Aggregate demand and supply](https://woeman.github.io/margin/#t-e9)

| Current note | Restructure here |
|---|---|
| Aggregate demand | Box AD = C + I + G + (X − M). Separate reasons for the downward slope from spending changes at a given price level. Group shifters by component. |
| Aggregate supply | Compare short-run aggregate supply (SRAS) with long-run aggregate supply (LRAS) by time frame, slope and causes of a shift. |
| Reading the graph: two stand-ins | Split “what the axes measure” from “what we might infer”. Keep the new picture. Explain one change in prices versus a change in the rate of inflation. |
| Shocks | Give a four-row shock table for AD and SRAS left and right. Include real output, price level and likely short-run unemployment, with one Australian example each. |
| Gaps | Use actual output minus potential output. Show negative, zero and positive cases next to the vertical line. Explain capacity separately from the current equilibrium. |

#### Student example · Why do both stories end with higher prices?

**Start at potential output. Change one thing at a time.**

| Event | Curve change | Short-run result |
|---|---|---|
| Businesses expect more sales and buy equipment. | Aggregate demand (AD) shifts right. | Real output rises and the price level rises. |
| Oil becomes more expensive for transport firms. | SRAS shifts left. | Real output falls and the price level rises. |

In the second case, firms face higher costs. They produce less at each price level. Unemployment may rise even as prices rise. This combination is called **stagflation** when weak activity and inflation persist.

**Check.** If actual output falls to \$980 billion and potential output is \$1,000 billion, the gap is −\$20 billion. The economy is below potential.

**Read the axes first.** The vertical axis measures the price level. The horizontal axis measures real output. Suppose the price index goes from 100 to 110 and then to 115 in equal years. Prices rose both times. Inflation fell from 10% to about 4.5%. More output may prompt firms to hire, but better technology can also raise output with the same workers.

**Use it in the app.** Link Tutorials 1 and 2 to opposite graph presets. Reset between stories. Use the new LRAS sketch in Tutorial 7 to question the automatic “unemployment falls” caption. The picture shifts potential output too. Ask the phone user to distinguish a price-level change on the graph from a measured rate of inflation over time. [Graph](https://woeman.github.io/margin/#t-e9-graph) · [Tutorial · 14](https://woeman.github.io/margin/#t-e9-tut) · [Practice](https://woeman.github.io/margin/#t-e9-practice) · [Try it](https://woeman.github.io/margin/#t-e9-try)

### Finance · [Foreign exchange](https://woeman.github.io/margin/#t-f9)

| Current note | Restructure here |
|---|---|
| Reading a quote | Give base and quote currency in words, a unit label, reciprocal, multiplication and division using one quote. |
| Bid and ask | Use a dealer-perspective buy/sell table with both prices, a spread and explicit fees. Show the customer action in each row. |
| Cross rates | Write the units so the two USD terms cancel. Include a reversed quote requiring one reciprocal. |
| Floating since 1983 | Keep a one-line date. Use a before-and-after commodity shock and connect to Economics Week 11. |

#### Student example · Which exchange rate do I use?

A dealer quotes **AUD/USD 0.6500 bid and 0.6600 ask**. Each number is US dollars per Australian dollar. Assume no fee.

- **I sell A\$500.** The dealer buys Australian dollars at the bid. I receive 500 × 0.6500 = **US\$325**.
- **I buy A\$500.** The dealer sells Australian dollars at the ask. I pay 500 × 0.6600 = **US\$330**.

The **spread** is 0.6600 − 0.6500 = US\$0.0100 per Australian dollar. The difference on A\$500 is US\$5.

**Check.** With a single rate of US\$0.65 per A\$1 and ¥150 per US\$1, A\$1 buys 0.65 × 150 = **¥97.50**.

**Use it in the app.** Add FX to both Finance card sets. The mission currently supplies one direction per provider and requests each spread. Give two sides of each quote at one time or ask only which provider delivers more US dollars after fees. Include a dealer decision in Practice. [Tutorial · 3](https://woeman.github.io/margin/#t-f9-tut) · [Practice](https://woeman.github.io/margin/#t-f9-practice) · [Try it](https://woeman.github.io/margin/#t-f9-try)

## Week 10

### Economics · [Fiscal and monetary policy](https://woeman.github.io/margin/#t-e10)

| Current note | Restructure here |
|---|---|
| Fiscal policy | Compare expansionary and contractionary settings by purchases, taxes, transfers and AD. Give a separate receipts-minus-outlays line for deficit and surplus. Link to Week 7's transfer rule. |
| Automatic stabilisers | Show income tax and benefit payments in a downturn and a boom. Add a yes/no test for whether a new decision was required. |
| Monetary policy | Separate the cash rate target, overnight market and retail rates. Put the policy maker, instrument and objective in a comparison with fiscal policy. |
| How a rate rise travels | Use ordered steps and three branches covering borrowers and savers, investment and the exchange rate. Rejoin them at AD. Explain that timing and strength can differ. |
| Limits | List recognition and transmission delays, spare capacity, possible crowding out and the lower bound. Keep the 2020 example as dated context. |

#### Student example · How can a rate rise slow inflation?

1. The Reserve Bank lifts its cash rate target.
2. Suppose a bank raises variable loan rates. Some households now pay more interest and have less available to spend.
3. Businesses may delay buying equipment because borrowing costs more.
4. Lower consumption and investment shift aggregate demand left. With other things unchanged, spending pressure eases.
5. Over time, prices may rise more slowly. That is **disinflation**. Prices can still be increasing.

**Check.** When more people qualify for JobSeeker during a downturn under existing rules, is that a new interest-rate decision? No. It is an **automatic fiscal stabiliser**. Payments help support household spending.

**Use it in the app.** Keep the new diagrams, especially the comparison with and without automatic stabilisers in Tutorial 3. In Tutorial 7 the P₁ and P₂ labels are tight but distinguishable. The illustration adds a rightward AD shift to the mere presence of a deficit. State a new increase in purchases, holding taxes fixed, or remove the shift. A recession can widen a deficit while AD falls. Ask students to predict the effect before revealing it. In Try it record the decision date, previous target, new target and reason. Keep the rental effect conditional on supply and demand. [Graph](https://woeman.github.io/margin/#t-e10-graph) · [Tutorial · 9](https://woeman.github.io/margin/#t-e10-tut) · [Practice](https://woeman.github.io/margin/#t-e10-practice) · [Try it](https://woeman.github.io/margin/#t-e10-try)

### Finance · [Regulators: who keeps it safe](https://woeman.github.io/margin/#t-f10)

| Current note | Restructure here |
|---|---|
| Why regulate finance | Pair each problem with its mechanism. Put a withdrawal run beside a misleading sales pitch and separate liquidity, solvency and conduct. |
| Twin peaks | Give the full names once, then match Australian Prudential Regulation Authority (APRA) and Australian Securities and Investments Commission (ASIC) to a concern and example. |
| The RBA and the Council of Financial Regulators | List the four Council members and roles. Describe coordination separately from each agency's own powers. |
| When it goes wrong | Use a dated misconduct case with harm, regulator and response. Teach Financial Claims Scheme scope and limits before Tutorial 3. |

#### Student example · Which agency should I name?

| Clue in the question | Start with | Why |
|---|---|---|
| A bank may lack capital to absorb losses. | APRA | This is about financial soundness. |
| An adviser misleads customers about a commission. | ASIC | This is about conduct. |
| Trouble spreads through the payments system. | Reserve Bank of Australia | The problem affects the wider system. |

Some cases involve more than one agency. The Council of Financial Regulators brings these three bodies and Treasury together to coordinate.

**Check.** One eligible account holder has \$300,000 in protected Australian-dollar deposits at one covered ADI. If the Financial Claims Scheme is activated, up to **\$250,000** falls within its limit. The remaining \$50,000 is above that limit. Two brands can share one ADI.

**Use it in the app.** Put the deposit-limit case in Notes and add it to the two fixed Practice items. In the phone task give a sample legal institution name and brand. Ask learners to identify the regulated entity and one reason that matters. [Tutorial · 3](https://woeman.github.io/margin/#t-f10-tut) · [Practice](https://woeman.github.io/margin/#t-f10-practice) · [Try it](https://woeman.github.io/margin/#t-f10-try)

## Week 11

### Economics · [The open economy](https://woeman.github.io/margin/#t-e11)

| Current note | Restructure here |
|---|---|
| A price like any other | State USD per AUD beside the quote. Put conversions in both directions under it and distinguish appreciation from depreciation. |
| Who wants Australian dollars | Create two lists of transactions that buy or sell AUD, mixing trade, study, travel and capital flows. |
| What moves it | Use cause → currency demand or supply → rate for commodity prices, relative interest rates and risk appetite. Hold other factors fixed. |
| Winners and losers | Show a stronger and weaker dollar for importers, exporters, tourists and international students. Add a fixed foreign-price calculation and allow for lags. |
| Balance of payments | Separate goods and services, income, capital transfers and financial flows. Use a signed example with an explicit convention. A trade deficit alone cannot establish the current account balance. |

#### Student example · A cheaper Australian dollar and a laptop

> **Australian dollars needed = US price ÷ US dollars per Australian dollar.**

An overseas laptop costs US\$420. Ignore delivery, tax and fees.

| AUD/USD | Calculation | Australian cost |
|---|---|---:|
| 0.70 | 420 ÷ 0.70 | A\$600 |
| 0.60 | 420 ÷ 0.60 | A\$700 |

The Australian dollar **depreciated**. Each dollar buys fewer US cents. The same laptop costs **A\$100 more**.

**Check.** An Australian exporter receives US\$420 at the new rate. Converted immediately, that payment is now worth A\$700. The exchange-rate change affects the buyer and seller differently.

**Use it in the app.** On the phone FX graph, “Quantity of AUD traded” overlapped the \$100bn value at rest and \$138bn after moving demand right 3. Reserve a separate line for the axis title and test both extremes. Keep the labelled 64-cent illustration in Tutorial 4. Tutorials 7 and 10 are near-duplicates. Turn one into a signed current-account table. In 6 and 9, label the two diagrams “AUD market” and “Effect on AD” and show the second on demand. Pair Tutorial 4 and the ten-cent mission with the same unit-labelled method as Finance Week 9. [Graph](https://woeman.github.io/margin/#t-e11-graph) · [Tutorial · 10](https://woeman.github.io/margin/#t-e11-tut) · [Practice](https://woeman.github.io/margin/#t-e11-practice) · [Try it](https://woeman.github.io/margin/#t-e11-try)

### Finance · [Superannuation and your money](https://woeman.github.io/margin/#t-f11)

| Current note | Restructure here |
|---|---|
| Forced saving | Use an eligibility and date box. For pay periods from 1 July 2026, use qualifying earnings and the 12% super guarantee. Show gross contribution separately from take-home pay. |
| Compounding over a career | Compare identical starting balances at two net rates. State the horizon, fees, contributions and inflation assumptions. Correct the unsupported magnitude claim in Tutorial 2. |
| Tax | Split contributions, earnings and benefits. Label any 15% illustration with its assumptions and link to dated guidance. Avoid implying a universal personal rate. |
| For international students | Replace the unconditional payment promise with an eligibility checklist and ATO link. Match Week 2. Explain departure, visa cessation, exclusions and possible withholding. Give a fictional account comparison instead of asking for an account change. |

#### Student example · How much super goes with this pay?

> **Minimum employer contribution for this example = qualifying earnings × 12%.**

An eligible employee receives \$800 in qualifying earnings for one weekly pay period after 1 July 2026. Assume the whole \$800 is within the applicable cap.

1. Write 12% as 0.12.
2. Multiply \$800 × 0.12 = **\$96**.
3. Record \$96 as the employer contribution before any applicable fund tax or fees.

**Why can a fee matter for 40 years?** For a separate illustration, start with \$5,000, make no further contributions and assume constant annual returns after fees.

| Annual net return | Balance after 40 years |
|---|---:|
| 7% | \$5,000 × 1.07⁴⁰ ≈ \$74,872 |
| 6% | \$5,000 × 1.06⁴⁰ ≈ \$51,429 |

The lower balance is about \$23,444 less using unrounded figures, roughly 31% below the higher balance. The gap depends on the rates and cash flows. Neither balance is a forecast.

**Leaving Australia?** Some former temporary residents can apply for a departing Australia superannuation payment (DASP) after leaving Australia and once their visa has ceased. Eligibility depends on visa and residency conditions. Tax may be withheld. Check the [ATO eligibility rules](https://www.ato.gov.au/individuals-and-families/super-for-individuals-and-families/super/temporary-residents-and-superannuation/departing-australia-superannuation-payment-dasp) before relying on a payment.

**Use it in the app.** Update Tutorial 1's earnings label. Tutorial 2 suggests a gap much greater than 40% from a one-point annual difference. Ask students to calculate a specified case. In Try it compare fees, insurance and benefits on sample statements. A study task should never require students to log in or consolidate funds. [Tutorial · 7](https://woeman.github.io/margin/#t-f11-tut) · [Practice](https://woeman.github.io/margin/#t-f11-practice) · [Try it](https://woeman.github.io/margin/#t-f11-try)

## Week 12

### Review week · Economics and Finance

Both review rows open the same general TL;DR chooser. Preselect the subject, show last attempts and untested topics, then offer **Recall → one worked correction → retry**. Link the [Economics final](https://woeman.github.io/margin/#crash-efin) and [Finance whole course](https://woeman.github.io/margin/#crash-fall) directly. Keep a path back to all decks. These are proposed review cards.

#### Student example · Economics

**A town has 950 employed people and 50 unemployed people. Ten unemployed people stop searching and leave the labour force. Has employment improved?**

1. Before the change, the unemployment rate is 50 ÷ 1,000 × 100 = 5%.
2. After the change, 40 people are unemployed and 990 are in the labour force. The rate is 40 ÷ 990 × 100 ≈ 4.04%.
3. Employment stays at 950. The unemployment rate fell because people left the labour force.

**Retry.** If those ten had found jobs instead, the rate would be 40 ÷ 1,000 × 100 = 4%. Employment would be 960.

#### Student example · Finance

**A payment of \$1,210 arrives in two years. What is it worth today at 10% compounded annually?**

The money arrives later and we want today's value. Discount it. Present value = 1,210 ÷ 1.10² = **\$1,000**. Check by going forward. \$1,000 becomes \$1,100 after one year and \$1,210 after two.

**Retry.** If the payment arrives in one year, its value today is 1,210 ÷ 1.10 = **\$1,100**. Less waiting makes this fixed payment worth more today.

## Week 13

### Final exam · Economics and Finance

These are exam links with no new Notes. Keep the screen short. Name the paper and covered weeks, give a worked check, then offer the appropriate revision set, missed questions or [Practice exam](https://woeman.github.io/margin/#mock). Show the student's chosen date only when known. Keep sample practice marks separate from official assessment results.

#### Student example · Economics

**Fuel costs rise sharply for delivery businesses across Australia. Which curve moves?**

1. This is a production cost shock. Short-run aggregate supply shifts left.
2. Hold aggregate demand fixed. At the new crossing, real output is lower and the price level is higher.
3. Firms may need fewer workers. Unemployment may rise as prices rise.

**Final check.** Label the vertical axis “Price level” and the horizontal axis “Real GDP”. The size of the inflation rate cannot be read directly from this picture.

#### Student example · Finance

**A share costs \$25, pays a \$1 dividend and sells for \$24.50. Did the investor gain or lose before fees and tax?**

Price change = \$24.50 − \$25 = −\$0.50. Add the \$1 dividend. The investor gained \$0.50. Holding period return = 0.50 ÷ 25 × 100 = **2%**.

**Final check.** A falling price can still produce a positive total return when income exceeds the price loss.

## Checks for the next content pass

These sources support the Australian examples and are useful places to date-check changing rules before each teaching session.

- For Economics Week 8, use the [ABS labour force standards](https://www.abs.gov.au/statistics/standards/standards-labour-force-statistics/latest-release), [ABS underemployment measures](https://www.abs.gov.au/statistics/labour/employment-and-unemployment/underemployed-workers/latest-release) and [RBA unemployment explainer](https://www.rba.gov.au/education/resources/explainers/unemployment-its-measurement-and-types.html) to keep exclusions and examples consistent.
- Pair the [ABS CPI guide](https://www.abs.gov.au/articles/frequently-asked-questions-faqs-about-consumer-price-index) with the [RBA inflation target](https://www.rba.gov.au/education/resources/explainers/australias-inflation-target.html). The historical comparison uses [October 2026 labour force](https://www.abs.gov.au/statistics/labour/employment-and-unemployment/labour-force-australia/oct-2026) and [October 2026 CPI](https://www.abs.gov.au/statistics/economy/price-indexes-and-inflation/consumer-price-index-australia/oct-2026). The identical 4.9% figures describe different things, seasonally adjusted unemployment that month and CPI change over the year.
- For Finance Weeks 2, 6 and 10, check [ASIC on buy now, pay later](https://www.asic.gov.au/regulatory-resources/credit/buy-now-pay-later-credit-contracts-credit-licensing), [Moneysmart on bonds](https://moneysmart.gov.au/investments-paying-interest/what-are-bonds), [regulatory coordination](https://cfr.gov.au/cfr-program/regulatory-coordination/) and [APRA deposit protection](https://www.apra.gov.au/financial-claims-scheme-banks-building-societies-and-credit-unions).
- For Finance Weeks 2 and 11, check [ATO qualifying earnings](https://www.ato.gov.au/businesses-and-organisations/super-for-employers/paying-super-on-payday/what-payments-are-qualifying-earnings), [ATO departure payments](https://www.ato.gov.au/individuals-and-families/super-for-individuals-and-families/super/temporary-residents-and-superannuation/departing-australia-superannuation-payment-dasp) and [Moneysmart on consolidation and insurance](https://moneysmart.gov.au/how-super-works/consolidating-super-funds).

## Ranked top 15

Ranked by risk of teaching the wrong thing, preventing study or wasting time in repeated use. Each change can retain the current visual identity.

| Rank | Screen or week | Fix | Why it matters |
|---:|---|---|---|
| 1 | All lessons | Keep Notes, Practice and a labelled section menu visible at both widths. | Only 11 px of Practice showed on the Week 8 phone view, hiding the main way to test learning. |
| 2 | All Notes, starting with Economics 3, 5, 8 and Finance 4–6 | Extend the new CPI layout to calculations and use comparison lists for categories. | A student can apply the method immediately while the variables are still in view. |
| 3 | Home, Quick start and Settings | Use real calendar dates and carry the selected subject through every recommendation. | A Finance student can currently be sent to Economics with a date in the wrong week. |
| 4 | Practice exam · Finance | Guarantee every promised week or clearly label and rotate shorter samples. | The 10-question whole-course paper always omits superannuation. |
| 5 | Home and More to study | Give Accounting a visible subject entry with cards, journals and Books. | Its students can otherwise miss their entire study path. |
| 6 | Economics 8–10 | Align labour-force tests, CPI questions and graph captions with the measured concepts. | Contradictory answer rules and axis shortcuts reward misconceptions. |
| 7 | Flashcards · Micro Week 1 | Prevent empty starts, add core cards and expose coverage gaps. | “Start 0 cards” fails on the first topic a new student might choose. |
| 8 | Finance 2, 10 and 11 | Date the Australian rules, qualify eligibility and use fictional accounts. | Students could act on an unconditional payment promise or change real accounts during a lesson. |
| 9 | Economics 3, 5, 8 and 11 | Reconcile the datasets, selectable values, instructions and axis labels. | Some correct answers are unreachable or hard to read on the graphs. |
| 10 | Try it, cards, exam and Play | Save the exact question, inputs, ticks and return location. | A short interruption or trip to Mise can otherwise wipe out the work in progress. |
| 11 | Practice exam, Focus next and Me | Separate paper and lifetime results, then offer a worked correction and retry. | A weak percentage alone gives little guidance on what to practise. |
| 12 | TL;DR, XP and weekly target | Distinguish reading, attempts and correct answers, rotate checks and align what counts. | Skipping every check earns completion while the full statistics mission earns no question progress. |
| 13 | Tutorials, especially Economics 8 and Finance 4 | Group questions by skill with persistent anchors and optional extensions. | Finding a single method can currently require scrolling through 25–27 questions. |
| 14 | Subject chips, exam header, Recall and Timeline | Increase contrast, use accessible reveals and separate overlapping controls. | Faint labels and coincident dates block otherwise useful content. |
| 15 | Home, lesson headers and laptop layout | Shorten the opening artwork, label swipe destinations and add a desktop section index. | Students reach the first useful answer earlier while retaining Margin's character. |
