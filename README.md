# EssayDot

**Bring your own free AI. Grade English essays and handwritten exam photos with a two-tier red-pen desk, zero API keys, and zero servers.**

[繁體中文版 README](./README.zh-TW.md) | [Live Showcase (`essaydot.cozydot.app`)](https://essaydot.cozydot.app/) | [Changelog](./CHANGELOG.md) | [Security Policy](./SECURITY.md) | [Built by CozyDot Studio](https://cozydot.app/en/)

### 18-Second Live Demo (Click to Watch with Audio)

[![Watch EssayDot 18-second live demo on YouTube](./docs/images/demo-video-cover-en.jpg)](https://youtu.be/b1pNrHoV8Hw)

> Demo videos: [English (18s)](https://youtu.be/b1pNrHoV8Hw) · [繁體中文 (18s)](https://youtu.be/fNhqCDNfbBE) · [日本語 (18s)](https://youtu.be/xhQjfOeJrGA)

![EssayDot Lobby](./docs/images/lobby.png)

EssayDot turns your existing free AI (Google Gemini, Claude, ChatGPT, Meta Muse, Manus, Antigravity, Claude Code, Cursor, or Codex) into an English essay coach. It grades against 9 public 2026 exam rubrics, separates real grammar errors from style upgrades, writes a natural same-topic model essay with 3 sentence patterns, and generates a 4-question practice quiz.

![EssayDot Red-Pen Desk](./docs/images/red-pen-desk.png)

> **🆕 Skill updated: v9.9 (2026-12-31).** Taiwan GSAT (`gsat-en`) adds two principle-based criteria for on-topic coherence and argument depth (flagging forced memorized templates while respecting varied natural styles), and lets the 4-question quiz include 1 tailored structure or paragraph-choice question when content or organization is the main weakness. The web showcase also adds a collapsible 30-second GSAT Essay Starter Map (4 thinking frameworks, 4 languages). If you installed EssayDot before, download `SKILL.md` and `essaydot-all-rubrics.txt` (or the `.zip`) again and replace the old files. See the [Changelog](./CHANGELOG.md).

## Two Ways to Use It

| Mode | Best For | Speed | Needs Website After Setup? |
| :--- | :--- | :--- | :--- |
| **Path A: Copy & Paste** | Trying it right now with zero setup | **Fastest (~10s)** | Yes (instant local red-pen desk + browser history) |
| **Path B1: Web AI Skill** (Gemini / Claude / ChatGPT) | Never coming back to our site | ~30-60s (AI draws full HTML) | No |
| **Path B2: Agent Skill** (Antigravity / Claude Code / Meta Muse / Manus / Cursor / Codex) | Zero copy-paste and fast local HTML | **Fastest (0.05s template render)** | No |

> The Claude plugin directory edition ([`claude-plugin/`](./claude-plugin/)) is for adults aged 18 or over, including teachers and parents who grade a child's essay themselves.

## Quick Setup (30 Seconds)

### 1. Google Gemini Web (Customize -> Skills)
1. Download [`SKILL.md`](./SKILL.md) and [`essaydot-all-rubrics.txt`](./essaydot-all-rubrics.txt).
2. Open [gemini.google.com](https://gemini.google.com) -> **Customize** -> **Skills** -> **Create** -> **Upload**. Upload `SKILL.md` first, add `essaydot-all-rubrics.txt` in the next step, and save.
3. In a new chat, toggle **Canvas** on in the prompt bar, type `@essaydot` and click the skill chip from the popup, then attach your essay photo and send. (Both are required: sending a photo alone skips the skill, and leaving Canvas off returns plain text.)

### 2. Claude Web / App (Projects + Artifacts)
1. Open [claude.ai](https://claude.ai) -> **Projects** -> **New Project** named `EssayDot`.
2. Paste [`SKILL.md`](./SKILL.md) into **Project Instructions** and upload [`essaydot-all-rubrics.txt`](./essaydot-all-rubrics.txt) into **Project Knowledge**.
3. Send any essay or handwritten exam photo. If Claude replies in text first, reply `Open the Red-Pen Desk as an HTML Artifact`.

### 3. ChatGPT Web / App (Projects + Canvas)
1. Open [chatgpt.com](https://chatgpt.com) -> **Projects** -> **New Project** named `EssayDot`.
2. Paste [`SKILL.md`](./SKILL.md) into **Project Instructions** and upload [`essaydot-all-rubrics.txt`](./essaydot-all-rubrics.txt) into **Project Files**.
3. Send your essay or photo with **Canvas** on (click **Preview** if HTML code appears first).

### 4. Meta Muse / Manus AI (No Unzip)
Download `essaydot-skill.zip` from [GitHub Releases](https://github.com/cozydot-studio/essaydot/releases) (or the live site):
- **Meta Muse**: Drop `essaydot-skill.zip` into chat and say `Install this EssayDot Skill`.
- **Manus**: Open **Skills -> + Add -> Upload a Skill** and upload `essaydot-skill.zip`, then call `/essaydot`.

### 5. Antigravity / Claude Code / Codex / Cursor
```bash
git clone https://github.com/cozydot-studio/essaydot.git
cd essaydot

# Google Antigravity
mkdir -p ~/.gemini/config/skills/essaydot && cp -R skill-package/essaydot-skill/* ~/.gemini/config/skills/essaydot/

# Claude Code
mkdir -p ~/.claude/skills/essaydot && cp -R skill-package/essaydot-skill/* ~/.claude/skills/essaydot/

# Codex
mkdir -p ~/.codex/skills/essaydot && cp -R skill-package/essaydot-skill/* ~/.codex/skills/essaydot/
```
Then drop an essay or exam photo path and say `Grade this essay with essaydot`. Your browser opens a standalone offline HTML desk saved in `~/EssayDot/reports/` without touching your project repository.

## 9 Built-In 2026 Exam Rubrics

- **IELTS Writing Task 2** (Band 0-9, 250-word check)
- **IELTS Writing Task 1** (Band 0-9, 150-word check)
- **TOEFL iBT 2026** (0-5 scale, Academic Discussion & Email/Sentence tasks)
- **GRE Analytical Writing (Issue)** (0-6 scale)
- **Taiwan GSAT English (學測英文)** (0-20 scale, CEEC 108 curriculum, 120-word & 2-paragraph check)
- **GEPT Intermediate / High-Intermediate** (0-5 scale)
- **GEPT Elementary** (0-5 scale)
- **Eiken 2024 (英検)** (Essay & Summary tasks)
- **Self-Study Natural English** (up to 3,000 words, natural tone & clarity)

> **Disclaimer**: All scoring guides in `skill-package/essaydot-skill/rubrics/` are independent open-source syntheses of publicly available exam criteria. EssayDot is not affiliated with or endorsed by IELTS, ETS, CEEC, LTTC, or the Eiken Foundation.

## Privacy, Security & Verification

- **Zero API keys, zero backend**: The static site enforces `Content-Security-Policy: connect-src 'none'` and has zero `fetch()` calls.
- **Stdlib-only local script**: `scripts/render_report.py` runs on Python 3.8+ standard library modules with zero pip dependencies and writes to `~/EssayDot/reports/`, or to the one file you name with `--output-file`.
- **Single-source build & regression check**:
```bash
node build-skill.mjs
python3 evals/verify_grading.py skill-package/essaydot-skill/examples/sample-grading.json
```

## Roadmap (v10)

- **Revision Diff (Second-Draft Progress Tracker)**: Lock the same exam rubric when a student submits a revised second draft and highlight exact dimension gains and remaining traps.
- **Public Calibration Set (`CALIBRATION.md`)**: Expanded multi-exam benchmark scores verified across models.

## License

[MIT](./LICENSE) (c) 2026 CozyDot Studio.
