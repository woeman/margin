#!/usr/bin/env python3
"""Build js/practice-bank.js from the markdown practice sets.

The app is a static site opened from file:// in the smoke test, so the bank
is a classic script, not a fetch of the markdown.
"""
from __future__ import annotations

import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
OUT = ROOT / "js" / "practice-bank.js"
SETS = [
    ("finance-practice", ["f1", "f2", "f3", "f4", "f5", "f6", "f7", "f8", "f9", "fcc", "f10", "f11"]),
    ("economics-practice", ["e1", "e2", "e3", "e4", "e5", "e7a", "e7b", "e8", "e9", "e10", "e11"]),
]


def section(text: str, start: str, end: str | None) -> str:
    if start not in text:
        return ""
    body = text.split(start, 1)[1]
    if end and end in body:
        body = body.split(end, 1)[0]
    return body.strip()


def parse_rules(text: str) -> dict:
    head = text.split("## Worked examples", 1)[0]
    checked = ""
    m = re.search(r"checked (\d{1,2} \w+ \d{4})", head)
    if m:
        checked = m.group(1)
    rules = []
    for line in head.splitlines():
        if line.startswith("- "):
            rules.append(line[2:].strip())
    notes = []
    for line in head.splitlines():
        s = line.strip()
        if not s or s.startswith("#") or s.startswith("- ") or s.startswith("Official rules"):
            continue
        notes.append(s)
    return {"checked": checked, "notes": notes, "rules": rules}


def parse_examples(text: str) -> list[dict]:
    body = section(text, "## Worked examples", "## Multiple-choice questions")
    out = []
    for chunk in re.split(r"\n### ", "\n" + body):
        chunk = chunk.strip()
        if not chunk:
            continue
        level, _, rest = chunk.partition("\n")
        sit = re.search(r"\*\*Situation:\*\*\s*(.+)", rest)
        ans = re.search(r"\*\*Answer:\*\*\s*(.+)", rest)
        means = re.search(r"\*\*What it means:\*\*\s*(.+)", rest)
        steps = re.findall(r"^\d+\.\s+(.+)$", rest, re.M)
        if not (sit and ans and means and steps):
            raise SystemExit(f"incomplete worked example: {level}")
        out.append({
            "level": level.strip(),
            "situation": sit.group(1).strip(),
            "steps": steps,
            "answer": ans.group(1).strip(),
            "means": means.group(1).strip(),
        })
    return out


def parse_mcq(text: str) -> list:
    body = section(text, "## Multiple-choice questions", "## Short-answer questions")
    items = []
    for block in re.split(r"\n(?=\d+\. )", body):
        m = re.match(r"(\d+)\.\s+(.+)", block)
        if not m:
            continue
        q = m.group(2).strip()
        opts = re.findall(r"^\s*[a-d]\)\s+(.+)$", block, re.M)
        corr = re.search(r"\*\*Correct:\*\*\s*([a-d])", block)
        expl = re.search(r"\*\*Explanation:\*\*\s*(.+)", block)
        if len(opts) != 4 or not corr or not expl:
            raise SystemExit(f"bad question {m.group(1)}: {q[:60]}")
        items.append([q, opts, "abcd".index(corr.group(1)), expl.group(1).strip()])
    return items


def parse_short(text: str) -> list:
    body = section(text, "## Short-answer questions", None)
    items = []
    for m in re.finditer(r"\*\*Q:\*\*\s*(.+)\n\s*\*\*Model answer:\*\*\s*(.+)", body):
        items.append([m.group(1).strip(), m.group(2).strip()])
    return items


def main() -> None:
    bank = {}
    for folder, ids in SETS:
        for tid in ids:
            path = ROOT / "text" / "grok-bank" / folder / f"{tid}.md"
            if not path.exists():
                continue
            text = path.read_text(encoding="utf-8")
            meta = parse_rules(text)
            examples = parse_examples(text)
            mcq = parse_mcq(text)
            short = parse_short(text)
            if len(examples) != 3 or len(short) != 3:
                raise SystemExit(f"{tid}: need 3 examples and 3 short answers")
            bank[tid] = {
                "checked": meta["checked"],
                "notes": meta["notes"],
                "rules": meta["rules"],
                "examples": examples,
                "mcq": mcq,
                "short": short,
            }
    OUT.write_text(
        "/* Practice bank generated from text/grok-bank. Do not edit by hand. */\n"
        "const PRACTICE=" + json.dumps(bank, ensure_ascii=False, indent=1) + ";\n",
        encoding="utf-8",
    )
    print(f"wrote {OUT} with {len(bank)} topics")


if __name__ == "__main__":
    main()
