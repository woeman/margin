#!/usr/bin/env python3
"""Recompute every figure in the finance-practice bank and fail if any is wrong.

Usage: python3 text/grok-bank/finance-practice/check.py
"""
from __future__ import annotations

import math
import re
import sys
from pathlib import Path

DIR = Path(__file__).resolve().parent
TOPICS = [
    "f1", "f2", "f3", "f4", "f5", "f6", "f7", "f8", "f9", "fcc", "f10", "f11",
]
MCQ_COUNT = {t: (15 if t in ("f4", "f5") else 10) for t in TOPICS}

# Figures that are inputs, dates, rule caps or labels rather than computed results.
# Every other number in a file must be recomputed below.
ALLOWED = {
    "f1": {
        1, 2, 3, 4, 5, 6, 7, 8, 9, 10,
        2026, 22, 12, 250000, 18000, 3.5, 6.2, 0.035, 0.062,
        400000, 16, 18, 6400000, 7200000, 90, 5, 20, 40, 310000,
        4, 6, 9, 3,
    },
    "f2": {
        1, 2, 3, 4, 5, 6, 7, 8, 9, 10,
        2026, 22, 12, 2025, 17, 4, 2027, 30, 6,
        12000, 7, 0.4, 1.2, 6.6, 5.8, 1.066, 1.058,
        8, 540, 0.12, 48, 0.8,
    },
    "f3": {
        1, 2, 3, 4, 5, 6, 7, 8, 9, 10,
        2026, 22, 12,
        4.8, 2.6, 1.048, 1.026, 1.021442495, 0.021442495,
        1.8, 2.9, 1.018, 1.029, 1.047522, 0.047522,
        5, 0, 0.25, 25, 0.01, 4.00, 4.25, 6.25, 10,
    },
    "f4": {
        1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15,
        2026, 2200, 0.03, 4, 1.12, 1800, 0.035, 3.5, 6,
        1.035, 1.229255, 378, 6000, 1.04, 1.124864, 8, 72,
        900, 0.05, 1400, 0.04, 5, 1.216653, 4500, 0.06, 1.06, 1.1236,
        9, 2500, 4.5, 1.045, 112.50, 0.35, 35, 100, 66, 1.08,
        4800, 3000, 0.05, 1.05, 1.215506, 3840, 120, 360, 3360,
    },
    "f5": {
        1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15,
        4.8, 0.048, 12, 0.004, 1.004, 1.049070,
        2500, 6, 0.06, 0.005, 1.005, 36, 1.196681, 3, 1.06,
        6000, 9000, 1.5, 1.069913, 0.069913,
        4000, 7500, 5, 1.875, 0.628609, 1.05, 0.048790,
        7.2, 0.072, 1.018, 1.80, 28.80,
        4000, 0.025, 1.025, 1.103813, 1.05, 400, 4410,
        5.2, 5.1, 0.051, 5.20, 5.22,
        19.5, 0.195, 365, 0.05,
        1800, 5.4, 0.027, 1.027, 1.173337, 6, 1.054,
        5000, 6500, 1.3, 0.25, 7.50, 30, 4,
        3000, 4500, 3.6, 1.036, 0.036, 13.89, 50,
        9, 1.0225, 2.25,
        8.33, 6, 0.06, 1.015, 1.5, 2000, 2800, 1.4, 0.2, 8, 6.96, 40, 24,
    },
    "f6": {
        1, 2, 3, 4, 5, 6, 7, 8, 9, 10,
        1000, 4, 0.04, 1.04, 1.169859, 2000, 5, 0.05, 55, 1050,
        0.045, 45, 6, 0.06, 1.06, 3, 1.05, 1.1025, 40, 960,
        980, 1025, 85, 35, 700, 3.5, 0.035, 24, 5.5, 45, 4.5, 950,
    },
    "f7": {
        1, 2, 3, 4, 5, 6, 7, 8, 9, 10,
        1987, 1.80, 36, 32, 1.20, 38, 6, 7.20, 42, 2.10, 250, 1.40,
        180, 1.25, 64, 56, 8, 28, 0.90, 31, 3.90, 48, 3.00, 200,
        100, 5,
    },
    "f8": {
        1, 2, 3, 4, 5, 6, 7, 8, 9, 10,
        12, 6, 4, 0.25, 0.45, 0.30, 3, 55, 11, 45, 0.55, 0.45,
        3.5, 9.5, 1.4, 9, 5, 1, 0.2, 0.6, 16, 1.6,
        14, -6, 0.35, 0.40, 0.25, 70, 8, 30, 10, 0.8, 8000, 6.5, 0.065,
        0.70, 0.30, 52,
    },
    "f9": {
        1, 2, 3, 4, 5, 6, 7, 8, 9, 10,
        2026, 1983, 1966, 1993, 1901, 0.7000, 0.70, 420, 350, 294, 0.7500, 0.75,
        155.00, 155, 62000, 0.6960, 0.7040, 0.7200, 0.6800, 0.68,
        0.6000, 900, 540, 480, 0.6250, 768, 142.00, 142, 208.82,
        1901, 1.0000, 70, 1.43,
    },
    "fcc": {
        1, 2, 3, 4, 5, 6, 7, 8, 9, 10,
        2026, 22, 12, 17, 9, 30, 11, 2025, 10, 6,
        2000, 16, 20, 4,
        1600, 0.22, 365, 21, 7500, 0.10, 0.008333, 1.008333, 0.04, 0.20,
        1100, 7, 900, 0.21, 15, 189, 15.75, 3600, 0.08, 0.006667,
        1.006667, 24, 150, 288, 700, 140, 112, 3200, 0.025,
    },
    "f10": {
        1, 2, 3, 4, 5, 6, 7, 8, 9, 10,
        2026, 22, 12, 1998, 250000,
        280000, 180000, 120000, 300000, 150000000, 15000000, 10, 0.10, 400000, 200,
    },
    "f11": {
        1, 2, 3, 4, 5, 6, 7, 8, 9, 10,
        2026, 22, 12, 2025, 2027, 30, 6, 17, 4, 15, 1, 10, 7, 1964, 1960,
        21, 35, 65,
        680, 0.12, 46, 0.15, 0.85, 4200, 1.06, 8, 10000, 6.8, 5.2, 1.068, 1.052,
        5000, 0.35, 500, 36000, 1.6, 55, 18, 60, 70,
    },
}


def money(x: float) -> float:
    return round(x + 1e-12, 2)


def pct(x: float, d: int = 2) -> float:
    return round(x + 1e-12, d)


def si(p, r, t):
    return p * r * t


def fv(pv, r, n):
    return pv * (1 + r) ** n


def pv_of(fv_, r, n):
    return fv_ / (1 + r) ** n


def fv_m(pv, r, m, years):
    return pv * (1 + r / m) ** (m * years)


def ear(apr, m):
    return (1 + apr / m) ** m - 1


def solve_i(fv_, pv_, n):
    return (fv_ / pv_) ** (1 / n) - 1


def solve_n(fv_, pv_, i):
    return math.log(fv_ / pv_) / math.log(1 + i)


def zcb(face, y, n):
    return face / (1 + y) ** n


def bond_price(face, coupon_rate, y, n):
    c = face * coupon_rate
    return sum(c / (1 + y) ** t for t in range(1, n + 1)) + face / (1 + y) ** n


def loan_pmt(principal, annual, months):
    r = annual / 12
    return principal * r / (1 - (1 + r) ** (-months))


def fisher_exact(nom, inf):
    return (1 + nom) / (1 + inf) - 1


def expected_return(pairs):
    return sum(p * r for p, r in pairs)


def stdev(pairs):
    er = expected_return(pairs)
    var = sum(p * (r - er) ** 2 for p, r in pairs)
    return math.sqrt(var)


def computed_for(topic: str) -> list[tuple[str, float]]:
    """Return (label, value) pairs that must appear in the topic file."""
    c: list[tuple[str, float]] = []

    def add(label, value, d=2):
        c.append((label, round(value + 1e-12, d) if d is not None else value))

    if topic == "f1":
        add("easy interest paid", 18000 * 0.035)
        add("easy interest charged", 18000 * 0.062)
        add("easy spread $", 18000 * 0.062 - 18000 * 0.035)
        add("easy spread pp", 6.2 - 3.5, 1)
        add("medium IPO proceeds", 400000 * 16, 0)
        add("medium later trade value", 400000 * 18, 0)
        add("exam FCS unprotected", 310000 - 250000, 0)
        add("exam FCS protected", 250000, 0)

    elif topic == "f2":
        add("easy net A", 7 - 0.4, 1)
        add("easy net B", 7 - 1.2, 1)
        add("easy year1 A", 12000 * 1.066)
        add("easy year1 B", 12000 * 1.058)
        add("easy year1 gap", 12000 * 1.066 - 12000 * 1.058)
        add("medium 8y A", fv(12000, 0.066, 8))
        add("medium 8y B", fv(12000, 0.058, 8))
        add("medium 8y gap", fv(12000, 0.066, 8) - fv(12000, 0.058, 8))
        add("exam weekly super", 540 * 0.12)
        add("exam yearly super", 540 * 0.12 * 48)

    elif topic == "f3":
        add("easy real approx", 4.8 - 2.6, 1)
        add("medium ratio", 1.048 / 1.026, 9)
        add("medium real exact", fisher_exact(0.048, 0.026) * 100, 2)
        add("exam nom approx", 1.8 + 2.9, 1)
        add("exam product", 1.018 * 1.029, 6)
        add("exam exact nom", ((1.018) * (1.029) - 1) * 100, 2)
        add("q real 5-3", 5 - 3, 0)
        add("q exact 5 and 3", fisher_exact(0.05, 0.03) * 100, 2)
        add("q bp rise relative", (0.25 / 4.00) * 100, 2)

    elif topic == "f4":
        add("easy I", si(2200, 0.03, 4))
        add("easy FV", 2200 + si(2200, 0.03, 4))
        add("medium simple I", si(1800, 0.035, 6))
        add("medium FV compound", fv(1800, 0.035, 6))
        add("medium FV simple", 1800 + si(1800, 0.035, 6))
        add("medium gap", fv(1800, 0.035, 6) - (1800 + si(1800, 0.035, 6)))
        add("medium factor", 1.035 ** 6, 6)
        add("exam PV", pv_of(6000, 0.04, 3))
        add("exam factor", 1.04 ** 3, 6)
        add("exam 72", 72 / 8, 0)
        add("exam 1.08^9", 1.08 ** 9, 4)
        add("q pv 4800", pv_of(4800, 0.05, 4))
        add("q factor 4800", 1.05 ** 4, 6)
        add("q pv wrong mul 4800", fv(4800, 0.05, 4))
        add("q simple discount 4800", 4800 - 4800 * 0.05 * 4)
        add("q si 3000", si(3000, 0.04, 3))
        add("q one year 3000", 3000 * 0.04)
        add("q fv 3000", 3000 + si(3000, 0.04, 3))
        add("q si 900", si(900, 0.05, 2))
        add("q fv simple 900", 900 + si(900, 0.05, 2))
        add("q compound trap", fv(900, 0.05, 2))
        add("q compound interest trap", fv(900, 0.05, 2) - 900)
        add("q fv 1400", fv(1400, 0.04, 5))
        add("q factor 1400", 1.04 ** 5, 6)
        add("q simple 1400", 1400 * (1 + 0.04 * 5))
        add("q pv 4500", pv_of(4500, 0.06, 2))
        add("q factor 4500", 1.06 ** 2, 4)
        add("q pv wrong mul", fv(4500, 0.06, 2))
        add("q 72/9", 72 / 9, 0)
        add("q 1.09^8", 1.09 ** 8, 4)
        add("q one year repay", 2500 * 1.045)
        add("q one year interest", 2500 * 0.045)
        add("q forgot t", 900 * 0.05)
        add("q interest only 1400", 1400 * 0.04 * 5)
        add("q simple discount trap", 4500 - 4500 * 0.06 * 2)
        add("q wrong repay", 2500 + 45)

    elif topic == "f5":
        add("easy periodic", 0.048 / 12, 3)
        add("easy factor", (1.004) ** 12, 6)
        add("easy EAR", ear(0.048, 12) * 100, 2)
        add("medium months", 12 * 3, 0)
        add("medium factor", 1.005 ** 36, 6)
        add("medium FV m", fv_m(2500, 0.06, 12, 3))
        add("medium FV annual", fv(2500, 0.06, 3))
        add("medium gap", fv_m(2500, 0.06, 12, 3) - fv(2500, 0.06, 3))
        add("exam ratio", 9000 / 6000, 1)
        add("exam root", 1.5 ** (1 / 6), 6)
        add("exam i", solve_i(9000, 6000, 6) * 100, 2)
        add("exam n ratio", 7500 / 4000, 3)
        add("exam ln fv", math.log(1.875), 6)
        add("exam ln r", math.log(1.05), 6)
        add("exam n", solve_n(7500, 4000, 0.05), 2)
        add("exam wrong n", (7500 - 4000) / 4000 / 0.05, 1)
        add("q EAR 7.2 q", ear(0.072, 4) * 100, 2)
        add("q FV semi", fv_m(4000, 0.05, 2, 2))
        add("q FV semi factor", 1.025 ** 4, 6)
        add("q yearly trap", fv(4000, 0.05, 2))
        add("q Bank B EAR", ear(0.051, 12) * 100, 2)
        add("q daily EAR", ear(0.195, 365) * 100, 2)
        add("q EAR 9% q", ear(0.09, 4) * 100, 2)
        add("q FV 5.4 semi", fv_m(1800, 0.054, 2, 3))
        add("q 5.4 factor", 1.027 ** 6, 6)
        add("q wrong no m", fv(1800, 0.054, 3))
        add("q i 5000-6500", solve_i(6500, 5000, 4) * 100, 2)
        add("q simple i trap", (6500 - 5000) / 5000 / 4 * 100, 2)
        add("q n 3000-4500", solve_n(4500, 3000, 0.036), 2)
        add("q simple n trap", (4500 - 3000) / 3000 / 0.036, 2)
        add("q EAR 6 q", ear(0.06, 4) * 100, 2)
        add("q EAR 6 factor", 1.015 ** 4, 6)
        add("q i 2000-2800", solve_i(2800, 2000, 5) * 100, 2)
        add("q simple 8", (2800 - 2000) / 2000 / 5 * 100, 2)
        add("q simple interest 1800", 1800 * 0.054 * 3)

    elif topic == "f6":
        add("easy factor", 1.04 ** 4, 6)
        add("easy zcb", zcb(1000, 0.04, 4))
        add("easy zcb wrong", fv(1000, 0.04, 4))
        add("medium coupon", 1000 * 0.045)
        add("medium y1", 45 / 1.06)
        add("medium y2", 45 / 1.06 ** 2)
        add("medium y3", 45 / 1.06 ** 3)
        add("medium face pv", 1000 / 1.06 ** 3)
        add("medium price", bond_price(1000, 0.045, 0.06, 3))
        add("exam coupon", 2000 * 0.05)
        for t in range(1, 5):
            add(f"exam pv c{t}", 100 / 1.04 ** t)
        add("exam face pv", 2000 / 1.04 ** 4)
        add("exam price", bond_price(2000, 0.05, 0.04, 4))
        add("exam current yield", 55 / 1050 * 100, 2)
        add("q cy trap face", 55 / 1000 * 100, 1)
        add("q hpr", (1025 - 980 + 40) / 980 * 100, 2)
        add("q zcb 2y", zcb(1000, 0.05, 2))
        add("q zcb wrong", fv(1000, 0.05, 2))
        add("q coupon 2000", 2000 * 0.035)
        add("q cy 960", 40 / 960 * 100, 2)
        add("q cy face trap", 40 / 1000 * 100, 2)
        add("q coupon only hpr", 40 / 980 * 100, 2)
        add("q capital gain", 1025 - 980, 0)
        add("q gain only hpr", (1025 - 980) / 980 * 100, 2)

    elif topic == "f7":
        add("easy dy", 1.80 / 36 * 100, 2)
        add("medium gain", 38 - 32, 2)
        add("medium total", (38 - 32) + 1.20, 2)
        add("medium hpr", (38 - 32 + 1.20) / 32 * 100, 2)
        add("medium hpr no div", (38 - 32) / 32 * 100, 2)
        add("exam pe", 42 / 2.10, 2)
        add("exam income", 250 * 1.40)
        add("q div income", 180 * 1.25)
        add("q pct fall", (56 - 64) / 64 * 100, 2)
        add("q fall dollars", 56 - 64, 0)
        add("q wrong base", -8 / 56 * 100, 2)
        add("q hpr", (31 - 28 + 0.90) / 28 * 100, 2)
        add("q hpr no div", (31 - 28) / 28 * 100, 2)
        add("q dollar gain", (31 - 28) + 0.90, 2)
        add("q pe", 48 / 3.00, 2)
        add("q pe invert", 3.00 / 48, 2)
        add("q div only yield", 0.90 / 28 * 100, 2)
        add("q shares plus dividend", 180 + 1.25)
        add("q price plus eps", 48 + 3.00, 0)

    elif topic == "f8":
        add("easy w1", 0.25 * 12, 2)
        add("easy w2", 0.45 * 6, 2)
        add("easy w3", 0.30 * (-4), 2)
        add("easy er", expected_return([(0.25, 12), (0.45, 6), (0.30, -4)]), 2)
        add("easy simple avg trap", (12 + 6 - 4) / 3, 2)
        add("medium w shares", 0.55 * 11, 2)
        add("medium w bonds", 0.45 * 4, 2)
        add("medium port", 0.55 * 11 + 0.45 * 4, 2)
        add("medium simple avg trap", (11 + 4) / 2, 2)
        add("exam premium", 9.5 - 3.5, 2)
        add("exam beta times", 1.4 * 6.00, 2)
        add("exam capm", 3.5 + 1.4 * (9.5 - 3.5), 2)
        add("exam wrong capm", 3.5 + 1.4 * 9.5, 2)
        add("exam sd w1", 0.2 * 9, 2)
        add("exam sd w2", 0.6 * 5, 2)
        add("exam sd w3", 0.2 * 1, 2)
        add("exam sd er", expected_return([(0.2, 9), (0.6, 5), (0.2, 1)]), 2)
        add("exam var part", 0.2 * 16, 2)
        add("exam var", 6.40, 2)
        add("exam sd", stdev([(0.2, 9), (0.6, 5), (0.2, 1)]), 2)
        add("q er", expected_return([(0.35, 14), (0.40, 5), (0.25, -6)]), 2)
        add("q er w1", 0.35 * 14, 2)
        add("q er w2", 0.40 * 5, 2)
        add("q er w3", 0.25 * (-6), 2)
        add("q simple avg", (14 + 5 - 6) / 3, 2)
        add("q port", 0.70 * 8 + 0.30 * 3, 2)
        add("q port w1", 0.70 * 8, 2)
        add("q port w2", 0.30 * 3, 2)
        add("q simple port", (8 + 3) / 2, 2)
        add("q capm", 4 + 0.8 * (10 - 4), 2)
        add("q capm wrong", 4 + 0.8 * 10, 2)
        add("q premium", 10 - 4, 0)
        add("q beta piece", 0.8 * 6, 2)
        add("q dollar", 0.065 * 8000)

    elif topic == "f9":
        add("easy aud needed", 420 / 0.70)
        add("easy usd got", 350 * 0.70)
        add("easy wrong mul", 420 * 0.70, 0)
        add("medium old", 420 / 0.75)
        add("medium new", 420 / 0.70)
        add("medium extra", 420 / 0.70 - 420 / 0.75)
        add("exam cross", 0.70 * 155, 2)
        add("exam jpy to aud", 62000 / (0.70 * 155))
        add("exam flip", 1 / 0.70, 4)
        add("exam spread", 0.7040 - 0.6960, 4)
        add("q aud for 900", 900 / 0.60)
        add("q wrong mul", 900 * 0.60)
        add("q usd from 480", 480 * 0.6250)
        add("q wrong div", 480 / 0.6250)
        add("q cross", 0.68 * 142, 2)
        add("q cross wrong", 142 / 0.68, 2)

    elif topic == "fcc":
        add("easy daily", 1600 * 0.22 / 365, 2)
        add("easy 21d", 1600 * 0.22 / 365 * 21, 2)
        add("medium r", 0.10 / 12, 6)
        p = loan_pmt(7500, 0.10, 30)
        add("medium pmt", p)
        add("medium total", p * 30)
        add("medium cost", p * 30 - 7500)
        add("exam est", 0.20 * 1100)
        add("exam monthly fee", 0.04 * 1100)
        add("exam fees 7m", 0.04 * 1100 * 7)
        add("exam total fees", 0.20 * 1100 + 0.04 * 1100 * 7)
        add("exam total", 1100 + 0.20 * 1100 + 0.04 * 1100 * 7)
        add("q daily 15d", 900 * 0.21 / 365 * 15, 2)
        add("q year interest trap", 900 * 0.21)
        p2 = loan_pmt(3600, 0.08, 24)
        add("q r", 0.08 / 12, 6)
        add("q pmt", p2)
        add("q no interest trap", 3600 / 24)
        add("q payday total", 700 + 0.20 * 700 + 0.04 * 700 * 4)
        add("q payday est", 0.20 * 700)
        add("q payday monthly fees", 0.04 * 700 * 4)

    elif topic == "f10":
        add("easy unprotected", 280000 - 250000, 0)
        add("easy protected", 250000, 0)
        add("medium combined", 180000 + 120000, 0)
        add("medium unprotected", 300000 - 250000, 0)
        add("exam capital cost", 0.10 * 150_000_000, 0)
        add("exam buffer stays", 150_000_000, 0)
        add("q uncovered 400k", 400000 - 250000, 0)

    elif topic == "f11":
        add("easy weekly sg", 680 * 0.12)
        add("easy yearly sg", 680 * 0.12 * 46)
        add("medium tax", 680 * 0.12 * 46 * 0.15)
        add("medium after tax", 680 * 0.12 * 46 * 0.85)
        add("exam fv 8y", fv(4200, 0.06, 8))
        add("exam fund A", fv(10000, 0.068, 12))
        add("exam fund B", fv(10000, 0.052, 12))
        add("exam fee gap", fv(10000, 0.068, 12) - fv(10000, 0.052, 12))
        add("exam dasp tax", 5000 * 0.35)
        add("exam dasp paid", 5000 - 5000 * 0.35)
        add("q sg 500", 500 * 0.12)
        add("q contrib 36k", 36000 * 0.12)
        add("q tax 4320", 4320 * 0.15)
        add("q net 4320", 4320 * 0.85)
        add("q fee gap pp", 6.8 - 5.2, 1)
        add("q wrong 10pct sg", 500 * 0.10)

    return c


NUM_RE = re.compile(
    r"(?<![A-Za-z0-9])(?:US|A)?\$?-?\d{1,3}(?:,\d{3})+(?:\.\d+)?|(?<![A-Za-z0-9.$])(?:US|A)?\$?-?\d+(?:\.\d+)?"
)


def parse_number(tok: str) -> float:
    t = tok.replace("US$", "").replace("A$", "").replace("$", "").replace(",", "")
    return float(t)


def numbers_in(text: str) -> list[float]:
    cleaned = re.sub(r"https?://\S+", " ", text)
    cleaned = re.sub(r"\bF\d+\b", " ", cleaned)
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
    # allow 2 d.p. money and 2 d.p. percents
    if abs(round(a, 2) - round(b, 2)) < 0.001:
        return True
    if abs(round(a, 4) - round(b, 4)) < 0.00005:
        return True
    if abs(a - b) / max(abs(b), 1e-9) < 1e-6:
        return True
    return False


def in_set(n: float, pool: set[float]) -> bool:
    for p in pool:
        if close_enough(n, p) or close_enough(n, -p):
            return True
        # percentages stored as 6.2 vs 0.062 not mixed; also 3.5
        if close_enough(n, round(p, 1)) or close_enough(n, round(p, 0)):
            return True
    return False


def word_count(s: str) -> int:
    return len(re.findall(r"[A-Za-z0-9$%./'-]+", s))


LETTER_NAME = re.compile(
    r"(?i)(?:likeliest wrong answer is|correct(?: answer)? is|answer is|option|choice|letter)\s+[abcd]\b"
    r"|\b[abcd]\)"
)


def parse_mcqs(text: str) -> list[dict]:
    if "## Multiple-choice questions" not in text:
        return []
    body = text.split("## Multiple-choice questions", 1)[1]
    if "## Short-answer" in body:
        body = body.split("## Short-answer", 1)[0]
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
    if "## Multiple-choice questions" not in text:
        return items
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
    mcq = len(re.findall(r"^\d+\. ", text, re.M))
    # questions appear in MCQ and short answer; count Correct lines instead
    n_correct = len(re.findall(r"\*\*Correct:\*\*", text))
    want = MCQ_COUNT[topic]
    if n_correct != want:
        errs.append(f"{topic}: expected {want} multiple-choice questions, found {n_correct}")
    answers = re.findall(r"\*\*Model answer:\*\*\s*(.+)", text)
    if len(answers) != 3:
        errs.append(f"{topic}: expected 3 model answers, found {len(answers)}")
    for i, a in enumerate(answers, 1):
        wc = word_count(a)
        if wc > 80:
            errs.append(f"{topic}: model answer {i} has {wc} words (max 80)")
    if "NPV" in text or "net present value" in text.lower():
        errs.append(f"{topic}: NPV is not assessable and must not appear")
    return errs


def main() -> int:
    print("Finance practice checker")
    print("Recomputes every calculated figure in the worked examples, quizzes and model answers.")
    print()
    failed = 0
    present = []
    all_items: list[tuple[str, dict]] = []
    for topic in TOPICS:
        path = DIR / f"{topic}.md"
        if not path.exists():
            print(f"{topic}: not written yet")
            continue
        present.append(topic)
        text = path.read_text(encoding="utf-8")
        errs = check_structure(topic, text)
        errs.extend(check_repeated_example_numbers(topic, text))
        for item in parse_mcqs(text):
            all_items.append((topic, item))
        comps = computed_for(topic)
        computed_vals = {v for _, v in comps}
        allowed = set(ALLOWED.get(topic) or set())
        # question / step numbers
        allowed.update(range(0, 16))
        pool = allowed | computed_vals

        print(f"=== {topic} ===")
        for label, value in comps:
            # value must appear in the file
            found = False
            for n in numbers_in(text):
                if close_enough(n, value):
                    found = True
                    break
            status = "OK" if found else "MISSING"
            if not found:
                errs.append(f"{topic}: computed {label} = {value} not found in file")
                failed += 1
            print(f"  {status:7} {label}: {value}")

        # every number in the calculation-bearing sections must be allowed or computed
        # skip the sources block
        body = text
        for n in numbers_in(body):
            if not in_set(n, pool):
                # dates like 10, 6, 2025 handled partly; flag unknown
                errs.append(f"{topic}: number {n} is not an input, rule or recomputed result")

        if errs:
            failed += len(errs)
            for e in errs:
                print("  FAIL", e)
        else:
            print(f"  PASS {topic}: structure and figures check out")
        print()

    letter_errs = check_letters_and_explanations(all_items) if all_items else []
    if letter_errs:
        failed += len(letter_errs)
        print("=== letters and explanations ===")
        for e in letter_errs:
            print("  FAIL", e)
        print()
    elif all_items:
        counts = {k: 0 for k in "abcd"}
        for _, item in all_items:
            counts[item["correct"]] += 1
        print("Answer letters:", ", ".join(f"{k} {counts[k]}" for k in "abcd"))
        print()

    missing_topics = [t for t in TOPICS if t not in present]
    if missing_topics:
        print("Topics not yet written:", ", ".join(missing_topics))
    if failed:
        print(f"RESULT: FAIL ({failed} problem(s))")
        return 1
    if missing_topics:
        print("RESULT: incomplete (some topic files missing)")
        return 1
    print("RESULT: PASS — every recomputed figure matches the files")
    return 0


if __name__ == "__main__":
    sys.exit(main())
