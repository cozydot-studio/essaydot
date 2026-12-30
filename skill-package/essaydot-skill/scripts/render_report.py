#!/usr/bin/env python3
"""
EssayDot Skill Helper: Zero-Copy-Paste Local HTML Red-Pen Report Generator
Stdlib-only (Python 3.8+). Reads an EssayDot grading JSON file (or stdin),
validates required fields against schema/grading.schema.json, renders a
standalone interactive Red-Pen Desk HTML file into ~/EssayDot/reports
(never polluting the user's git repo), appends metadata-only history to
~/EssayDot/reports/history.json, and opens it in the browser automatically.

Usage:
  cat grading.json | python3 /path/to/essaydot-skill/scripts/render_report.py
  python3 /path/to/essaydot-skill/scripts/render_report.py grading.json --no-open
  python3 /path/to/essaydot-skill/scripts/render_report.py --recent   # recurring weaknesses, no essay text
"""

from __future__ import annotations

import argparse
import datetime
import hashlib
import json
import math
import re
import sys
import webbrowser
from pathlib import Path


RULE_KEYS = (
    "tense", "agreement", "article", "noun-number", "preposition", "word-form",
    "verb-pattern", "spelling", "punctuation", "sentence-structure", "word-choice", "other",
)


def _has_words(text: str, part: str) -> bool:
    return re.search(r"(?<!\w)" + re.escape(part.strip().lower()) + r"(?!\w)", text.lower()) is not None


def rule_counts(issues: list) -> dict[str, int]:
    counts: dict[str, int] = {}
    for iss in issues:
        key = iss.get("ruleKey")
        if not key:
            continue
        key = key if key in RULE_KEYS else "other"
        counts[key] = counts.get(key, 0) + 1
    return counts


def load_history(hist_path: Path) -> list:
    try:
        history = json.loads(hist_path.read_text(encoding="utf-8"))
    except (OSError, ValueError):
        return []
    return [h for h in history if isinstance(h, dict)] if isinstance(history, list) else []


def print_recent(hist_path: Path, limit: int = 10) -> None:
    """Summarize recurring rule keys, newest essay first. Prints no essay text."""
    recent = [h for h in load_history(hist_path) if isinstance(h.get("ruleCounts"), dict)][:limit]
    if not recent:
        print("RECENT: no earlier essays with rule keys. Do not claim any history.")
        return
    print(f"RECENT: last {len(recent)} essays, newest first")
    for h in recent:
        found = ", ".join(f"{k} x{n}" for k, n in h["ruleCounts"].items()) or "no must-fix errors"
        print(f"  - {h.get('createdAt', '')} | {h.get('packId', '')} | {h.get('score')}/{h.get('maxScore')} | {found}")
    essays_with: dict[str, int] = {}
    for h in recent:
        for k in h["ruleCounts"]:
            essays_with[k] = essays_with.get(k, 0) + 1
    repeated = sorted((kv for kv in essays_with.items() if kv[1] > 1), key=lambda kv: -kv[1])
    print("RECURRING: " + (", ".join(f"{k} in {n} of {len(recent)} essays" for k, n in repeated) or "none"))


def _reject_json_constant(val: str) -> None:
    raise ValueError(f"Unsupported JSON constant: {val}")


def validate_payload(data: object) -> tuple[list[str], list[str]]:
    errs: list[str] = []
    warns: list[str] = []
    if not isinstance(data, dict):
        return (["Root JSON must be an object."], [])
    for key in ("originalText", "scoreReason", "minimalFixText"):
        if not isinstance(data.get(key), str) or not data.get(key).strip():
            errs.append(f"Missing or empty required string field: '{key}'")
    for key in ("score", "maxScore"):
        v = data.get(key)
        if isinstance(v, bool) or not isinstance(v, (int, float)) or not math.isfinite(v):
            errs.append(f"Missing or non-finite numeric required field: '{key}'")
    orig_text = data.get("originalText") if isinstance(data.get("originalText"), str) else ""
    if not isinstance(data.get("issues"), list):
        errs.append("Missing required array field: 'issues' (use [] if zero errors)")
    else:
        for i, iss in enumerate(data["issues"]):
            if (
                not isinstance(iss, dict)
                or not isinstance(iss.get("original"), str) or not iss["original"].strip()
                or not isinstance(iss.get("fix"), str) or not iss["fix"].strip()
                or not isinstance(iss.get("reason"), str) or not iss["reason"].strip()
            ):
                errs.append(f"issues[{i}] must be an object with non-empty 'original', 'fix', and 'reason'")
            elif orig_text and iss["original"] not in orig_text:
                warns.append(f"issues[{i}].original not found verbatim in originalText: {iss['original']!r}")
            if isinstance(iss, dict):
                hint, fix, orig = iss.get("hint"), iss.get("fix"), iss.get("original")
                if iss.get("ruleKey") is None:
                    warns.append(f"issues[{i}] has no 'ruleKey', so it cannot be tracked as a recurring weakness")
                elif iss["ruleKey"] not in RULE_KEYS:
                    warns.append(f"issues[{i}].ruleKey {iss['ruleKey']!r} is not one of: {', '.join(RULE_KEYS)}")
                if not isinstance(hint, str) or not hint.strip():
                    warns.append(f"issues[{i}] has no 'hint', so the student cannot try it first")
                elif isinstance(fix, str) and fix.strip() and isinstance(orig, str) and not _has_words(orig, fix) and _has_words(hint, fix):
                    warns.append(f"issues[{i}].hint gives the answer away: {fix!r}")
    if "practiceQuestions" in data and data["practiceQuestions"] is not None:
        if not isinstance(data["practiceQuestions"], list):
            errs.append("'practiceQuestions' must be an array")
        else:
            for i, q in enumerate(data["practiceQuestions"]):
                prompt = q.get("prompt") if isinstance(q, dict) else None
                opts = q.get("options") if isinstance(q, dict) else None
                ans = q.get("answerIndex") if isinstance(q, dict) else None
                if not isinstance(q, dict) or not isinstance(prompt, str) or not prompt.strip() or not isinstance(opts, list) or len(opts) != 4:
                    errs.append(f"practiceQuestions[{i}] requires non-empty 'prompt' and 'options' (array of 4 strings)")
                elif not isinstance(ans, int) or isinstance(ans, bool) or ans < 0 or ans >= len(opts):
                    errs.append(f"practiceQuestions[{i}].answerIndex must be an integer between 0 and {len(opts) - 1}")
    return (errs, warns)


def main() -> int:
    default_out = str(Path.home() / "EssayDot" / "reports")
    parser = argparse.ArgumentParser(description="Render an EssayDot grading JSON into a standalone HTML Red-Pen Desk.")
    parser.add_argument("json_file", nargs="?", help="Path to EssayDot grading JSON (reads stdin if omitted)")
    parser.add_argument("--out", default=default_out, help=f"Output directory (default: {default_out})")
    parser.add_argument("--output-file", help="Optional exact output HTML file path (skips history.json update)")
    parser.add_argument("--no-open", action="store_true", help="Do not automatically open the generated HTML in browser")
    parser.add_argument("--recent", action="store_true", help="Print recurring weaknesses from local history and exit")
    args = parser.parse_args()

    if args.recent:
        print_recent(Path(args.out).expanduser() / "history.json")
        return 0

    if args.json_file:
        p = Path(args.json_file).expanduser()
        if not p.exists():
            sys.stderr.write(f"Error: JSON file not found: {p}\n")
            return 1
        raw = p.read_text(encoding="utf-8-sig")
    else:
        raw = sys.stdin.buffer.read().decode("utf-8-sig")

    try:
        data = json.loads(raw, parse_constant=_reject_json_constant)
    except (json.JSONDecodeError, ValueError) as exc:
        sys.stderr.write(f"Error: Invalid JSON input ({exc}).\n")
        return 1

    errs, warns = validate_payload(data)
    for w in warns:
        sys.stderr.write(f"Warning: {w}\n")
    if errs:
        sys.stderr.write("Validation failed:\n" + "\n".join(f"  - {e}" for e in errs) + "\n")
        return 1

    data.setdefault("createdAt", datetime.datetime.now().strftime("%Y-%m-%d %H:%M"))

    skill_root = Path(__file__).resolve().parent.parent
    template_path = skill_root / "templates" / "report-template.html"
    if not template_path.exists():
        sys.stderr.write(f"Error: Report template not found: {template_path}\n")
        return 1
    template = template_path.read_text(encoding="utf-8")

    # Escape every '<' as \u003c so neither </script> nor <!--<script> can break the JSON block
    safe_json = json.dumps(data, ensure_ascii=False, allow_nan=False).replace("<", "\\u003c")
    html = template.replace("/*__ESSAYDOT_DATA__*/", safe_json, 1)

    if args.output_file:
        report_path = Path(args.output_file).expanduser().resolve()
        report_path.parent.mkdir(parents=True, exist_ok=True)
        report_path.write_text(html, encoding="utf-8")
        print(f"REPORT_PATH={report_path}")
        if not args.no_open:
            webbrowser.open(report_path.as_uri())
        return 0

    out_dir = Path(args.out).expanduser().resolve()
    out_dir.mkdir(parents=True, exist_ok=True)
    stamp = datetime.datetime.now().strftime("%Y%m%d-%H%M%S")
    report_path = out_dir / f"essaydot-report-{stamp}.html"
    suffix = 1
    while report_path.exists():
        report_path = out_dir / f"essaydot-report-{stamp}-{suffix}.html"
        suffix += 1
    report_path.write_text(html, encoding="utf-8")

    # Append privacy-safe metadata-only history locally inside ~/EssayDot/reports/history.json
    hist_path = out_dir / "history.json"
    if data.get("forOthers") is True:
        print(f"REPORT_PATH={report_path}")
        print("HISTORY_PATH=(not saved: this essay belongs to someone else)")
        if not args.no_open:
            webbrowser.open(report_path.as_uri())
        return 0
    # A short fingerprint, not the text: grading the same essay twice must not look like a recurring error.
    essay_id = hashlib.sha256(" ".join(data["originalText"].split()).encode("utf-8")).hexdigest()[:16]
    history = [h for h in load_history(hist_path) if h.get("essayId") != essay_id]
    if not history and hist_path.exists():
        try:
            readable = isinstance(json.loads(hist_path.read_text(encoding="utf-8")), list)
        except (OSError, ValueError):
            readable = False
        if not readable:
            backup = out_dir / f"history-unreadable-{stamp}.json"
            hist_path.replace(backup)
            sys.stderr.write(f"Warning: history.json could not be read. Kept a copy at {backup}\n")
    history.insert(0, {
        "essayId": essay_id,
        "createdAt": data["createdAt"],
        "packId": data.get("packId", ""),
        "packName": data.get("packName", ""),
        "score": data.get("score"),
        "maxScore": data.get("maxScore"),
        "reportFile": report_path.name,
        "topCategories": [iss.get("category", "") for iss in (data.get("issues") or [])[:5]],
        "ruleCounts": rule_counts(data.get("issues") or []),
    })
    hist_path.write_text(json.dumps(history[:200], ensure_ascii=False, indent=2), encoding="utf-8")

    print(f"REPORT_PATH={report_path}")
    print(f"HISTORY_PATH={hist_path}")
    if not args.no_open:
        webbrowser.open(report_path.as_uri())
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
