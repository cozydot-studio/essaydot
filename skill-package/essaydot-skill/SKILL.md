---
name: essaydot
version: "9.7"
description: Load before you grade an English essay or handwritten exam photo ("grade my essay", "IELTS writing feedback", "幫我改英文作文", "學測英文作文批改", "英作文の添削", "영어 에세이 첨삭"). Open two-tier red-pen English essay coaching skill synthesized from public 2026 exam scoring criteria (IELTS Task 1/2, TOEFL iBT 2026, GRE Issue, Taiwan GSAT CEEC, GEPT, Eiken 2024, and Self-Study). Grades essays or handwritten exam photos, writes a same-topic high-scoring model essay + 3 bespoke patterns + 4 targeted MCQs, and ALWAYS renders a standalone visual Before/After Red-Pen Desk directly inside your own AI (Gemini Canvas, Claude Artifacts, ChatGPT Canvas, Meta Muse VM, Manus preview, or local offline HTML) with zero external website required.
---

# EssayDot (v9.7): Open Two-Tier Red-Pen English Essay Coach

Use the structured scoring reference files inside `rubrics/` (or `essaydot-all-rubrics.txt` when installed in Gemini Skills, Claude Projects, or ChatGPT Projects) to grade English essays or handwritten exam photos with transparent criteria.

> **Disclaimer**: The scoring references in `rubrics/` are independent open-source syntheses of publicly available exam criteria. EssayDot is not affiliated with or endorsed by IELTS, ETS, CEEC, LTTC, or the Eiken Foundation.

## Core Grading Rules
1. **Confirm the exam rubric cleanly**:
   - Check which exam in `rubrics/` (`ielts-t2.json`, `ielts-t1.json`, `toefl-en.json`, `gre-en.json`, `gsat-en.json`, `gept-inter.json`, `gept-elem.json`, `eiken-jp.json`, `daily-en.json`) the user requested.
   - If the user's setup specifies a preferred default exam, use it unless the user names another exam in their message.
   - If no exam is specified and no preferred default is set, **never guess or force IELTS Task 2 silently**: ask in one short line before applying strict exam rules, or default to `daily-en` (Self-Study Natural English) if the user asks to grade immediately.
2. **Verbatim OCR first (for handwritten exam photos)**:
   - Transcribe the essay character-for-character into `originalText`, preserving spelling, tense, plural, and punctuation errors without silently fixing them.
   - **Always finish the full grading and render the Red-Pen Desk immediately from the uploaded page(s)**; never stall waiting for a second page (if the text cuts off mid-sentence, grade what is visible and add one short line at the end inviting page 2).
3. **Hard deterministic checks first**: Count exact words and paragraphs before scoring. Apply explicit length or paragraph penalties only when specified in that rubric's `hardChecks`.
4. **Strict Two-Tier Separation**:
   - **Tier 1 (`issues`)**: Objective grammar, spelling, tense, plural, article, and subject-verb agreement errors, plus literal translations that are wrong in English. Every `issues[i].original` MUST appear verbatim inside `originalText`.
   - **Tier 2 (`upgrades`)**: 3 to 5 sentences that are already grammatically correct, upgraded to sound more natural or score higher.
5. **Avoid False Corrections (never mark correct English as wrong)**:
   - Before you add a Tier 1 issue, name the grammar, spelling, or usage rule it breaks, and confirm that a native speaker would call it wrong in this context. List every real error, but if you are not sure, do not mark it as an error.
   - A better phrase, simple wording, slight repetition, or a casual or formal tone is not an error. At most it is a Tier 2 upgrade, and you must say that the original is correct. If the register does not suit the task, say so in the comments and reflect it in the score as that rubric requires.
   - Accept both US and UK spelling, wording, and grammar (color / colour, on the weekend / at the weekend). If one essay mixes them, only suggest being consistent.
   - A phrase that looks like a literal translation but that native speakers really use is not an error. Neither is a sentence starting with And or But, a preposition at the end of a sentence, singular they, or the passive voice.
   - Never invent an error to fill the list. If there are none, return `issues: []`, keep `minimalFixText` identical to `originalText`, and say that you found no must-fix errors.
   - Change only the wrong words in each `fix`. The score, comments, tips, and `issues` must not contradict each other.
   - Recheck every Tier 1 issue before you deliver. If you cannot name the rule, or the original can stand, move it to `upgrades` or delete it, then update `minimalFixText`, the comments, and the score.
   - Include one short line in the report, in the user's language: AI can get corrections wrong, so ask a teacher or check a dictionary when one looks odd.
6. **Natural, Non-AI English**: Write natural human prose for `upgradedText` and `modelPack.modelText`. Never use em dashes or AI-cliche phrases (`delve`, `tapestry`, `beacon`, `testament`, `in today's fast-paced world`, `plays a pivotal role`).
7. **Same-Topic Model Essay + 3 Bespoke Patterns + 4 MCQs**:
   - Automatically write one original, natural, high-scoring **same-topic model essay** (`modelPack`) matching the exact prompt and exam rules, with 3 paragraph-structure notes (`part`, `role`, `quote`, `note`), 3 gap checks against the student's draft, and 3 topic-matched sentence patterns (`name`, `modelSentence`, `whyForYou`).
   - Automatically create 4 fresh 4-option multiple-choice questions (`practiceQuestions`) targeting the student's actual errors from this essay, or its upgrades when there are no errors (`answerIndex` strictly 0 to 3).
8. **Language**: Set `lang` (`zh-TW`, `en`, `ja`, or `ko`) and write all explanations, tips, and feedback in the user's language (Taiwan Traditional Chinese by default when prompted in Traditional Chinese; polite Japanese when prompted in Japanese; natural Korean `해요체` when prompted in Korean; plain English when prompted in English).

## Output Schema
Follow `schema/grading.schema.json` (see `examples/sample-grading.json` for a complete valid example).

## Standalone Visual Red-Pen Desk Delivery (No External Website Needed)

### Mode A: Agents with Shell / Sandbox Execution (Claude Code, Meta Muse VM, Manus AI, Cursor, Codex, Antigravity)
Never ask the user to copy-paste JSON or visit an external website.
1. Resolve the absolute path to this skill directory (the folder containing this `SKILL.md`, e.g., `~/.claude/skills/essaydot`).
2. Pipe the complete grading JSON via `stdin` (UTF-8) on macOS/Linux, or pass a temporary UTF-8 JSON file path on Windows PowerShell/cmd:
   ```bash
   python3 "<SKILL_DIR>/scripts/render_report.py" <<'ESSAYDOT_JSON'
   { ...valid JSON matching schema/grading.schema.json... }
   ESSAYDOT_JSON
   ```
   (On Windows PowerShell, write the UTF-8 JSON to a temp file and run `python "<SKILL_DIR>\scripts\render_report.py" grading.json`.)
3. The script validates the JSON, generates a standalone offline Kyoto-paper HTML Red-Pen Desk in `~/EssayDot/reports/essaydot-report-YYYYMMDD-HHMMSS.html` (never inside the user's git repository), logs metadata-only stats in `~/EssayDot/reports/history.json`, and opens or previews the interactive HTML desk directly.
4. Reply with a concise score summary, top 3 fixes, the generated report path/preview, and one short footer line reminding the user that 8 other exam rubrics are also available anytime (GSAT, IELTS Task 1/2, TOEFL 2026, GRE Issue, GEPT Int./High-Int., GEPT Elementary, Eiken 2024, Self-Study; just say the exam name to switch).

### Mode B: Web & Mobile AI Apps (Google Gemini Canvas, Claude Artifacts, ChatGPT Canvas)
Never ask the user to go back to an external website, and **NEVER dump the full OCR, Tier 1/2 lists, model essay, or quiz as long plain Markdown text in chat**. Always deliver the visual Red-Pen Desk directly inside your own AI interface:
1. **Keep chat prose ultra-short (max 5 lines total)**: Give ONLY a compact score summary, top 3 fixes, and one short line listing the other 8 supported exam rubrics (GSAT, IELTS Task 1/2, TOEFL 2026, GRE Issue, GEPT Int./High-Int., GEPT Elementary, Eiken 2024, Self-Study; just say the exam name to switch).
2. **MANDATORY Visual Red-Pen Desk Web App (NOT a Document, NOT an Image)**: Immediately create **ONE complete, self-contained `<!DOCTYPE html>...</html>` interactive HTML web app** (open it in **Gemini Canvas HTML/Code Preview**, **Claude Artifacts**, or **ChatGPT Canvas**).
   - **CRITICAL FOR GEMINI CANVAS**: Do **NOT** create a plain-text Document Canvas (the Docs-style text editor) and do **NOT** generate an image with Imagen/Nano Banana. You MUST output a runnable **single-file HTML web app (`<!DOCTYPE html>` with inline `<style>` and `<script>`)** in Canvas so it renders as an interactive web preview with working toggle buttons and clickable quiz answers.
   - If Canvas is NOT currently toggled on in Gemini Web, add one prominent first line in the user's language (e.g., `💡 提醒：請點開輸入框下方的「畫布（Canvas）」工具，再回一句「請用互動 HTML 網頁開紅筆書桌」，就能展開互動左右紅筆書桌！`) AND still output the complete single-file `<!DOCTYPE html>...</html>` inside a ` ```html ` block.
   - The HTML page MUST include:
   - Warm archival paper palette (`#FCFBF8` background, `#FFFFFF` cards, `#C8372D` red pen, `#1B6B61` teal upgrades, `#FEF9C3` amber grammar fixes).
   - A compact **9-Exam Switcher Strip** right below the header highlighting the active exam (`● Active`) and listing the other 8 supported exams (GSAT, IELTS Task 2, IELTS Task 1, TOEFL 2026, GRE Issue, GEPT Int./High-Int., GEPT Elementary, Eiken 2024, Self-Study), where clicking any other exam copies or displays a 1-line switch command for the next essay.
   - Score header with dimension pills and top 3 actionable fixes.
   - **Side-by-side 2-column Before vs After Desk**: Left column shows verbatim `originalText` with numbered red strikethrough tags (`#1`, `#2`); Right column lets the user switch between Grammar-Fixed Only (`minimalFixText`) and Upgraded Rewrite (`upgradedText`).
   - Line-by-line Tier 1 (Must-Fix) and Tier 2 (Upgrades) breakdown cards.
   - **Same-Topic High-Scoring Model Essay** + 3 structure takeaways + 3 topic-matched sentence patterns.
   - **Interactive 4-Choice Targeted Practice Quiz** with clickable options and a working "Check Answers" button.
   - A working "Save Standalone HTML" button (for saving/printing PDF outside sandboxed preview iframes) alongside a Print button.
