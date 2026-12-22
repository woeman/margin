#!/usr/bin/env python3
"""Recompute every figure in the economics-practice bank and fail if any is wrong.

Usage: python3 text/grok-bank/economics-practice/check.py
"""
from __future__ import annotations

import re
import sys
from pathlib import Path

DIR = Path(__file__).resolve().parent
TOPICS = ["e1", "e2", "e3", "e4", "e5", "e7a", "e7b", "e8", "e9", "e10", "e11"]

# Inputs, dates, question numbers and official labels. Computed results are added below.
ALLOWED = {
    "e1": {1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 12, 20, 22, 36, 40},
    "e2": {1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 12, 20, 28, 36, 40, 48},
    "e3": {1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 4, 5, 10, 12, 40, 50, 60, 76, 80, 100},
    "e4": {1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 35, 40, 50, 60, 70, 80, 100, 300, 380, 500, 800},
    "e5": {1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 12, 25, 40, 50, 80, 110, 140, 200, 240, 280, 380},
    "e7a": {1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 14, 15, 20, 25, 40},
    "e7b": {1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 20, 40, 50, 80, 100, 120, 150, 200, 210, 300, 500, 800, 1000, 1040, 1080, 1100},
    "e8": {
        0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 21, 22, 100, 110, 121, 125, 130, 140, 147,
        500, 800, 1000, 2026, 4500, 7200, 8000, 9000, 15000,
    },
    "e9": {
        1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 12, 20, 30, 50, 100, 180, 200, 250, 300, 400,
        900, 1175, 1250, 2350, 2500,
    },
    "e10": {0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 22, 90, 96, 100, 120, 135, 150, 2026},
    "e11": {1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 0.60, 0.62, 0.68, 0.71, 0.75, 0.78, 60, 62, 250, 480, 500, 620, 1500},
}


def r2(x: float) -> float:
    return round(x + 1e-12, 2)


def computed_for(topic: str) -> list[tuple[str, float]]:
    c: list[tuple[str, float]] = []

    def add(label: str, value: float, digits: int = 2) -> None:
        c.append((label, round(value + 1e-12, digits)))

    if topic == "e1":
        add("easy pay", 6 * 22, 0)
        add("q hours pay", 4 * 22, 0)
        add("trap one hour", 22, 0)
        add("trap two hours", 2 * 22, 0)
        add("trap three hours", 3 * 22, 0)
        add("q panel oc", 36 / 12, 0)
        add("q panel flip", 12 / 36, 2)
        add("panel oc", 40 / 20, 0)
        add("wheat oc", 20 / 40, 1)
        add("ana hat", 10 / 5, 0)
        add("ben hat", 6 / 6, 0)
        add("ana shirt", 5 / 10, 1)
        add("ben shirt", 6 / 6, 0)
        add("inside wheat", 20, 0)
        add("inside panels", 10, 0)
        add("half wheat", 10, 0)
    elif topic == "e2":
        # 36 - 4P = 12 + 4P
        add("eq P", (36 - 12) / 8, 0)
        add("eq Q", 36 - 4 * 3, 0)
        add("gap", 36 - 12, 0)
        add("slope sum", 4 + 4, 0)
        add("old Qd at 3", 36 - 4 * 3, 0)
        add("new Qs at 3", 4 + 4 * 3, 0)
        add("shortage at 3", 24 - 16, 0)
        add("shift size", 12 - 4, 0)
        add("new intercept gap", 36 - 4, 0)
        add("new P", (36 - 4) / 8, 0)
        add("new Q", 36 - 4 * 4, 0)
        add("Qd at 2", 36 - 4 * 2, 0)
        add("Qs at 2", 12 + 4 * 2, 0)
        add("shortage at 2", 28 - 20, 0)
        add("q intercept gap", 40 - 8, 0)
        add("q eq P", (40 - 8) / 8, 0)
        add("q eq trap", (40 - 8) / 4, 0)
        add("q shortage", 28 - 20, 0)
        add("short eq P", (48 - 12) / 12, 0)
        add("short eq gap", 48 - 12, 0)
        add("short eq Q", 48 - 6 * 3, 0)
    elif topic == "e3":
        add("avg Q", (50 + 40) / 2, 0)
        add("pct Q", (40 - 50) / 45 * 100, 2)
        add("avg P", (4 + 5) / 2, 2)
        add("pct P", (5 - 4) / 4.5 * 100, 2)
        add("PED", 22.22 / 22.22, 2)
        add("rev before", 4 * 50, 0)
        add("rev after", 5 * 40, 0)
        add("q start pct Q", 10 / 60 * 100, 2)
        add("q start pct P", 2 / 10 * 100, 0)
        add("avg Q pies", (80 + 76) / 2, 0)
        add("pct Q pies", (76 - 80) / 78 * 100, 2)
        add("avg P pies", (5 + 6) / 2, 2)
        add("pct P pies", 1 / 5.5 * 100, 2)
        add("PED pies", (4 / 78 * 100) / (1 / 5.5 * 100), 2)
        add("pie rev before", 5 * 80, 0)
        add("pie rev after", 6 * 76, 0)
        add("pie rev rise", 456 - 400, 0)
        add("income meals", 8 / 5, 1)
        add("income noodles", -4 / 5, 1)
        add("q income", 6 / 8, 2)
        add("q income flip", 8 / 6, 2)
        add("q avg Q", (60 + 50) / 2, 0)
        add("q pct", 10 / 55 * 100, 2)
        add("q avg P", (10 + 12) / 2, 0)
        add("q pct P", 2 / 11 * 100, 2)
        add("q PED", (10 / 55) / (2 / 11), 2)
        add("q start PED", (10 / 60) / (2 / 10), 2)
        add("q end PED", (10 / 50) / (2 / 12), 2)
    elif topic == "e4":
        add("cs height", 70 - 40, 0)
        add("cs", 0.5 * 60 * 30, 0)
        add("shortage", 800 - 500, 0)
        add("tax rev", 6 * 70, 0)
        add("qty fall", 100 - 70, 0)
        add("dwl", 0.5 * 6 * 30, 0)
        add("q dwl", 0.5 * 4 * 20, 0)
        add("q tax rev", 4 * 60, 0)
        add("q tax on old qty", 4 * 80, 0)
        add("q fall", 80 - 60, 0)
        add("short tax rev", 8 * 35, 0)
        add("short fall", 50 - 35, 0)
        add("short dwl", 0.5 * 8 * 15, 0)
    elif topic == "e5":
        add("truck rev", 12 * 40, 0)
        add("truck profit", 480 - 380, 0)
        add("mono Q", (50 - 10) / 2, 0)
        add("mono P", 50 - 20, 0)
        add("mono rev", 30 * 20, 0)
        add("mono VC", 10 * 20, 0)
        add("mono TC", 200 + 80, 0)
        add("mono profit", 600 - 280, 0)
        add("comp Q", 50 - 10, 0)
        add("stall rev", 6 * 25, 0)
        add("stall profit", 150 - 110, 0)
        add("q stall rev", 8 * 25, 0)
        add("q stall profit", 200 - 140, 0)
        add("q mono Q", (40 - 8) / 2, 0)
        add("q mono trap", 40 - 8, 0)
    elif topic == "e7a":
        add("social easy", 8 + 3, 0)
        add("trap subtract", 8 - 3, 0)
        add("social medium", 20 + 6, 0)
        add("pigou", 6, 0)
        add("bargain gain", 40 - 25, 0)
        add("short social", 15 + 4, 0)
        add("short tax", 4, 0)
        add("q social", 14 + 5, 0)
        add("q social trap", 14 - 5, 0)
    elif topic == "e7b":
        add("nx", 150 - 120, 0)
        add("gdp", 800 + 200 + 300 + 30, 0)
        add("double count", 20 + 50, 0)
        add("value added", 50 - 20, 0)
        add("real growth", (1040 - 1000) / 1000 * 100, 0)
        add("nom growth", (1080 - 1000) / 1000 * 100, 0)
        add("q growth", (210 - 200) / 200 * 100, 0)
        add("q trap change", 10, 0)
        add("q trap end base", 10 / 210 * 100, 1)
        add("q nx", 40 - 20, 0)
        add("q gdp", 500 + 100 + 80 + 20, 0)
        add("q add M", 500 + 100 + 80 + 40 + 20, 0)
        add("q no nx", 500 + 100 + 80, 0)
        add("q subtract X", 500 + 100 + 80 - 40, 0)
    elif topic == "e8":
        add("lf", 9000 + 1000, 0)
        add("ur", 1000 / 10000 * 100, 0)
        add("pr", 10000 / 15000 * 100, 1)
        add("cpi change", 130 - 125, 1)
        add("inflation", 5 / 125 * 100, 1)
        add("q lf", 7200 + 800, 0)
        add("q ur", 800 / 8000 * 100, 0)
        add("q ur trap employed", 800 / 7200 * 100, 1)
        add("cpi q change", 121 - 110, 0)
        add("cpi q infl", 11 / 110 * 100, 0)
        add("cpi trap 100", 11, 0)
        add("cpi trap new", 11 / 121 * 100, 1)
        add("short lf", 4500 + 500, 0)
        add("short ur", 500 / 5000 * 100, 0)
        add("short pr", 5000 / 8000 * 100, 1)
        add("short cpi change", 147 - 140, 0)
        add("short infl", 7 / 140 * 100, 0)
    elif topic == "e9":
        add("nx", 200 - 180, 0)
        add("ad", 900 + 300 + 250 + 20, 0)
        add("gap $", 2350 - 2500, 0)
        add("gap %", -150 / 2500 * 100, 0)
        add("mult", 1 / (1 - 0.5), 0)
        add("round 2", 0.5 * 12, 0)
        add("round 3", 0.5 * 6, 0)
        add("ad rise", 12 * 2, 0)
        add("q nx", 30 - 20, 0)
        add("q ad", 400 + 100 + 50 + 10, 0)
        add("q add M", 400 + 100 + 50 + 30 + 20, 0)
        add("q no nx", 400 + 100 + 50, 0)
        add("q X only", 400 + 100 + 50 + 30, 0)
        add("q mult trap", 0.5, 1)
        add("q mult trap sum", 1 + 0.5, 1)
        add("short gap $", 1175 - 1250, 0)
        add("short gap %", -75 / 1250 * 100, 0)
        add("short rise", 6 * 2, 0)
    elif topic == "e10":
        add("deficit", 120 - 100, 0)
        add("surplus", 96 - 90, 0)
        add("q deficit", 150 - 135, 0)
    elif topic == "e11":
        add("usd cost", 1500 * 0.62, 0)
        add("fee aud", 620 / 0.62, 0)
        add("q usd", 250 * 0.62, 0)
        add("q usd trap", 250 / 0.62, 2)
        add("q fee aud", 480 / 0.60, 0)
        add("q fee trap", 480 * 0.60, 0)
        add("short usd", 500 * 0.62, 0)
        add("short aud", 310 / 0.62, 0)
    return c


NUM_RE = re.compile(
    r"(?<![A-Za-z0-9])(?:US|A)?\$?-?\d{1,3}(?:,\d{3})+(?:\.\d+)?|(?<![A-Za-z0-9.$])(?:US|A)?\$?-?\d+(?:\.\d+)?"
)


def parse_number(tok: str) -> float:
    t = tok.replace("US$", "").replace("A$", "").replace("$", "").replace(",", "")
    return float(t)


def numbers_in(text: str) -> list[float]:
    cleaned = re.sub(r"https?://\S+", " ", text).replace("−", "-").replace("–", "-")
    out = []
    for m in NUM_RE.finditer(cleaned):
        try:
            out.append(parse_number(m.group(0)))
        except ValueError:
            continue
    return out


def close_enough(a: float, b: float) -> bool:
    if abs(a - b) < 0.011:
        return True
    if abs(round(a, 2) - round(b, 2)) < 0.001:
        return True
    if abs(a - b) / max(abs(b), 1e-9) < 1e-6:
        return True
    return False


def in_set(n: float, pool: set[float]) -> bool:
    for p in pool:
        if close_enough(n, p) or close_enough(n, -p):
            return True
        if close_enough(n, round(p, 1)) or close_enough(n, round(p, 0)):
            return True
    return False


def word_count(s: str) -> int:
    return len(re.findall(r"[A-Za-z0-9$%./'-]+", s))


LETTER_NAME = re.compile(
    # A$ is Australian dollars, not answer letter A.
    r"(?i)(?:likeliest wrong answer is|correct(?: answer)? is|answer is|option|choice|letter)\s+[abcd](?!\$)\b"
    r"|\b[abcd]\)"
)


def parse_mcqs(text: str) -> list[dict]:
    body = text.split("## Multiple-choice questions", 1)[1].split("## Short-answer", 1)[0]
    items = []
    for block in re.split(r"\n(?=\d+\. )", body):
        m = re.match(r"(\d+)\. ", block)
        if not m:
            continue
        opts = {k: v.strip() for k, v in re.findall(r"^\s*([a-d])\) (.+)$", block, re.M)}
        corr_m = re.search(r"\*\*Correct:\*\*\s*([a-d])", block)
        expl_m = re.search(r"\*\*Explanation:\*\*\s*(.+)", block)
        items.append({
            "n": int(m.group(1)),
            "opts": opts,
            "correct": corr_m.group(1) if corr_m else "",
            "expl": expl_m.group(1) if expl_m else "",
        })
    return items


def check_letters_and_explanations(all_items: list[tuple[str, dict]]) -> list[str]:
    errs = []
    counts = {k: 0 for k in "abcd"}
    by_topic: dict[str, list[str]] = {}
    longest = 0
    for topic, item in all_items:
        corr = item["correct"]
        opts = item["opts"]
        if corr not in opts or len(opts) != 4:
            errs.append(f"{topic} q{item['n']}: need options a-d and a correct letter")
            continue
        counts[corr] += 1
        by_topic.setdefault(topic, []).append(corr)
        if LETTER_NAME.search(item["expl"]):
            errs.append(f"{topic} q{item['n']}: explanation names an answer letter")
        lens = {k: len(v) for k, v in opts.items()}
        mx = max(lens.values())
        if lens[corr] == mx and sum(v == mx for v in lens.values()) == 1:
            longest += 1
        others = max(lens[k] for k in lens if k != corr)
        if lens[corr] - others > 12:
            errs.append(
                f"{topic} q{item['n']}: correct option is {lens[corr] - others} characters longer than the next option"
            )
    total = sum(counts.values()) or 1
    for k, n in counts.items():
        share = n / total
        if share < 0.20 or share > 0.30:
            errs.append(f"letter {k} is {n}/{total} ({share:.0%}); each letter must be 20% to 30%")
    if longest / total > 0.30:
        errs.append(f"correct option is uniquely longest in {longest}/{total} questions (max 30%)")
    for topic, seq in by_topic.items():
        limit = 4 if len(seq) == 10 else 5
        for k in "abcd":
            if seq.count(k) > limit:
                errs.append(f"{topic}: letter {k} is correct {seq.count(k)} times (max {limit} in {len(seq)})")
        run = 1
        for i in range(1, len(seq)):
            run = run + 1 if seq[i] == seq[i - 1] else 1
            if run > 2:
                errs.append(f"{topic}: correct letter {seq[i]} appears more than twice in a row")
                break
    return errs


def situation_sets(text: str) -> list[tuple[str, set[float]]]:
    body = text.split("## Worked examples", 1)[1].split("## Multiple-choice", 1)[0]
    out = []
    for chunk in re.split(r"\n### ", "\n" + body):
        m = re.search(r"\*\*Situation:\*\*\s*(.+)", chunk)
        if not m:
            continue
        level = chunk.strip().split("\n", 1)[0]
        out.append((level, set(numbers_in(m.group(1)))))
    return out


def question_stems(text: str) -> list[tuple[str, set[float]]]:
    items = []
    body = text.split("## Multiple-choice questions", 1)[1].split("## Short-answer", 1)[0]
    for block in re.split(r"\n(?=\d+\. )", body):
        m = re.match(r"(\d+)\.\s+(.+)", block)
        if m:
            items.append((f"q{m.group(1)}", set(numbers_in(m.group(2)))))
    if "## Short-answer questions" in text:
        short = text.split("## Short-answer questions", 1)[1]
        for i, m in enumerate(re.finditer(r"\*\*Q:\*\*\s*(.+)", short), 1):
            items.append((f"short answer {i}", set(numbers_in(m.group(1)))))
    return items


def check_repeated_example_numbers(topic: str, text: str) -> list[str]:
    """Flag a question whose numbers include every given figure from a worked example."""
    errs = []
    situations = situation_sets(text)
    for name, qn in question_stems(text):
        for level, sn in situations:
            if len(sn) < 2:
                continue
            if sn <= qn:
                errs.append(
                    f"{topic} {name}: uses the same set of numbers as the {level} worked example ({', '.join(str(n) for n in sorted(sn))})"
                )
    return errs


def check_structure(topic: str, text: str) -> list[str]:
    errs = []
    if text.count("### Easy") != 1 or text.count("### Medium") != 1 or text.count("### Exam") != 1:
        errs.append(f"{topic}: need Easy, Medium and Exam worked examples")
    n_correct = len(re.findall(r"\*\*Correct:\*\*", text))
    if n_correct != 10:
        errs.append(f"{topic}: expected 10 multiple-choice questions, found {n_correct}")
    answers = re.findall(r"\*\*Model answer:\*\*\s*(.+)", text)
    if len(answers) != 3:
        errs.append(f"{topic}: expected 3 model answers, found {len(answers)}")
    for i, a in enumerate(answers, 1):
        wc = word_count(a)
        if wc > 80:
            errs.append(f"{topic}: model answer {i} has {wc} words (max 80)")
    if re.search(r"\bIT students\b", text, re.I):
        errs.append(f"{topic}: do not mention IT students")
    return errs


def main() -> int:
    print("Economics practice checker")
    print("Recomputes every calculated figure in the worked examples, quizzes and model answers.")
    print()
    failed = 0
    all_items: list[tuple[str, dict]] = []
    for topic in TOPICS:
        path = DIR / f"{topic}.md"
        if not path.exists():
            print(f"{topic}: missing")
            failed += 1
            continue
        text = path.read_text(encoding="utf-8")
        errs = check_structure(topic, text)
        errs.extend(check_repeated_example_numbers(topic, text))
        for item in parse_mcqs(text):
            all_items.append((topic, item))
        comps = computed_for(topic)
        computed_vals = {v for _, v in comps}
        pool = set(ALLOWED[topic]) | computed_vals
        print(f"=== {topic} ===")
        for label, value in comps:
            found = any(close_enough(n, value) for n in numbers_in(text))
            if not found:
                errs.append(f"{topic}: computed {label} = {value} not found in file")
            print(f"  {'OK' if found else 'MISSING':7} {label}: {value}")
        for n in numbers_in(text):
            if not in_set(n, pool):
                errs.append(f"{topic}: number {n} is not an input, rule or recomputed result")
        if errs:
            failed += len(errs)
            for e in errs:
                print("  FAIL", e)
        else:
            print(f"  PASS {topic}")
        print()

    letter_errs = check_letters_and_explanations(all_items)
    if letter_errs:
        failed += len(letter_errs)
        print("=== letters and explanations ===")
        for e in letter_errs:
            print("  FAIL", e)
        print()
    else:
        counts = {k: 0 for k in "abcd"}
        for _, item in all_items:
            counts[item["correct"]] += 1
        print("Answer letters:", ", ".join(f"{k} {counts[k]}" for k in "abcd"))
        print()

    if failed:
        print(f"RESULT: FAIL ({failed} problem(s))")
        return 1
    print("RESULT: PASS — every recomputed figure matches the files")
    return 0


if __name__ == "__main__":
    sys.exit(main())
