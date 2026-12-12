# Study XP

Margin keeps a student's XP, level, badges and study streak on their own device. There are no logins, no database and nothing is sent anywhere.

## Where it lives

- Code: `js/xp.js` (one global, `StudyXP`). Margin's screens call it from `js/app.js`; the profile page is `#me`.
- Storage: `localStorage` key `study-xp-v1`. Every app served from `woeman.github.io` shares that storage, so other apps there can read and add to the same XP.
- Each save carries a signature. If the saved total is edited by hand, the profile stops showing a check code.

## How Margin earns XP

| What | XP |
|---|---|
| Practice question right (topic practice, practice exam, TL;DR check) | 10 |
| Practice question wrong | 2 |
| Daily question right | 15, once a day |
| Flashcard | 2, or 3 if known first time, up to 120 a day |
| Finish a TL;DR deck, answering at least half its quick checks | 30 |
| Finish a practice exam | 40 plus half the score, 25 more for a new best |
| Master a topic (10 or more answers, 80% right) | 100, once per topic |
| First study of the day | 10 for each day of the streak, up to 70 |

Level n starts at 50 × n × (n − 1) XP: level 2 at 100, 3 at 300, 4 at 600, 5 at 1,000, 10 at 4,500.

## Other apps (later: Mise, Glowstead)

Not wired up yet. When it is, an app on woeman.github.io loads Margin's file and calls `add`:

```html
<script src="https://woeman.github.io/margin/js/xp.js"></script>
<script>StudyXP.add("mise", 20, "Opened your first restaurant");</script>
```

- XP from other apps never counts towards the study streak.
- One call adds at most 50 XP.
- Other apps together can hold at most 10% of the XP earned in Margin, so XP stays almost all studying.
- `StudyXP.get()` returns the level, title, totals and badges for a small "your study level" badge in the game.

## Check codes for class competitions

The profile shows the student's name, total XP and a six-character check code (for example `FHW-53P`). The code is a hash of the name and the total, so editing a screenshot breaks it. Anyone can check a code on the profile page under "Check a code". This stops casual edits, not someone who reads `js/xp.js`.

## Weekly target

Each week, Monday to Sunday in Sydney time, the student has a small target: 25 questions answered, 40 flashcards and one TL;DR deck. Meeting all three adds 75 XP once that week and counts toward the "Homework done" and "Four good weeks" badges.

- `StudyXP.week()` returns `{key, next, left, goals:[{id,label,have,need}], done, bonus, count}`.
- Progress is the change in the student's totals since their first study of the week, kept in the signed store as `o.wk`. Saves from before the target existed have no `o.wk`, so their signature doesn't change.
- Only Margin's own studying moves the target. XP from other apps doesn't count toward it.
- The home page and the profile show it as three bars (`weekCard()` in js/app.js), and a toast appears when it's met.
