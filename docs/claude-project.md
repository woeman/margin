# Working on Margin with Claude

There are two ways to keep building this with Claude. Both read `CLAUDE.md` for context.

## Option 1: Claude Code (edits the code directly)

1. Go to https://claude.ai/code and start a new session.
2. Choose the repository **woeman/margin**.
3. Ask for what you want, for example: "Add week 6 of finance with these tutorial questions…" or "Replace the elasticity notes with this paraphrase of the textbook chapter."
4. Claude Code reads `CLAUDE.md` automatically, edits the files, runs the tests and pushes the change. GitHub Pages updates the live site within a minute or two.

On your own computer, the same works from a terminal:

```bash
git clone https://github.com/woeman/margin.git
cd margin
claude
```

## Option 2: a Claude Project on claude.ai (for planning and writing content)

1. In claude.ai, open **Projects** and create a new project called **Margin**.
2. Under the project's knowledge, choose **Add content → GitHub** and pick **woeman/margin**. Select `CLAUDE.md`, `js/content.js` and `README.md` (add `js/questions.js` if you'll work on practice questions).
3. Paste the instructions below into the project's custom instructions.
4. Upload your textbook chapters, tutorial sheets and lecture slides as further knowledge, so Claude can paraphrase from the real material.

### Project instructions to paste

```
This project is Margin, a phone-first study app for my UOW College students in WUCB160 Economics and WUCB105 Australian Finance. CLAUDE.md in the project knowledge explains the structure, the topic schema and the rules.

When I ask for content, write it in the format of js/content.js (the topic schema in CLAUDE.md) so it can be pasted straight in. Use plain English with short sentences for students with varied English, Australian spelling and Australian examples. Base notes on my uploaded textbook and tutorial material, and never invent sources, quotes or statistics. Keep within the assessable scope noted in CLAUDE.md.

For changes to the app's code or design, tell me to make them in Claude Code on the woeman/margin repository.
```
