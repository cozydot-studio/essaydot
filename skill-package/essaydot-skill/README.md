# EssayDot (v9.9): Full Skill Pack (`essaydot-skill`)

Bring EssayDot's open 2026 exam scoring framework directly into your own AI workspace. No API key input on any website, and no need to come back to an external site once installed.

**New in v9.9 (2026-12-31):** principle-driven Taiwan GSAT (`gsat-en`) checks for on-topic coherence and argument depth without forcing one rigid formula, plus flexible room to turn 1 of the 4 practice questions into a draft-specific structure or paragraph-choice question when content or organization is the main weakness. Builds on v9.8's try-first step, score evidence, local recurring-mistake tracking, and optional helper packs. If you installed an older version, replace all the old files with this folder.

## What's Inside
- `SKILL.md`: Two-tier red-pen grading rules, automatic same-topic model essay, 3 bespoke patterns, 4 targeted MCQs, and standalone visual Red-Pen Desk instructions.
- `HELPERS.md`: Optional helper packs for current AI limits (showing a web page in a chat app, running the script, avoiding AI-sounding English). Each pack says when to skip it. You can delete this file.
- `essaydot-all-rubrics.txt`: The helper packs, plus all 9 structured 2026 scoring guides combined into one plain-text file (ready for 1-click upload to Google Gemini Skills, Claude Projects, and ChatGPT Projects).
- `rubrics/`: Individual JSON scoring guides for all 9 exams (`ielts-t2`, `ielts-t1`, `toefl-en`, `gre-en`, `gsat-en`, `gept-inter`, `gept-elem`, `eiken-jp`, `daily-en`), with band anchors, deterministic checks, and official reference URLs.
- `schema/grading.schema.json`: JSON Schema defining every top-level and nested field used by the report template.
- `templates/report-template.html`: Standalone offline 4-language Kyoto-paper Red-Pen Desk (Before/After diff, Grammar-Fix vs Upgraded toggle, same-topic model essay, interactive 4-choice quiz, self-saving study notes, check/review stamps, text highlighter/red underline, freehand SVG red-pen whiteboard with localStorage draft fallback, sandbox-safe HTML/PDF export, and CSP `connect-src 'none'`).
- `scripts/render_report.py`: Stdlib-only Python 3.8+ helper that validates the JSON via stdin or file, writes the HTML report to `~/EssayDot/reports/`, logs history without any essay text to `~/EssayDot/reports/history.json` (date, exam, score, error types, and a short fingerprint so the same essay is not counted twice), and opens it in your browser. `--recent` lists recurring error types.
- `examples/`: `sample-grading.json` and a pre-rendered `sample-report.html` you can open in any browser right away.

## 3-Step Setup by Platform (checked Dec 2026)

### 1. Google Gemini Web (Customize -> Skills; Gems Migrated to Skills)
1. Open [gemini.google.com](https://gemini.google.com), click **Customize** in the left sidebar -> top tab **Skills** -> **Create ▾**.
2. **Option A (Upload — fastest)**: Click **Upload**, select `SKILL.md` first (Gemini accepts PDF, CSV, PY, TXT, and MD files; `.zip` and `.json` are not accepted here), then add `essaydot-all-rubrics.txt` in the next step and save.
3. **Option B (Create manually)**: Click **Create manually**, paste `SKILL.md` into instructions, attach `essaydot-all-rubrics.txt`, and save.
4. **Required for the visual Red-Pen Desk**: In Gemini Web, manually toggle **Canvas** on in the prompt bar AND type `@essaydot` (select the `essaydot` skill chip from the popup menu) before sending your essay or exam photo. Note: web AI renders the full interactive HTML page from scratch (~30–60s); for instant 10-second preview, use the static web showcase or a local/sandbox agent.

### 2. Claude Web / App (Projects + Artifacts)
1. Open [claude.ai](https://claude.ai) -> **Projects** -> **New Project** named `EssayDot`.
2. Paste `SKILL.md` into **Project Instructions** and upload `essaydot-all-rubrics.txt` into **Project Knowledge**.
3. Drop an essay or exam photo: Claude renders the interactive Before/After Red-Pen Desk as an Artifact (if it replies in text first, reply `Open the Red-Pen Desk as an HTML Artifact`; web rendering takes ~30–60s).

### 3. ChatGPT Web / App (Projects + Canvas)
1. Open [chatgpt.com](https://chatgpt.com) -> **Projects** -> **New Project** named `EssayDot`.
2. Paste `SKILL.md` into **Project Instructions** and upload `essaydot-all-rubrics.txt` into **Project Files**.
3. Send your essay or photo with **Canvas** enabled (click **Preview** if code shows first).

### 4. Meta Muse / Manus AI (Upload `.zip` Directly, No Unzip)
- **Meta Muse**: Download `essaydot-skill.zip` from GitHub Releases (or the live site), drop it into Muse, and ask Muse to save the skill inside its VM and run `scripts/render_report.py` whenever you send an essay or exam photo.
- **Manus AI**: Open **Skills -> + Add -> Upload a Skill**, upload `essaydot-skill.zip` directly, then type `/essaydot` anytime.

### 5. Google Antigravity & Claude Code (Zero Copy-Paste, Auto-Opens Offline HTML Desk)
From the cloned repository root (or inside the unzipped `essaydot-skill/` folder):
```bash
# Google Antigravity (global skill)
mkdir -p ~/.gemini/config/skills/essaydot
cp -R skill-package/essaydot-skill/* ~/.gemini/config/skills/essaydot/

# Claude Code (global skill)
mkdir -p ~/.claude/skills/essaydot
cp -R skill-package/essaydot-skill/* ~/.claude/skills/essaydot/
```
Then drop an essay or handwritten photo path and ask: `Grade this essay with essaydot`. Your browser opens `~/EssayDot/reports/essaydot-report-*.html` automatically.

### 6. Cursor / Codex
- **Codex**: Copy `skill-package/essaydot-skill/*` into `~/.codex/skills/essaydot/`.
- **Cursor**: Copy `skill-package/essaydot-skill/*` into `~/EssayDot/skill/`, then create `.cursor/rules/essaydot.mdc` with standard Cursor frontmatter (`description`, `globs`, `alwaysApply: false`) pointing to `~/EssayDot/skill/SKILL.md` and `~/EssayDot/skill/scripts/render_report.py`.

## License & Disclaimer
MIT License (see `LICENSE`). Scoring guides are independently synthesized from publicly available exam criteria and are not affiliated with IELTS, ETS, CEEC, LTTC, or the Eiken Foundation.
