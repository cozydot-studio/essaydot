# Changelog

## v9.9.2 (2027-01-02)

- Added `claude-plugin/`, a package for the Claude plugin directory. `build-skill.mjs` generates its Skill from `skill-package/essaydot-skill/`, and `evals/verify_v99.mjs` fails if it is out of date. This edition has no scripts or HTML files, as the directory requires, so Claude builds the report page itself. The full Skill is unchanged.
- Eiken and TOEFL no longer use one minimum word count for every task. Eiken now lists the official guide for each grade and task (from the 2026 first-session booklets), and the TOEFL 100-word guide applies only to Academic Discussion. Short Grade 3 and email answers are no longer marked as too short.
- Eiken scores now follow the grade and task instead of always using 16: Grade 3 Email is out of 9, Grade Pre-2 Email is out of 12 (neither scores Structure), and each Grade 1 task is out of 32. The rubric says where each number comes from; the Grade 1 figure is not from an official source.
- `SKILL.md`: shorter description, and a rule for handing over the report when scripts run in a cloud workspace.

### 繁體中文
- 新增 Claude 外掛目錄用的 `claude-plugin/`。裡面的 Skill 由 `build-skill.mjs` 從 `skill-package/essaydot-skill/` 自動產生，沒更新時 `evals/verify_v99.mjs` 會報錯。依目錄規定，這一版不含程式和 HTML 檔，報告頁由 Claude 當場製作；完整版 Skill 不受影響。
- 英檢和托福不再用同一個字數下限套所有題型。英檢改列各級、各題型的官方建議字數（依 2026 年度第 1 回試題本）；托福的 100 字只用在 Academic Discussion。3 級和 Email 的短文不會再被誤判為字數不足。
- 英檢滿分改依級別與題型，不再一律 16 分：3級 Email 9 分、準2級 Email 12 分（都不評構成），1級每題 32 分。評分檔有註明每個數字的來源；1級的配分不是官方資料。
- `SKILL.md`：縮短開頭說明，並補上在雲端執行時如何把報告交給使用者。

## v9.9.1 (2027-01-01)

**Only the offline HTML report template changed. Download `essaydot-skill.zip` again if you want self-saving study notes and whiteboard tools inside saved HTML reports.**

### Added
- **Self-saving study notes, answers, and A+B annotation tools inside standalone HTML reports (`templates/report-template.html`).**
  - **Study notes & answers**: Added a 4-language study notes card at the bottom of the report. Notes, try-first edits, and quiz answers auto-save to browser `localStorage` as a draft (with safe fallback inside sandboxed AI previews) and are embedded inside the report's JSON block when you click Save Standalone HTML. Empty notes stay hidden when printing PDF.
  - **Pinned review marks & text highlights (zero reflow drift)**: Every red-pen issue, upgrade, and model pattern now has one-click `✓ Got it` / `✗ Review` stamps, and selecting words in any essay box lets you apply yellow highlights or wavy red underlines pinned to character offsets across any screen size.
  - **Freehand SVG whiteboard overlay**: Toggle Draw mode on to sketch checkmarks, crosses, circles, or highlights directly on the page with mouse, touch, or Apple Pencil (red pen, yellow highlighter, teal pen, undo, clear, and hide/show toggle). Strokes save inside the HTML file and stay crisp when printing to PDF.

### 繁體中文
**只更新了離線 HTML 報告模板。如果你想在另存的 HTML 報告裡寫復盤筆記、打勾打叉與自由紅筆劃線，請重新下載 `essaydot-skill.zip`。**
- 離線紅筆書桌報告新增「復盤筆記＋作答保存＋A/B 雙白板標記」（四語同步，0 伺服器）：
  - **復盤筆記與作答保存**：筆記、先自己改與 4 題選擇題答案會自動暫存於瀏覽器 `localStorage` 防關錯分頁（沙盒預覽自動降級不報錯）；按「另存獨立網頁 (.html)」會安全寫回檔案內嵌 JSON，換電腦或離線重開完整保留，列印 PDF 時空筆記自動隱藏。
  - **零跑版勾叉章與英文劃線**：每條紅筆錯誤、進階說法、範文句型旁皆可一鍵蓋「✓ 懂了／✗ 再複習」；在任一英文段落選字可上黃螢光或紅底線，依字元位置固定、跨手機與電腦不跑版。
  - **自由手繪 SVG 白板**：一鍵開啟手繪模式即可用滑鼠、手指或 Apple Pencil 在整頁圈詞、打勾打叉與劃線（紅筆／螢光筆／青筆、復原、清空、隱藏／顯示），筆跡同存於 `.html` 檔並於 PDF 保持向量清晰。

## v9.9.0 (2026-12-31)

**The Skill has changed. If you installed it before, download it again and replace the old files.**

### Added
- **Principle-driven Taiwan GSAT (`gsat-en`) criteria.** Added 2 high-leverage principles to `gsat-en`: on-topic focus and coherent flow (checking every prompt requirement, smooth paragraph transitions, stance alignment, and flagging forced memorized templates), plus depth beyond grammar (guiding students to strengthen vague openings or bare claims with concrete reasons, everyday details, or real effects while respecting varied natural writing styles instead of forcing one formula).
- **Flexible structure question when content or organization is the main weakness.** When a draft loses points mainly on task response, argument depth, or paragraph flow rather than grammar, 1 of the 4 practice questions can be a tailored structure or paragraph-choice question so the student practices spotting stronger, better-fitted writing (strictly 1 correct option).
- **GSAT 30-Second Essay Starter Map on the web app.** Added a collapsible, GSAT-only thinking framework (not a rigid template) covering 4 common prompt types in Traditional Chinese, English, Japanese, and Korean. Hidden automatically for the other 8 exams.

### 繁體中文
**Skill 有更新。以前安裝過的人，請重新下載並換掉舊檔。**
- 新增學測 `gsat-en` 兩條原則框架：「切題與脈絡一致」（確認回應題幹各項要求、兩段自然承接、敘事與立場呼應，並指出生硬背誦模板）與「展開深度不空泛」（引導學生依文章脈絡用具體原因、生活細節或影響撐起內容，同時尊重多元自然寫作風格，不硬套八股公式）。
- 調整練習題彈性原則：4 題練習題對準學生最失分的地方；若本篇主要失分在切題、論點展開或段落銜接而非文法，可將其中 1 題做成針對該篇實際弱點的結構／段落判斷題（嚴格 1 個正確答案）。
- 官網新增「學測 30 秒起筆結構地圖」：明確定位為起筆思考框架（非死背模板），僅在學測模式顯示、預設收合，涵蓋 4 種常見題型與四語完整翻譯，切到其他 8 種考試自動隱藏不干擾版面。

## v9.8.0 (2026-12-31)

**The Skill has changed. If you installed it before, download it again and replace the old files.**

### Added
- **Try first.** The report opens with up to 3 of the student's own sentences to fix, each with a hint. The corrections, rewrite, model essay and quiz appear after they try or choose to skip. Teachers and parents grading someone else's essay go straight to the answers.
- **Evidence for every score.** Each scoring area quotes the essay and says what is missing for the next higher band. The report now shows these notes.
- **Recurring mistakes.** With tools that can run scripts (such as Claude Code), the Skill can see which types of mistakes came back in recent essays and put them first in the tips and quiz. This record stays on your computer and contains no essay text.

### Changed
- `SKILL.md` is about 20% shorter. Long step-by-step instructions and word lists became clear principles.
- Workarounds for current AI limits moved to `HELPERS.md`, also included at the end of `essaydot-all-rubrics.txt`. Each helper pack says when to skip it, so a more capable AI can ignore the ones it does not need.

### 繁體中文
**Skill 有更新。以前安裝過的人，請重新下載並換掉舊檔。**
- 新增「先自己改」：報告一開始會挑最多 3 句學生自己的句子，附上提示，讓學生先改。改完或選擇跳過之後，才會出現修正、改寫、範文和練習題。老師或家長批改別人的作文時，會直接看到答案。
- 新增評分依據：每個評分項目都會引用原文，並說明離下一級還差什麼，報告裡也看得到。
- 新增重複錯誤提醒：使用能執行程式的工具（例如 Claude Code）時，Skill 會看出最近幾篇一再出現的錯誤類型，優先放進建議和練習題。紀錄只存在自己的電腦，不含作文內容。
- 調整：`SKILL.md` 縮短約五分之一，過細的步驟和用字清單改成清楚的原則。
- 調整：針對目前 AI 不足的步驟移到 `HELPERS.md`，`essaydot-all-rubrics.txt` 最後也有同樣內容。每個輔助包都寫明什麼情況可以跳過，AI 變強後就不用讀。

## v9.7.3 (2026-12-30)

**The Skill files are the same as in v9.7.0, so there is no need to download them again.**

### Fixed
- Importing a record file now brings back everything: corrections and their explanations, score notes, model essays, practice questions, feedback and your changes to the samples. Record files saved by earlier versions are complete, so if an earlier import lost the corrections, import the same file again.
- "Reset Sample Essays" now asks first and only resets the built-in samples. Before, it also deleted your own essays without asking.
- Saving an empty original text is no longer possible. Before, the whole essay disappeared after a reload.
- Sentence practice, its AI feedback and follow-up questions now stay with their own essay.
- The same model essay file can be chosen for several essays in a row.
- If the stored data of one sample is damaged, your own essays still open.
- Record files can now be up to 20 MB, up from 5 MB. If there is not enough storage, the import is undone and you are told. If only some photos do not fit, you are told how many.
- When storage is full and your work cannot be saved, a red bar at the bottom of the page now says so, and it goes away once there is room again. Before, this could happen without any notice.
- An AI reply with an unexpected format, such as answer options written as A, B, C, D labels, no longer stops the site from opening. Essays already affected open again.
- Word files exported in English, Japanese or Korean no longer show Chinese when the student name is blank.

### 繁體中文
**Skill 檔案和 v9.7.0 相同，不用重新下載。**
- 修正：匯入紀錄檔時，修正內容和解說、評分說明、範文、練習題、講評，以及改過的範例，都會完整回來。以前存的紀錄檔本身是完整的，如果之前匯入時少了修正內容，再匯入同一個檔案就會補回來。
- 修正：「重置示範考卷」會先詢問，而且只恢復內建範例。之前會不問就連自己的作文一起刪掉。
- 修正：校對時不能把原文存成空白。之前這樣做，重新整理後整篇會不見。
- 修正：句型練習、AI 診斷和追問，現在只屬於原本那篇作文。
- 修正：同一個範文檔可以連續用在好幾篇作文。
- 修正：某一篇範例的存檔壞掉時，自己的作文還是打得開。
- 修正：紀錄檔上限從 5 MB 提高到 20 MB。空間不夠時會整批取消並告訴你；只有照片放不下時，會說少了幾張。
- 修正：儲存空間滿了、內容存不進去時，畫面下方會出現紅色提醒，空間夠了就會自動消失。之前可能完全沒有通知。
- 修正：AI 回覆的格式和預期不同（例如選項寫成 A、B、C、D 標籤）時，網站不會再打不開；已經受影響的作文也能重新打開。
- 修正：英、日、韓文匯出的 Word 檔，沒填姓名時不再出現中文。

## v9.7.2 (2026-12-30)

**The Skill files are the same as in v9.7.0, so there is no need to download them again.**

### Fixed
- If you pasted an AI reply for a model essay or practice questions and opened another essay before applying it, it could replace that other essay's content. What you paste now stays with its own essay.
- Changes you make to a built-in sample, such as edited text or pen marks, are kept when you switch between its high, mid and low levels.
- Returning to an essay with a photo in the middle of proofreading now shows the photo again.

### 繁體中文
**Skill 檔案和 v9.7.0 相同，不用重新下載。**
- 修正：貼上 AI 回覆的範文或練習題，還沒套用就切到另一篇作文，可能會取代那一篇的內容。現在貼上的內容只屬於原本那篇。
- 修正：改過內建範例（例如原文或手寫標記）後，切換高、中、低分再回來，修改會留著。
- 修正：校對到一半切回有照片的作文，照片會自動顯示。

## v9.7.1 (2026-12-30)

**The Skill files are the same as in v9.7.0, so there is no need to download them again.**

### Added
- Samples for the five exams that had none: Eiken, IELTS Task 1, GRE, GEPT Elementary and GEPT Intermediate. Each has a high, mid and low essay with feedback in Chinese, English, Japanese and Korean. Before, choosing one of these exams showed a sample from another exam. All prompts and essays are original.

### Fixed
- On the home page, an exam picked from the full list of nine is now used by the sample, paste-and-grade and guide buttons. Before, they kept the previous exam.
- Opening the grading desk directly, or switching language before picking a sample, now shows a sample for that language's first exam instead of the Taiwan GSAT one. A sample you picked yourself stays open.
- If you opened another essay while proofreading the original text, saving could overwrite that other essay. A draft now stays with its own essay and comes back when you return to it.
- The Japanese and Korean interfaces now use Japanese and Korean fonts, so punctuation sits where it should.

### 繁體中文
**Skill 檔案和 v9.7.0 相同，不用重新下載。**
- 新增：原本沒有範例的五種考試都補上了：日本英檢、IELTS Task 1、GRE、GEPT 初級和中級。每種都有高、中、低分三篇，評語有中、英、日、韓四種語言。之前選這些考試，看到的是別種考試的範例。題目和作文都是原創。
- 修正：在首頁的「全部 9 種考試」選考試後，「先看範例」、貼上批改和使用說明的按鈕都會跟著換。之前還是停在原本的考試。
- 修正：直接打開批改桌，或還沒選範例就切換語言時，會顯示該語言第一種考試的範例，不再都是台灣學測。自己選過的範例會留著。
- 修正：校對原文時如果切到另一篇作文，按儲存可能蓋掉那一篇。現在草稿只屬於原本那篇，切回去還在。
- 修正：日文和韓文介面改用自己的字型，標點位置不再跑掉。

## v9.7.0 (2026-12-30)

**🆕 The Skill files changed. If you installed EssayDot before, download them again and replace the old files.**

### Changed
- New accuracy rules in the Skill and in every grading prompt you copy from the website. Your AI must name the rule before it marks something as an error, accept both US and UK English, treat style and tone as suggestions, and return zero errors when an essay has none. AI can still make mistakes, so the results page and the report now say so.
- The grading checker no longer fails an essay for having no errors. One test case wrongly listed "make people buy" as an error; it is corrected, and four new test essays list correct English that should be left alone.

### Fixed
- Typhoon samples: "the rain had barely drizzled" is correct, so it moved from errors to suggestions. In the low-score sample, the correction now changes only what is wrong, and the word count is right.
- Other samples (pets, IELTS, TOEFL, bubble tea diary): four correct phrases, such as "tailored outfits" and "each other's desk", are no longer listed as errors. The low-score samples now list every error they correct, and the corrected text changes only what is wrong.
- Saved copies of all 15 samples update themselves. Feedback and text you wrote stay as they are.
- The Skill downloads on the website now always give the latest version. The full package (.zip) button was broken and works again.

### 繁體中文
**🆕 Skill 檔案有更新。以前安裝過的人，請重新下載並換掉舊檔。**
- 新增防誤判規則，Skill 和網站複製的批改指令都有：AI 要說得出規則才能判錯，美式和英式英文都接受，風格和語氣只當建議，沒有錯就回報零錯誤。AI 還是可能判錯，所以結果頁和報告都加了提醒。
- 修正檢查工具：作文沒有錯不再算不合格。有一題測試把正確的 “make people buy” 列為錯誤，已更正，另外加了四篇測試作文，標出不該被判錯的正確英文。
- 修正颱風範例：“the rain had barely drizzled” 是正確的，改列為建議；低分範例只改真正錯的地方，字數也已更正。
- 修正其他範例（寵物、IELTS、TOEFL、珍奶日記）：四處正確的英文，例如 “tailored outfits” 和 “each other's desk”，不再列為錯誤；低分範例的錯誤清單補齊，修正版也只改真正錯的地方。
- 瀏覽器裡存過的 15 篇舊範例都會自動更新，你自己寫的講評和文字會保留。
- 修正：網站的 Skill 下載連結，現在永遠會拿到最新版。「下載完整包 (.zip)」按鈕原本打不開，也修好了。

## v9.6.3 (2026-12-30)

### Fixed
- The typhoon sample no longer marks "school was canceled" as a mistake. It is correct, common English. The same wrong advice was removed from the model-essay checklist, and samples already saved in your browser are updated.
- The top bar of the grading desk no longer runs off the screen on phones, and its buttons no longer cover each other on tablets. The help and Skill buttons show only their icon at those sizes.

### 繁體中文
- 修正：颱風範例不再把 “school was canceled” 判成錯誤，這是正確又常見的英文。範文區的錯誤清單也一起更正，瀏覽器裡存過的舊範例會自動更新。
- 修正：批改畫面最上面的按鈕在手機上不再超出螢幕，在平板上不再互相蓋住。說明和 Skill 按鈕在這些尺寸只顯示圖示。

## v9.6.2 (2026-12-30)

### Fixed
- IELTS and TOEFL samples: scores, feedback, error explanations and tips were written in English only, so they stayed in English in the Japanese, Korean and Chinese interfaces. They now follow the selected language. Samples already saved in your browser are updated too.
- TOEFL 2026 now opens its own sample. The page used to say there was none.
- Changing the exam inside the desk while a sample is open now switches the sample, or shows a note when that exam has no sample yet.
- The message shown when you switch samples no longer mixes in Chinese.
- Feedback you edited on a sample is kept when you reopen the sample or switch between high, mid and low.
- Copied prompts no longer drop a word when one of your corrections is only a number.
- Text in your own essays (labels, feedback, tips) is shown and exported as saved, never partly translated.

### 繁體中文
- 修正：IELTS、TOEFL 範例的評語、錯誤說明和建議原本只有英文，現在會跟著所選語言顯示，瀏覽器裡存過的舊範例也會更新。
- 修正：TOEFL 2026 會開自己的範例；在批改桌換考試時，範例會跟著換，沒有範例的會註明。
- 修正：切換範例的提示不再混入中文；改過的範例講評會保留；複製的指令不再漏字；自己作文的內容在畫面和匯出檔都照原樣顯示。

## v9.6.1 (2026-12-30)

### Fixed
- **Sample content now follows the language you choose.** With English, Japanese or Korean selected, the sample prompts, scores and feedback, error explanations, model-essay notes, sentence patterns and overall comments used to stay in Traditional Chinese. They now appear in your language.
- **Prompts for your own AI now ask for replies in your language.** The prompts for practice questions, model essays, sentence checks, rewrites, follow-up questions and overall comments used to ask for Traditional Chinese every time.
- Messages, dialogs and exported PDF, Word and text files follow the selected language too.
- Exams without their own sample yet (such as Eiken, GRE and GEPT) open an IELTS sample in English, Japanese and Korean, with a note that says so.

### Unchanged
- Your saved essays, edited comments and custom export templates are not translated or overwritten when you switch language.
- The Skill files (`SKILL.md`, `essaydot-skill.zip`, rubrics) are the same as in v9.6.0, so there is no need to reinstall.

### Known limits
- The instructions inside most copied prompts are still written in Chinese, with a rule at the top that sets the reply language.

---

### 繁體中文
- 修正：切換成英、日、韓文時，範例題目、評語、錯誤說明、範文解析、句型和講評會跟著換語言，不再停在中文。
- 修正：複製給 AI 的指令，會要求 AI 用你選的語言回答。
- 提示訊息、對話框和匯出的檔案也會跟著換語言。
- 還沒有專屬範例的考試（如 Eiken、GRE、GEPT），英、日、韓文版會先顯示 IELTS 範例並註明。
- 切換語言不會改到你存的作文、改過的講評和自訂匯出格式。Skill 檔案和 v9.6.0 相同，不用重裝。
- 目前限制：多數複製指令的內文仍是中文，開頭會指定 AI 回答的語言。

## v9.6.0 (2026-12-29)

First public release.
