#!/usr/bin/env python3
"""
EssayDot Lightweight Grading Regression Verifier (stdlib only, Python 3.8+)

Validates any EssayDot grading JSON against the project's non-negotiable redlines:
  1. Valid JSON with zero NaN/Infinity and numeric (non-boolean) score
  2. Strict two-tier separation (Tier 1 issues vs Tier 2 upgrades); zero errors is allowed
  3. Every issues[i].original appears verbatim in originalText
  4. Zero em dashes and zero banned AI-cliche phrases in upgradedText & modelText
  5. Exactly 4 practiceQuestions, each with 4 options and answerIndex in 0..3
  6. Every Tier 1 item has a known ruleKey and a hint that does not give the answer away
  7. Clean end-to-end render via render_report.py with CSP connect-src 'none'

Usage:
  python3 evals/verify_grading.py skill-package/essaydot-skill/examples/sample-grading.json
"""
from __future__ import annotations

import json
import math
import re
import subprocess
import sys
import tempfile
from pathlib import Path

REPO_ROOT = Path(__file__).resolve().parent.parent
SCHEMA = json.loads((REPO_ROOT / "skill-package" / "essaydot-skill" / "schema" / "grading.schema.json").read_text(encoding="utf-8"))
RULE_KEYS = SCHEMA["properties"]["issues"]["items"]["properties"]["ruleKey"]["enum"]

BANNED_PHRASES = [
    "—",
    "delve",
    "tapestry",
    "beacon",
    "testament",
    "in today's fast-paced world",
    "plays a pivotal role",
]


def reject_non_standard(token: str) -> None:
    raise ValueError(f"Non-standard JSON constant not allowed: {token}")


def has_words(text: str, part: str) -> bool:
    return re.search(r"(?<!\w)" + re.escape(part.lower()) + r"(?!\w)", text.lower()) is not None


def count_words(text: str) -> int:
    return len([w for w in re.split(r"\s+", text.strip()) if w])


def verify_grading(json_path: Path) -> list[str]:
    failures: list[str] = []
    raw = json_path.read_text(encoding="utf-8-sig")
    data = json.loads(raw, parse_constant=reject_non_standard)

    # 1. Core fields & numeric score
    score = data.get("score")
    if isinstance(score, bool) or not isinstance(score, (int, float)) or not math.isfinite(score):
        failures.append(f"Invalid score value: {score!r}")

    orig = str(data.get("originalText") or "")
    if not orig.strip():
        failures.append("originalText is empty")

    # 2. Strict two-tier separation & verbatim match
    issues = data.get("issues") or []
    upgrades = data.get("upgrades") or []
    # An essay with no real errors is valid: issues may be [], but then nothing may be "fixed".
    if not isinstance(data.get("issues"), list):
        failures.append("Tier 1 issues must be a list (use [] when there are no errors)")
    elif not issues and str(data.get("minimalFixText") or "").split() != orig.split():
        failures.append("issues is empty, so minimalFixText must match originalText")
    if not upgrades:
        failures.append("Tier 2 upgrades list is empty")

    issue_originals: set[str] = set()
    for idx, item in enumerate(issues):
        if not isinstance(item, dict):
            failures.append(f"issues[{idx}] is not an object: {type(item).__name__}")
            continue
        sub = str(item.get("original") or "")
        reason = str(item.get("reason") or "").strip()
        if not sub or sub not in orig:
            failures.append(f"issues[{idx}].original is not verbatim in originalText: {sub!r}")
        if not reason:
            failures.append(f"issues[{idx}].reason is empty")
        if sub and sub == str(item.get("fix") or ""):
            failures.append(f"issues[{idx}] changes nothing: {sub!r}")
        issue_originals.add(sub.strip().lower())
        if item.get("ruleKey") not in RULE_KEYS:
            failures.append(f"issues[{idx}].ruleKey is missing or unknown: {item.get('ruleKey')!r}")
        hint = str(item.get("hint") or "").strip()
        fix = str(item.get("fix") or "").strip()
        if not hint:
            failures.append(f"issues[{idx}].hint is empty")
        elif fix and not has_words(sub, fix) and has_words(hint, fix):
            failures.append(f"issues[{idx}].hint gives the answer away: {fix!r}")

    for idx, dim in enumerate(data.get("dimensions") or []):
        if not isinstance(dim, dict) or not str(dim.get("note") or "").strip():
            failures.append(f"dimensions[{idx}].note is empty: every score needs evidence")

    for idx, up in enumerate(upgrades):
        if not isinstance(up, dict):
            failures.append(f"upgrades[{idx}] is not an object: {type(up).__name__}")
            continue
        sub = str(up.get("original") or "").strip().lower()
        if sub and sub in issue_originals:
            failures.append(f"Tier collision: upgrades[{idx}] duplicates a Tier 1 issue ({sub!r})")

    # 3. Natural, non-AI English check
    model_pack = data.get("modelPack") or {}
    for label, text in [
        ("upgradedText", str(data.get("upgradedText") or "")),
        ("modelPack.modelText", str(model_pack.get("modelText") or "")),
    ]:
        if not text.strip():
            failures.append(f"{label} is empty")
            continue
        low = text.lower()
        for banned in BANNED_PHRASES:
            if banned in low:
                failures.append(f"{label} contains banned phrase/character: {banned!r}")

    # 4. Model pack structure & patterns
    if len(model_pack.get("patterns") or []) < 3:
        failures.append("modelPack.patterns must have at least 3 topic-matched patterns")

    # 5. Practice MCQs
    qs = data.get("practiceQuestions") or []
    if len(qs) != 4:
        failures.append(f"Expected 4 practiceQuestions, got {len(qs)}")
    for idx, q in enumerate(qs):
        if not isinstance(q, dict):
            failures.append(f"practiceQuestions[{idx}] is not an object: {type(q).__name__}")
            continue
        opts = q.get("options") or []
        ans = q.get("answerIndex")
        if len(opts) != 4:
            failures.append(f"practiceQuestions[{idx}] must have 4 options, got {len(opts)}")
        if isinstance(ans, bool) or not isinstance(ans, int) or not (0 <= ans <= 3):
            failures.append(f"practiceQuestions[{idx}].answerIndex invalid: {ans!r}")

    # 7. End-to-end render check via render_report.py
    repo_root = Path(__file__).resolve().parent.parent
    renderer = repo_root / "skill-package" / "essaydot-skill" / "scripts" / "render_report.py"
    with tempfile.TemporaryDirectory() as tmpdir:
        out_html = Path(tmpdir) / "eval-report.html"
        res = subprocess.run(
            [sys.executable, str(renderer), str(json_path), "--output-file", str(out_html), "--no-open"],
            capture_output=True,
            text=True,
        )
        if res.returncode != 0:
            failures.append(f"render_report.py failed: {res.stderr.strip()}")
        elif not out_html.exists():
            failures.append("render_report.py did not create output HTML")
        else:
            html = out_html.read_text(encoding="utf-8")
            if "connect-src 'none'" not in html:
                failures.append("Rendered HTML missing strict CSP connect-src 'none'")
            if "__ESSAYDOT_DATA__" in html:
                failures.append("Rendered HTML still contains unreplaced placeholder")

    return failures


def main() -> int:
    if len(sys.argv) < 2:
        print("Usage: python3 evals/verify_grading.py <grading.json> [...]", file=sys.stderr)
        return 2

    all_ok = True
    for arg in sys.argv[1:]:
        path = Path(arg)
        errs = verify_grading(path)
        if errs:
            all_ok = False
            print(f"FAIL {path}:")
            for e in errs:
                print(f"  - {e}")
        else:
            data = json.loads(path.read_text(encoding="utf-8-sig"))
            wc = count_words(data.get("originalText", ""))
            print(f"PASS {path} (pack={data.get('packId')}, score={data.get('score')}, words={wc}, issues={len(data.get('issues') or [])}, upgrades={len(data.get('upgrades') or [])})")
    return 0 if all_ok else 1


if __name__ == "__main__":
    raise SystemExit(main())
