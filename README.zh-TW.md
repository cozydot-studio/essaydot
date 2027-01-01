# EssayDot. — 開源 AI 紅筆英文寫作教練

**不用付月費、不用貼 API Key、零後端伺服器——用你自己的免費 AI，把英文作文或手寫考卷變成左右紅筆書桌。**

[English README](./README.md) | [線上體驗與圖解教學 (`essaydot.cozydot.app`)](https://essaydot.cozydot.app/) | [資安與隱私聲明](./SECURITY.md) | [CozyDot Studio 官網](https://cozydot.app/)

### 18 秒實機示範（點擊觀看有聲版）

[![點擊觀看 EssayDot 18 秒實機示範](./docs/images/demo-video-cover-zh.jpg)](https://youtu.be/fNhqCDNfbBE)

> 三語實機影片：[繁體中文（18 秒）](https://youtu.be/fNhqCDNfbBE) · [English（18s）](https://youtu.be/b1pNrHoV8Hw) · [日本語（18秒）](https://youtu.be/xhQjfOeJrGA)

![EssayDot 首頁](./docs/images/lobby.png)

EssayDot 是一套開源的英文作文兩層式紅筆批改框架，支援 9 種 2026 公開考試評分標準（台灣學測英文、IELTS Task 1/2、TOEFL 2026、GRE Issue、GEPT 全民英檢中級／中高級／初級、日本英檢 Eiken 2024、自我精進自然英文）。

它把批改嚴格分成兩層：
1. **第一層（🔴 語法必改）**：拼字、時態、單複數、冠詞、中式英文直譯等客觀扣分錯誤。
2. **第二層（🟢 進階升級）**：原本沒錯、但改寫後更自然高分的句子。

同時自動產出**同主題高分範文**、**3 個照樣造句骨架**與**4 題互動對症練習**，全程都在你自己的 AI 裡完成。

![EssayDot 紅筆書桌](./docs/images/red-pen-desk.png)

> **🆕 Skill 已更新：v9.9（2026-12-31）。** 台灣學測英文（`gsat-en`）新增「切題與脈絡一致」與「展開深度不空泛」兩條原則框架（檢核題幹回應、兩段承接與立場呼應，指出生硬背誦模板，同時尊重多元自然寫作風格不硬套公式）；若本篇主要失分在內容或組織，4 題練習題可彈性將 1 題做成針對該篇弱點的結構／段落判斷題。官網學測模式亦新增可收合的「學測 30 秒起筆結構地圖」（4 種思考框架、四語同步）。以前安裝過的人，請重新下載 `SKILL.md` 和 `essaydot-all-rubrics.txt`（或 `.zip`），換掉舊檔。詳見[更新紀錄](./CHANGELOG.md)。

## 兩種使用方式

| 路線 | 適合對象 | 速度 | 裝完要回官網嗎？ |
| :--- | :--- | :--- | :--- |
| **路線 A：免安裝，複製貼上試玩** | 不想裝任何東西、想立刻試看效果 | **最快（約 10 秒）** | 需要（貼回官網 0 秒瞬開書桌＋存本機紀錄） |
| **路線 B1：裝進網頁 AI**（Gemini / Claude / ChatGPT） | 拍考卷直接丟給自己的 AI | 約 30–60 秒（AI 現場畫網頁） | 完全不用 |
| **路線 B2：裝進代理工具**（Antigravity / Claude Code / Meta Muse / Manus / Cursor / Codex） | 0 次剪貼、又要最快速度 | **最快（Python 0.05 秒套版）** | 完全不用 |

> Claude 外掛目錄版（[`claude-plugin/`](./claude-plugin/)）只給 18 歲以上的成人使用，包括親自替孩子批改的老師和家長。

## 30 秒安裝指引

### 1. Google Gemini 網頁版（自訂 → 技能）
1. 下載根目錄的 [`SKILL.md`](./SKILL.md) 與 [`essaydot-all-rubrics.txt`](./essaydot-all-rubrics.txt)。
2. 打開 [gemini.google.com](https://gemini.google.com) → 左側「**自訂**」→ 上方「**技能**」→ 右上「**建立**」→「**上傳**」，先選 `SKILL.md`，下一步補選 `essaydot-all-rubrics.txt` 並儲存。
3. 開新對話時，**先點開輸入框下方的「畫布（Canvas）」**，再輸入 `@essaydot` 並**點選跳出來的技能標籤**，附上考卷照送出即可。

### 2. Claude 網頁／App（專案＋Artifacts）
1. 打開 [claude.ai](https://claude.ai) →「**專案（Projects）**」→ 新增 `EssayDot`。
2. 把 [`SKILL.md`](./SKILL.md) 貼進專案指令，並上傳 [`essaydot-all-rubrics.txt`](./essaydot-all-rubrics.txt) 到專案知識。
3. 以後拍考卷丟進這個專案即可（若沒自動展開互動視窗，回一句「用 Artifact 開互動 HTML 紅筆書桌」）。

### 3. ChatGPT 網頁／App（專案＋Canvas）
1. 打開 [chatgpt.com](https://chatgpt.com) →「**專案（Projects）**」→ 新增 `EssayDot`。
2. 貼上 [`SKILL.md`](./SKILL.md) 並上傳 [`essaydot-all-rubrics.txt`](./essaydot-all-rubrics.txt)。
3. 開啟 Canvas 送出考卷（若先看到程式碼，點右上角 **Preview** 即可預覽）。

### 4. Meta Muse / Manus AI（免解壓縮）
從 [GitHub Releases](https://github.com/cozydot-studio/essaydot/releases) 下載 `essaydot-skill.zip`：
- **Meta Muse**：直接把 `.zip` 拖進對話，說「安裝這個 EssayDot Skill」。
- **Manus**：左側 `Skills → + Add → Upload a Skill` 直接上傳 `.zip`，之後用 `/essaydot` 呼叫。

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
裝好後直接丟考卷照並說「用 essaydot 批改這篇」，瀏覽器會自動開啟存於 `~/EssayDot/reports/` 的離線紅筆書桌，絕不污染你原本的專案目錄。

## 資安、單一來源打包與回歸驗收

- **零金鑰、零網路外連**：官網強制 CSP `connect-src 'none'`，程式碼內零 `fetch()` 呼叫。
- **零外部套件 Python 腳本**：`scripts/render_report.py` 僅使用 Python 3.8+ 內建標準庫，輸出存在 `~/EssayDot/reports/`，或你用 `--output-file` 指定的那一個檔案。
- **本機驗證指令**：
```bash
node build-skill.mjs
python3 evals/verify_grading.py skill-package/essaydot-skill/examples/sample-grading.json
```

> **聲明**：本專案內建之評分標準為依據各考試公開說明整理的獨立開源框架，與大考中心（CEEC）、IELTS、ETS、LTTC 或日本英檢協會無任何官方隸屬關係。

## 接下來計畫（v10 Roadmap）
- **二稿進步追蹤（Revision Diff）**：鎖定同一張評分標準重批二稿，對照各項分數實質拉升與未修完的盲點。
- **公開校準實測集（`CALIBRATION.md`）**：整理跨考試、跨模型的公開批改對照紀錄。

## 授權
[MIT License](./LICENSE) (c) 2026 CozyDot Studio.
