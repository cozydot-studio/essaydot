// EssayDot v9.9 — Open 2026 Exam Scoring Criteria + Deterministic Checks + 4-Language AI Instruction
import { getAiLanguageInstruction, localizePrompt } from './i18n.js?v=9.15';

export const MAX_SHORT_ESSAY_WORDS = 3000;

export const PACK_ID_ALIASES = {
  'ielts-en': 'ielts-t2',
  'gept-en': 'gept-inter',
  'gmat-en': 'gre-en',
  'toefl-2026': 'toefl-en'
};

export function resolvePack(packId) {
  const mapped = PACK_ID_ALIASES[packId] || packId;
  return SKILL_PACKS[mapped] || SKILL_PACKS['gsat-en'];
}

export const REWRITE_STYLES = [
  {
    id: 'exam',
    label: '🎓 考場高分範文風',
    shortLabel: '考場高分範文',
    desc: '比學生目前程度高 1–2 級、考場真實寫得出來的自然佳作（不堆砌冷僻字）'
  },
  {
    id: 'native',
    label: '💬 道地母語自然風',
    shortLabel: '道地母語自然風',
    desc: '拿掉考試模板味（如 In my opinion / In conclusion），像真實母語者流暢自然的表達'
  },
  {
    id: 'economist',
    label: '📰 經濟學人精煉評論風',
    shortLabel: '精煉評論風',
    desc: '論點俐落、動詞精準、去蕪存菁的高階專欄寫作語氣'
  },
  {
    id: 'shakespeare',
    label: '🎭 莎士比亞古典文學風',
    shortLabel: '莎士比亞文學風',
    desc: '古典戲劇語氣與詩意修辭（拓展語感、體會英文修辭張力與趣味）'
  },
  {
    id: 'custom',
    label: '✏️ 自訂風格…',
    shortLabel: '自訂風格',
    desc: '自由輸入任何你想模仿的風格（例：TED 演講風、海明威極簡風、商務 Email 專業風）'
  }
];

export const TEACHER_FOCUS_PRESETS = [
  '戒掉 very / good / bad 等基礎詞',
  '練習合併短句（分詞構句／關係子句）',
  '去考試模板味、像母語者自然表達',
  '升級學術／論說高階搭配詞',
  '單字維持高中／國中課綱親民範圍',
  '加強論點具體例子與結尾共鳴'
];

// Eiken raw scores differ by grade and task, so one fixed maxScore is only the default.
const EIKEN_TASK_SCALE_RULE =
  '【滿分依級別與題型】3級 Email 9 分（内容・語彙・文法各 0–3，不評構成）；準2級 Email 12 分（内容・語彙・文法各 0–4，不評構成）；1級 要約與意見論述各 32 分（4 觀點各 0–8）；其他題型 16 分（4 觀點各 0–4）。先確認級別與題型，再照這裡填 maxScore 和每個觀點的 max，不評的觀點整項拿掉；格式範例和評分檔欄位裡的 16 和 4 都只是預設值。分數級距以 16 分為準，其他滿分按比例換算：9 分制為 8–9／6–7／5 以下，12 分制為 11–12／8–10／7 以下，32 分制為 28–32／20–27／19 以下。一次批改多題時，每題分開給分。只知道是 Email、看不出級別時，先照準2級 Email 用 12 分；其他看不出級別或題型的情況先用 16 分。兩種情況都要請使用者告知。';

export const SKILL_PACKS = {
  'gsat-en': {
    id: 'gsat-en',
    tier: 'core',
    group: '⭐ 常用考試 · 台灣升學',
    name: '台灣學測英文作文',
    shortName: '學測英文 (20分)',
    maxScore: 20,
    unit: '分',
    audience: '台灣高中生・依大考中心 CEEC 108 課綱公開評分原則整理（20 分整體式評分）',
    sourceCitation: '依大考中心（CEEC）108 課綱學測英文作文公開評分原則整理（非官方附屬工具）',
    officialScaleNote: '整體式 20 分（五等第：特優 19–20｜優 15–18｜可 10–14｜差 5–9｜劣 0–4）；未達題目要求之 120 字或未依規定分兩段各扣總分 1 分；四項各 5 分為 EssayDot 診斷拆分',
    hardChecks: {
      minWords: 120,
      minParagraphs: 2,
      wordPenaltyNote: '依大考中心公開評分說明，未達題目要求之 120 單詞扣總分 1 分',
      paraPenaltyNote: '依大考中心公開評分說明，未依題目要求分兩段扣總分 1 分'
    },
    dimensions: [
      { key: 'content', label: '內容 (Content・診斷參考)', max: 5 },
      { key: 'organization', label: '組織 (Organization・診斷參考)', max: 5 },
      { key: 'grammar', label: '文法句構 (Grammar・診斷參考)', max: 5 },
      { key: 'vocabulary', label: '字彙拼字 (Vocabulary・診斷參考)', max: 5 }
    ],
    calibrationRules: [
      '【評分依據：依大考中心 CEEC 108 課綱公開評分原則整理】採「20 分整體式評分為主」，四大項目各 5 分為 EssayDot 教學診斷拆分（非 CEEC 獨立配分），總分須嚴格依五等第評定：',
      '【五等第分數說明（不隨意給高分）】特優 19–20（切題充實、脈絡流暢、句構多變、幾乎無誤，屬全國頂尖範文）；優 15–18（切題完整、分段明確、僅少數微瑕不影響理解）；可 10–14（大致切題但細節偏薄、句型單調或出現明顯文法／拼字錯誤干擾流暢度）；差 5–9（內容殘缺或錯誤頻仍影響理解）；劣 0–4（離題、零碎句子或空白）。',
      '【字數與分段扣分規則】若文章未達題目要求之 120 單詞或未依規定分兩段，須於總分與評語明確扣 1 分。',
      '【切題與脈絡一致】對照題幹確認各項要求（如看圖細節、看法、個人經驗等）都有回應，兩段自然承接、敘事與立場彼此呼應；若文章生硬套用萬用背誦模板導致與題目脫節，須於評語指出。',
      '【展開深度不空泛】好的學測作文不只文法正確，還要把想法寫出畫面與說服力；若開頭空泛或論點只丟結論就收尾，依該篇脈絡引導學生用更具體的原因、生活細節或影響把內容撐起來，同時尊重多元自然的敘事與論述風格，不硬套單一八股公式。',
      '【兩層式批改分離】嚴格區分「第一層 issues（文法錯、單複數、時態、拼字等必改錯誤）」與「第二層 upgrades（文法其實沒錯，但有更道地／更高分的改寫說法）」，兩者盡量標註在不重疊的原文片段。',
      '若輸入為手寫考卷照片，先忠實辨識原文（保留學生拼字錯，不偷偷修正），再進行批改。'
    ]
  },
  'ielts-t2': {
    id: 'ielts-t2',
    tier: 'core',
    group: '⭐ 常用考試 · 國際留學',
    name: 'IELTS Writing Task 2（議論文）',
    shortName: 'IELTS Task 2 (Band 9)',
    maxScore: 9,
    unit: 'Band',
    audience: '雅思學術／一般組 Task 2（≥250 字）・依公開四項標準整理',
    sourceCitation: '依 IELTS Public Band Descriptors（Task 2）公開基準整理（非官方附屬工具）',
    officialScaleNote: '四項標準等權（各 25%，依 IELTS 評分慣例採 0.5 Band 級距）；建議達 250 字以上並妥善分段',
    hardChecks: {
      minWords: 250,
      recommendedParagraphs: 3,
      wordPenaltyNote: 'IELTS Task 2 要求至少 250 words，字數不足會影響論點展開並壓低 Task Response 分數',
      paraPenaltyNote: '建議分 3–4 段（引言／主體段／結論，為寫作建議而非強制段數上限），分段不清會影響 Coherence & Cohesion'
    },
    dimensions: [
      { key: 'tr', label: 'Task Response', max: 9 },
      { key: 'cc', label: 'Coherence & Cohesion', max: 9 },
      { key: 'lr', label: 'Lexical Resource', max: 9 },
      { key: 'gra', label: 'Grammatical Range & Accuracy', max: 9 }
    ],
    calibrationRules: [
      '【評分依據：依 IELTS Public Band Descriptors (Task 2) 公開說明整理】四項等權（各 25%），總分依 IELTS 評分慣例以 0.5 Band 級距呈現。',
      '【Band 分數說明（不隨意給高分）】Band 8+：立場完全展開、少見詞彙搭配精準、絕大多數句子無錯；Band 7：回應所有子題、邏輯清楚、多數句子正確（偶有小錯）；Band 6：立場大致清楚但延伸不均、轉折略顯機械、有明顯文法／用字錯但不阻礙溝通；Band 5 以下：子題漏答、中式直譯或頻繁文法錯干擾理解。',
      '嚴懲「考場萬用背誦模板」與空泛開場（如 Nowadays, with the rapid development of society...），並在第二層 upgrades 示範高一個 Band（如 6.0 → 7.0）的自然學術搭配。'
    ]
  },
  'ielts-t1': {
    id: 'ielts-t1',
    tier: 'core',
    group: '⭐ 常用考試 · 國際留學',
    name: 'IELTS Writing Task 1（圖表／書信）',
    shortName: 'IELTS Task 1 (Band 9)',
    maxScore: 9,
    unit: 'Band',
    audience: '雅思學術圖表描述 / 一般組書信（≥150 字）・Task Achievement 標準',
    sourceCitation: 'IELTS Official Public Band Descriptors — Task 1（Task Achievement 版本）',
    officialScaleNote: '四項標準各佔 25%；Academic 必須有清楚 Overview（總覽趨勢）且禁主觀推測，至少 150 字',
    hardChecks: {
      minWords: 150,
      minParagraphs: 2,
      wordPenaltyNote: 'IELTS Task 1 規定至少 150 words，字數不足會壓低 Task Achievement',
      paraPenaltyNote: '建議明確分段（改寫題目＋Overview 總覽＋細節數據比較）'
    },
    dimensions: [
      { key: 'ta', label: 'Task Achievement', max: 9 },
      { key: 'cc', label: 'Coherence & Cohesion', max: 9 },
      { key: 'lr', label: 'Lexical Resource', max: 9 },
      { key: 'gra', label: 'Grammatical Range & Accuracy', max: 9 }
    ],
    calibrationRules: [
      '【公開基準參考：IELTS Task 1 Band Descriptors】第一項為 Task Achievement（非 Task Response）：學術組必須給出清晰 Overview（主要趨勢／最高最低比較），不可對圖表背後原因做主觀推測。',
      '【Band 分水嶺】沒有明確 Overview 時 Task Achievement 通常無法上 Band 7；數據引用錯誤或只是流水帳列數字扣分明顯。',
      '第二段 upgrades 重點示範精準趨勢動詞（surge / plateau / overtake / account for）與對比句構。'
    ]
  },
  'daily-en': {
    id: 'daily-en',
    tier: 'core',
    group: '⭐ 常用練習 · 自我精進',
    name: '自己學英文・日常短文與日記（≤ 3,000字）',
    shortName: '自我精進寫作 (10分)',
    maxScore: 10,
    unit: '分',
    audience: '不想只靠 AI 代寫、想真正養成英文表達力的自學者',
    sourceCitation: 'EssayDot 自我精進寫作架構（保留個人聲音 × 去 AI 腔 × 道地母語搭配）',
    officialScaleNote: '無僵硬考試格式限制，重點看「是否自然像真人、文法不卡頓、戒掉中式直譯與偷懶詞」',
    hardChecks: {
      minWords: 30,
      minParagraphs: 1,
      checkWeakWords: true
    },
    dimensions: [
      { key: 'naturalness', label: '道地自然度', max: 3 },
      { key: 'grammar', label: '文法正確度', max: 3 },
      { key: 'clarity', label: '語意與節奏', max: 2 },
      { key: 'vocabulary', label: '用字精準度', max: 2 }
    ],
    calibrationRules: [
      '核心理念：使用者不是要你幫他代寫成 AI 公版文章，而是想保留自己的語氣並學會更道地的英文表達。',
      '第一段 issues 只抓真正卡頓或文法錯誤的地方；第二段 upgrades 挑選 3–5 句「文法全對，但母語者會說得更自然有感」做逐句示範，禁用僵硬考試模板詞與 AI 浮誇腔。',
      '若文章夾雜中文詞（寫到一半卡住），幫忙補上最道地的英文說法並說明生活使用情境。'
    ]
  },
  'gept-inter': {
    id: 'gept-inter',
    tier: 'standard',
    group: '台灣檢定 · LTTC 全民英檢',
    name: '全民英檢 GEPT 中級／中高級寫作',
    shortName: 'GEPT 中/中高級 (5級)',
    maxScore: 5,
    unit: '級分',
    audience: 'LTTC 全民英檢中級（約 120 字）／中高級（150–180 字）引導寫作',
    sourceCitation: 'LTTC 財團法人語言訓練測驗中心 GEPT 寫作能力測驗評分說明（0–5 級分雙閱制）',
    officialScaleNote: '人工雙閱給 0–5 級分再換算 100 分；中級／中高級複試寫作通過標準為 80 分（約達 4 級分以上）',
    hardChecks: {
      minWords: 120,
      minParagraphs: 1,
      wordPenaltyNote: 'GEPT 中級引導寫作建議約 120 字（中高級約 150–180 字），過短不易達 4 級分通過門檻'
    },
    dimensions: [
      { key: 'task', label: '切題與內容完整', max: 5 },
      { key: 'coherence', label: '結構與連貫性', max: 5 },
      { key: 'grammar', label: '文法與句構穩定度', max: 5 },
      { key: 'wording', label: '用字與拼寫準確度', max: 5 }
    ],
    calibrationRules: [
      '【公開基準參考：LTTC GEPT 0–5 級分】5 級分＝切題完整、語意自然、幾乎無誤；4 級分（多數通過 80 分水準）＝良好完成任務、偶有小瑕疵但不影響溝通；3 級分＝勉強可懂但文法／用字錯誤偏多；2 級分以下＝不及格。',
      '註：台灣國中教育會考不考英文作文，本模式依照 LTTC 全民英檢中級／中高級標準評分。',
      '第二段 upgrades 示範高中／大學日常學得會的實用句型，不堆砌冷僻字。'
    ]
  },
  'gept-elem': {
    id: 'gept-elem',
    tier: 'standard',
    group: '台灣檢定 · LTTC 全民英檢',
    name: '全民英檢 GEPT 初級寫作（看圖寫作）',
    shortName: 'GEPT 初級 (5級)',
    maxScore: 5,
    unit: '級分',
    audience: 'LTTC 全民英檢初級（約 50 字短篇看圖寫作）・通過標準 70 分',
    sourceCitation: 'LTTC 財團法人語言訓練測驗中心 GEPT 初級寫作測驗評分標準（0–5 級分）',
    officialScaleNote: '初級寫作通過標準為 70 分（滿分 100 分，約達 3.5–4 級分）；著重基本句型正確與清楚描述圖片情節',
    hardChecks: {
      minWords: 50,
      minParagraphs: 1,
      wordPenaltyNote: 'GEPT 初級看圖寫作要求約 50 字，須完整交代圖片人物與事件經過'
    },
    dimensions: [
      { key: 'task', label: '圖片情節完整度', max: 5 },
      { key: 'coherence', label: '故事連貫度', max: 5 },
      { key: 'grammar', label: '基礎文法（時態/三單）', max: 5 },
      { key: 'wording', label: '基礎字彙與拼字', max: 5 }
    ],
    calibrationRules: [
      '【公開基準參考：LTTC GEPT 初級】著重基本語意清楚、過去式／現在進行式時態穩定、名詞單複數與拼字正確，不要求艱深詞彙。',
      '第一段 issues 聚焦國中小核心錯誤（be 動詞重複、三單 -s、過去式、漏主詞）；第二段 upgrades 僅用基礎 2,000 字範圍內示範更順暢的簡單句與連接詞。'
    ]
  },
  'toefl-en': {
    id: 'toefl-en',
    tier: 'standard',
    group: '國際留學 · 2026 公開新制',
    name: 'TOEFL iBT Writing（2026 新制）',
    shortName: 'TOEFL 2026 (0-5分)',
    maxScore: 5,
    unit: '分',
    audience: 'ETS 2026 新制 Write an Email / Write for an Academic Discussion',
    sourceCitation: 'ETS TOEFL iBT Official Writing Rubrics（2026 新制：單題 0–5 分，對應總成績 1–6 CEFR Band）',
    officialScaleNote: '2026 新制取消舊版 Independent / Integrated 長文，改為 Write an Email（約 7 分鐘）與 Academic Discussion（約 10 分鐘），單題依 0–5 分評分',
    hardChecks: {
      minParagraphs: 1,
      wordPenaltyNote: 'Academic Discussion 建議至少 100 words；Write an Email 不套用這個下限，改看是否涵蓋所有交辦要點、語氣是否合適'
    },
    dimensions: [
      { key: 'relevance', label: '任務達成與觀點展開', max: 5 },
      { key: 'register', label: '互動銜接與語氣（Email禮儀/討論回應）', max: 5 },
      { key: 'language', label: '句型多樣與詞彙精準', max: 5 },
      { key: 'accuracy', label: '文法與拼寫控制度', max: 5 }
    ],
    calibrationRules: [
      '【公開基準參考：ETS TOEFL iBT 2026 新制】自動辨識本篇為「Write an Email（商務／校園實用書信）」或「Write for an Academic Discussion（線上課堂討論）」，單題依公開 0–5 分規準評分（並於評語換算對照 2026 新制 1–6 CEFR Band）。',
      '【高分 5 分關鍵】Email 題必須精準掌握收件人稱呼、禮貌語氣（register）與所有任務要求；Academic Discussion 必須提出鮮明新觀點並自然呼應討論串，嚴懲照抄題目或冗長罐頭模板。',
      '【字數】Academic Discussion 建議至少 100 words；明顯不足且論點沒展開時，反映在「任務達成與觀點展開」。Write an Email 不套用這個下限：只要完整回應每個要點，就不因字數少而扣分。',
      '對限時作答的極少數輕微筆誤（first-draft typos）依 ETS 公開評分精神合理寬容，但不容忍阻礙理解的句構錯誤。'
    ]
  },
  'gre-en': {
    id: 'gre-en',
    tier: 'standard',
    group: '國際留學 · 研究所分析寫作',
    name: 'GRE Analytical Writing（Analyze an Issue）',
    shortName: 'GRE AWA (6分制)',
    maxScore: 6,
    unit: '分',
    audience: '研究所／商學院申請（註：GMAT Focus 已取消作文，改用 GRE Issue 0–6 分標準）',
    sourceCitation: 'ETS GRE General Test — Analyze an Issue Official Scoring Guide（0–6 分，0.5 遞增）',
    officialScaleNote: '現行 GRE 僅考 1 題 Analyze an Issue（30 分鐘），0–6 分（0.5 遞增）；4.0–4.5 為多數研究所具競爭力門檻',
    hardChecks: {
      recommendedWords: 300,
      recommendedParagraphs: 4,
      wordPenaltyNote: 'GRE Issue 無硬性字數下限，但 4.5+ 分論述通常需 350–500 words 才能深入展開正反讓步與具體例證'
    },
    dimensions: [
      { key: 'insight', label: '批判思考與立場深度', max: 6 },
      { key: 'reasoning', label: '推論嚴密性與具體例證', max: 6 },
      { key: 'organization', label: '長篇論證結構與讓步段', max: 6 },
      { key: 'language', label: '學術英文駕馭度', max: 6 }
    ],
    calibrationRules: [
      '【公開基準參考：ETS GRE Analyze an Issue 0–6 整體評分】6.0/5.5 須展現細膩多面向批判（含反方讓步與界定前提條件）；4.0/4.5 為立場清楚、例證適切的穩健論證；3.0 以下為論點扁平或語言錯誤干擾思考表達。',
      '特別提醒：因 GMAT Focus Edition 已全面取消 AWA 作文，本模式正式採用現行 GRE Issue 評分標準。',
      '第二段 upgrades 專注強化讓步轉折、刪除贅字與精準學術動詞。'
    ]
  },
  'eiken-jp': {
    id: 'eiken-jp',
    tier: 'standard',
    group: '日本檢定 · 2024 改制最新',
    name: '日本英檢 Eiken Writing（2024 新制）',
    shortName: '日本英檢 (9–32分)',
    maxScore: 16,
    unit: '点',
    audience: '日本英檢 3級〜1級（意見論述・準2級プラス以上要約問題・準2/3級 Email 問題）',
    sourceCitation: '公益財團法人日本英語檢定協會 2024 年度改制ライティング 4 観点採点基準',
    officialScaleNote: '依級別與題型：大多 16 分（内容・構成・語彙・文法各 0–4）；3級 Email 9 分、準2級 Email 12 分（都不評構成）；1級每題 32 分。原始分數再換算成 CSE 分數。準2級プラス以上有「要約問題（嚴禁照抄原文、必須 Paraphrase）」',
    taskScaleRule: EIKEN_TASK_SCALE_RULE,
    hardChecks: {
      minParagraphs: 1,
      wordPenaltyNote: '建議字數依級別與題型而不同（最短是 3級 Email 15–25 字，最長是 1級意見論述 200–240 字），請對照評分規則裡的字數表'
    },
    dimensions: [
      { key: 'content', label: '内容 Content', max: 4 },
      { key: 'structure', label: '構成 Structure', max: 4 },
      { key: 'vocabulary', label: '語彙 Vocabulary', max: 4 },
      { key: 'grammar', label: '文法 Grammar', max: 4 }
    ],
    calibrationRules: [
      EIKEN_TASK_SCALE_RULE,
      '【配分來源】英檢官網寫明 3級、準2級意見論述是 16 分；兩種 Email、2級與準1級的配分整理自旺文社；1級的 32 分只有民間教學網站的資料；準2級プラス沒有找到公開配分，暫用 16 分。',
      '【建議字數：依英檢 2026 年度第 1 回試題本】3級：Email 15–25、意見 25–35；準2級：Email 40–50、意見 50–60；準2級プラス：要約 25–35、意見 50–60；2級：要約 45–55、意見 80–100；準1級：要約 60–70、意見 120–150；1級：要約 90–110、意見 200–240。先確認級別與題型再對照；Email 只算考生自己寫的部分。明顯少於建議字數時，在評語指出，並反映在内容分數；只差幾個字不扣。看不出級別時，不要因字數扣分，並請使用者告知級別。',
      '若為「要約問題（Summary）」：嚴格檢查是否涵蓋原段落核心重點、不摻入個人意見、並確實用自己的話改寫（Paraphrase，不得整句照抄原文）！',
      '若為「意見論述」：保留考生原本立場與理由數量，不可擅自刪改論點，只強化結構銜接與文法準確度。'
    ]
  }
};

// --- Layer 1: Deterministic Front-End Hard Checks (100% Exact Code, Never Guessed by AI!) ---
const OVERUSED_WEAK_WORDS = ['very', 'good', 'bad', 'maybe', 'nice', 'thing', 'things', 'a lot of'];

export function runDeterministicChecks(packId, essayText = '', lang = 'zh-TW', taskLimits = {}) {
  const pack = resolvePack(packId);
  const raw = (essayText || '').trim();
  const words = raw ? raw.split(/\s+/).filter(Boolean) : [];
  const wordCount = words.length;
  const paragraphs = raw
    ? raw
        .split(/\n\s*\n+/)
        .map((p) => p.trim())
        .filter(Boolean)
    : [];
  const paraCount = paragraphs.length;
  const hc = { ...pack.hardChecks, ...taskLimits };
  const checks = [];

  const L = {
    'zh-TW': {
      wOk: (w, m) => `字數達標（${w} / ≥${m} 字）`,
      wLow: (w, m) => `字數不足（${w} / 規定 ≥${m} 字）`,
      wStat: (w) => `字數統計：${w} 字`,
      pOk: (p) => `分段符合（共 ${p} 段）`,
      pLow: (p, m) => `分段不足（僅 ${p} 段 / 規定 ≥${m} 段）`,
      cnNum: '偵測到中文題號標記 (一)/(二)',
      weak: (s) => `高頻平淡詞重複：${s}`,
      cap: (w, m) => `超過短文上限（${w} > ${m} 字）`
    },
    en: {
      wOk: (w, m) => `Words OK (${w} / ≥${m})`,
      wLow: (w, m) => `Under word limit (${w} / ≥${m})`,
      wStat: (w) => `Word count: ${w}`,
      pOk: (p) => `Paragraphs OK (${p})`,
      pLow: (p, m) => `Paragraphs low (${p} / ≥${m})`,
      cnNum: 'Chinese numbering detected',
      weak: (s) => `Repeated weak words: ${s}`,
      cap: (w, m) => `Over short-essay cap (${w} > ${m})`
    },
    ja: {
      wOk: (w, m) => `語数クリア（${w} / ≥${m}語）`,
      wLow: (w, m) => `語数不足（${w} / 目安 ≥${m}語）`,
      wStat: (w) => `語数：${w}語`,
      pOk: (p) => `段落構成OK（${p}段落）`,
      pLow: (p, m) => `段落不足（${p} / ≥${m}段落）`,
      cnNum: '不要な番号表記を検出',
      weak: (s) => `単調語の重複：${s}`,
      cap: (w, m) => `上限超過（${w} > ${m}語）`
    },
    ko: {
      wOk: (w, m) => `단어 수 충족 (${w} / ≥${m})`,
      wLow: (w, m) => `단어 수 부족 (${w} / ≥${m})`,
      wStat: (w) => `단어 수: ${w}`,
      pOk: (p) => `문단 구성 충족 (${p}문단)`,
      pLow: (p, m) => `문단 부족 (${p} / ≥${m}문단)`,
      cnNum: '불필요한 번호 표기 감지',
      weak: (s) => `단순 단어 반복: ${s}`,
      cap: (w, m) => `단문 한도 초과 (${w} > ${m})`
    }
  }[lang] || {
    wOk: (w, m) => `字數達標（${w} / ≥${m} 字）`,
    wLow: (w, m) => `字數不足（${w} / 規定 ≥${m} 字）`,
    wStat: (w) => `字數統計：${w} 字`,
    pOk: (p) => `分段符合（共 ${p} 段）`,
    pLow: (p, m) => `分段不足（僅 ${p} 段 / 規定 ≥${m} 段）`,
    cnNum: '偵測到中文題號標記 (一)/(二)',
    weak: (s) => `高頻平淡詞重複：${s}`,
    cap: (w, m) => `超過短文上限（${w} > ${m} 字）`
  };

  // 1. Word count check
  if (hc.minWords) {
    const ok = wordCount >= hc.minWords;
    checks.push({
      id: 'wordCount',
      status: ok ? 'pass' : 'fail',
      label: ok ? L.wOk(wordCount, hc.minWords) : L.wLow(wordCount, hc.minWords),
      detail: ok ? 'Meets official word count requirement' : hc.wordPenaltyNote || `Recommended >= ${hc.minWords} words`
    });
  } else {
    checks.push({
      id: 'wordCount',
      status: 'info',
      label: L.wStat(wordCount),
      detail: 'Short essay limit <= 3,000 words'
    });
  }

  // 2. Paragraph count check
  if (hc.minParagraphs && hc.minParagraphs > 1) {
    const ok = paraCount >= hc.minParagraphs;
    checks.push({
      id: 'paragraphs',
      status: ok ? 'pass' : 'fail',
      label: ok ? L.pOk(paraCount) : L.pLow(paraCount, hc.minParagraphs),
      detail: ok ? 'Clear paragraph structure' : hc.paraPenaltyNote || `Recommended >= ${hc.minParagraphs} paragraphs`
    });
  }

  // 3. GSAT Chinese numbering trap check e.g. (一) (二)
  if (hc.forbidChineseNumbering && /[（(][一二三四1-4][）)]|^[一二三]、/m.test(raw)) {
    checks.push({
      id: 'cnNum',
      status: 'warn',
      label: L.cnNum,
      detail: 'Avoid Chinese numbering in English essays; use blank-line paragraphs instead.'
    });
  }

  // 4. Overused weak word & repetition detector
  const lower = raw.toLowerCase();
  const repeatedHits = [];
  OVERUSED_WEAK_WORDS.forEach((w) => {
    const re = new RegExp(`\\b${w.replace(/\s+/g, '\\s+')}\\b`, 'g');
    const hits = (lower.match(re) || []).length;
    if (hits >= 2) repeatedHits.push(`${w} ×${hits}`);
  });
  if (repeatedHits.length > 0) {
    checks.push({
      id: 'weakWords',
      status: 'warn',
      label: L.weak(repeatedHits.slice(0, 3).join(', ')),
      detail: 'Consider replacing repeated filler words in Tier 2 upgrades.'
    });
  }

  // 5. Max short essay cap check
  if (wordCount > MAX_SHORT_ESSAY_WORDS) {
    checks.push({
      id: 'maxCap',
      status: 'warn',
      label: L.cap(wordCount, MAX_SHORT_ESSAY_WORDS),
      detail: 'Recommended <= 3,000 words per essay'
    });
  }

  return {
    wordCount,
    paraCount,
    checks,
    summaryForPrompt: checks.map((c) => `- [${c.status.toUpperCase()}] ${c.label}: ${c.detail}`).join('\n')
  };
}

export function resolveStyleMeta(styleId, customStyle = '') {
  if (styleId === 'custom') {
    const clean = (customStyle || '').trim() || '自然優雅進階風格';
    return {
      id: 'custom',
      label: `✏️ ${clean}`,
      shortLabel: clean,
      desc: `依使用者指定風格「${clean}」進行整篇改寫，同時保留原文核心想法`
    };
  }
  return REWRITE_STYLES.find((s) => s.id === styleId) || REWRITE_STYLES[0];
}

export const RUBRIC_FRAMEWORK_VERSION = 'EssayDot Open Rubric v2026.1';

export const OFFICIAL_SOURCE_META = {
  'gsat-en': {
    org: '財團法人大學入學考試中心（CEEC）',
    url: 'https://www.ceec.edu.tw/',
    verifiedYear: '108 課綱現行制（2026 核實）',
    anchors: [
      { band: '特優 19–20', desc: '完全切題且細節充實、結構脈絡流暢、句構多變、幾乎無文法拼字錯誤（全國頂尖範文）' },
      { band: '優 15–18', desc: '切題完整、分段清楚、句型有變化、僅極少數微瑕不影響整體閱讀' },
      { band: '可 10–14', desc: '大致切題但細節偏薄、句型略單調，或有明顯文法／拼字錯誤干擾流暢度' },
      { band: '差 5–9', desc: '內容殘缺、語意不清或基本文法錯誤頻仍影響理解' },
      { band: '劣 0–4', desc: '離題、零碎不成句或空白；未滿 120 字或未分兩段各扣總分 1 分' }
    ]
  },
  'ielts-t2': {
    org: 'IELTS Partners（British Council / IDP / Cambridge）',
    url: 'https://ielts.org/organisations/ielts-for-organisations/ielts-scoring-in-detail',
    verifiedYear: 'Public Band Descriptors（2023+ 現行）',
    anchors: [
      { band: 'Band 8.0+', desc: '全面深入回應各子題、少見詞彙搭配精準、絕大多數句子 error-free' },
      { band: 'Band 7.0', desc: '立場明確且延伸完整、頻繁出現 error-free sentences，僅偶發小瑕疵' },
      { band: 'Band 6.0', desc: '回應題目但論點展開不均、轉折略顯機械、有明顯文法／用字錯但不阻礙理解' },
      { band: 'Band 5.0↓', desc: '子題遺漏、重複背誦模板或頻繁中式直譯干擾溝通；未滿 250 字嚴重受限' }
    ]
  },
  'ielts-t1': {
    org: 'IELTS Partners（British Council / IDP / Cambridge）',
    url: 'https://ielts.org/organisations/ielts-for-organisations/ielts-scoring-in-detail',
    verifiedYear: 'Task 1 Public Band Descriptors（現行）',
    anchors: [
      { band: 'Band 7.0+', desc: '具備清晰 Overview（總覽趨勢）、精準挑選關鍵數據比較、無主觀臆測' },
      { band: 'Band 6.0', desc: '有 Overview 但細節略漏或數據描述略顯流水帳、語言偶有小錯' },
      { band: 'Band 5.0↓', desc: '缺少 Overview、數據錯誤或未滿 150 字，Task Achievement 受限' }
    ]
  },
  'daily-en': {
    org: 'EssayDot 自我精進寫作框架（CozyDot Studio）',
    url: 'https://cozydot.app/',
    verifiedYear: 'Open Framework v2026.1',
    anchors: [
      { band: '9–10 分', desc: '自然像真實母語者、語氣鮮明、幾乎無文法或中式直譯痕跡' },
      { band: '7–8 分', desc: '語意清楚流暢，僅少數時態／搭配詞可升級得更道地' },
      { band: '5–6 分', desc: '可理解想法，但基礎文法錯誤或平淡中式直譯較明顯' }
    ]
  },
  'gept-inter': {
    org: '財團法人語言訓練測驗中心（LTTC GEPT）',
    url: 'https://www.gept.org.tw/',
    verifiedYear: '0–5 級分雙閱制（通過線 80 分 ≈ 4 級分）',
    anchors: [
      { band: '5 級分', desc: '內容切題完整、結構流暢、用字精準且幾乎無文法拼字錯誤' },
      { band: '4 級分（通過）', desc: '良好完成任務，偶有小瑕疵但不影響整體溝通（約對應 80 分通過門檻）' },
      { band: '3 級分↓', desc: '文法／用字錯誤偏多造成閱讀障礙，或字數內容不足' }
    ]
  },
  'gept-elem': {
    org: '財團法人語言訓練測驗中心（LTTC GEPT 初級）',
    url: 'https://www.gept.org.tw/',
    verifiedYear: '初級看圖寫作 0–5 級分（通過線 70 分）',
    anchors: [
      { band: '4–5 級分', desc: '完整描述圖片情節、基礎時態與單複數穩定、拼字正確' },
      { band: '3 級分↓', desc: '遺漏圖片重點或基礎 be 動詞／時態錯誤影響理解' }
    ]
  },
  'toefl-en': {
    org: 'ETS TOEFL iBT Official',
    url: 'https://www.ets.org/toefl/test-takers/ibt/scores/understand-scores.html',
    verifiedYear: '2026 新制（Email / Academic Discussion · 單題 0–5 分）',
    anchors: [
      { band: '5 分（約 Band 5.5–6）', desc: '精準達成任務與語氣禮儀、觀點鮮明且句型多樣，幾無阻礙理解之錯誤' },
      { band: '4 分', desc: '清楚切題但展開略淺，偶有語言小錯但不影響流暢溝通' },
      { band: '3 分↓', desc: '過度依賴罐頭模板、照抄題目，或句構詞彙受限' }
    ]
  },
  'gre-en': {
    org: 'ETS GRE General Test Official',
    url: 'https://www.ets.org/gre/test-takers/general-test/scores/score-descriptors.html',
    verifiedYear: 'Analyze an Issue（1 題 30 分鐘 · 0–6 分制）',
    anchors: [
      { band: '5.5–6.0', desc: '深刻批判分析、具備反方讓步與界定前提、高階學術英文駕馭度' },
      { band: '4.0–4.5', desc: '立場清楚、論據具說服力、句構穩健（多數研究所具競爭力門檻）' },
      { band: '3.0↓', desc: '論點扁平或語言錯誤干擾複雜思考表達' }
    ]
  },
  'eiken-jp': {
    org: '公益財團法人日本英語檢定協會（Eiken）',
    url: 'https://www.eiken.or.jp/eiken/',
    verifiedYear: '2024 改制 4 觀點採點（意見論述・要約・Email）',
    anchors: [
      { band: '14–16 点', desc: '四觀點（内容・構成・語彙・文法）全面穩定，要約題精準改寫不照抄' },
      { band: '10–13 点', desc: '任務大致達成但語彙／文法有小錯或部分改寫幅度不足' },
      { band: '9 点↓', desc: '偏題、漏點、嚴重照抄原文或字數明顯偏離目安' }
    ]
  }
};

export function getOfficialMeta(packId) {
  const pack = resolvePack(packId);
  return OFFICIAL_SOURCE_META[pack.id] || OFFICIAL_SOURCE_META['gsat-en'];
}

// Shared by every grading prompt and by the Skill files (build-skill.mjs), so the user's AI does not mark correct English as wrong.
export const ACCURACY_RULES = [
  '「語法必改」（issues）只放客觀錯誤：要說得出違反哪條文法、拼字或用法規則，而且母語者在同樣語境也會認為寫錯。真正的錯要全部列出；沒把握的不要判錯。',
  '有更好的說法、用字簡單、語意稍微重複、偏口語或偏正式，都不算錯，最多放到「進階更好的說法」（upgrades），並說明原句沒有錯。文體或禮貌程度不合題目要求時，寫在評語裡，並依該考試的標準反映在分數上。',
  '美式與英式的拼字、用字和文法都算正確（如 color / colour、on the weekend / at the weekend）；同一篇混用時只提醒統一。',
  '看起來像直譯、但母語者真的會這樣說的句子不算錯。and、but 開頭的句子、句尾介系詞、單數 they、被動語態本身也不算錯。',
  '沒有錯就不要硬湊：issues 留空陣列，minimalFixText 與原文相同，並直接說沒有發現必改的錯。',
  'fix 只改真正錯的字，不順手換掉沒錯的字。評分、評語、建議和 issues 不可互相矛盾。',
  '輸出前把每一條「語法必改」重看一次：說不出規則，或原句其實可以成立，就移到 upgrades 或刪掉，並同步更正 minimalFixText、評語和分數。'
];
const ACCURACY_BLOCK = `【防止誤判（判錯之前必查）】\n${ACCURACY_RULES.map((r, i) => `${i + 1}. ${r}`).join('\n')}`;

export function buildStandaloneFrameworkPrompt(packId, lang = 'zh-TW') {
  const pack = resolvePack(packId);
  const meta = getOfficialMeta(pack.id);
  const langRule = getAiLanguageInstruction(lang);
  const anchorLines = (meta.anchors || []).map((a) => `- ${a.band}：${a.desc}`).join('\n');
  return `# ${RUBRIC_FRAMEWORK_VERSION}｜${pack.name}
參考來源：${meta.org}（${meta.url}）
標準版本：${meta.verifiedYear}
分數尺規：${pack.officialScaleNote}

【各級分數標準（不隨意給高分，先確認是否符合高一級條件再給分）】
${anchorLines}

【輸出語言要求（最高優先）】
${langRule}

【核心校準規則】
${pack.calibrationRules.map((r, i) => `${i + 1}. ${r}`).join('\n')}

${ACCURACY_BLOCK}

【使用方式】
請依上方公開標準整理與兩層式批改原則（① 基本語法必改 ② 進階更好的說法）批改以下英文作文：
（在此貼上你的英文作文或附上考卷照片）`;
}

// Flow C Quick Mode: Human-readable grading prompt for free web Gemini / ChatGPT / Claude (NO raw JSON!)
export function buildQuickHumanPrompt(packId, essayText = '', examPrompt = '', hasImage = false, options = {}) {
  const pack = resolvePack(packId);
  const meta = getOfficialMeta(pack.id);
  const lang = options.lang || 'zh-TW';
  const langRule = getAiLanguageInstruction(lang);
  const includeWorkbenchJson = options.includeWorkbenchJson !== false;
  const anchorLines = (meta.anchors || []).map((a) => `- ${a.band}：${a.desc}`).join('\n');
  const hardCheck = !hasImage && essayText ? runDeterministicChecks(pack.id, essayText, lang) : null;
  const hcBlock = hardCheck ? `\n【程式先算好的字數與分段檢查】\n${hardCheck.summaryForPrompt}\n` : '';
  const teacherNote = (options.teacherNote || '').trim();
  const noteBlock = teacherNote ? `\n【額外要求】\n- ${teacherNote}\n` : '';
  const styleMeta = resolveStyleMeta(options.rewriteStyleId || 'exam', options.customStyle || '');
  const styleBlock = `\n【進階改寫風格】\n- ${styleMeta.shortLabel}（${styleMeta.desc}）\n`;
  const dimSpec = pack.dimensions.map((d) => `{"key":"${d.key}","label":"${d.label}","score":0,"max":${d.max},"note":"一句話評語"}`).join(',');
  const bodyBlock = hasImage
    ? '（我會在下方附上考卷照片，請先忠實辨識原文並保留拼字錯，再依上方標準批改）'
    : `【待批改英文作文】\n${(essayText || '').trim() || '（請在此貼上你的英文作文，或附上考卷照片）'}`;

  const workbenchBlock = includeWorkbenchJson
    ? `\n\n6. 【選填：給 EssayDot 紅筆書桌貼回用的結構碼】
請在以上 5 段人話報告的「最尾端」，補上一個完整閉合的 \`\`\`json\`\`\` 區塊（單行或精簡排版、issues 最多 10 條、upgrades 最多 3 條、每條解說精簡在一句話內，確保不會超長截斷。錯誤超過 10 個時，第 4 段仍列出全部，這裡只放最影響分數的 10 條，minimalFixText 仍修完全部；沒有錯就寫 "issues": []）：
\`\`\`json
{
  "originalText": "忠實保留原文（若是照片請填完整辨識結果，保留拼字錯）",
  "score": 0,
  "maxScore": ${pack.maxScore},
  "scoreReason": "簡明扣分主因",
  "minimalFixText": "只修完語法錯誤後的完整文章",
  "upgradedText": "自然高分升級版的完整文章",
  "dimensions": [${dimSpec}],
  "howToImprove": ["最優先改善1", "最優先改善2", "最優先改善3"],
  "issues": [{"original":"原文寫錯的精確片段(必須完全出現在originalText中)","shortTag":"2-4字","category":"錯誤類別","hint":"自改提示","fix":"最小修正","reason":"一句白話解釋","example":"類似正確例句"}],
  "upgrades": [{"original":"原文文法沒錯但可升級的精確片段(須出現在originalText與minimalFixText中)","shortTag":"2-5字","category":"升級類別","upgraded":"進階改寫","reason":"一句說明","tip":"可套用句型"}],
  "highlights": [{"phrase":"upgradedText中的高分亮點片段","note":"一句加分說明"}]
}
\`\`\``
    : '';

  return `你是一位嚴謹親切的英文作文閱卷教練。請依照以下【${pack.name}】公開評分標準批改這篇英文作文。
${includeWorkbenchJson ? '【排版規定】前 5 段請直接用乾淨好讀的純文字與條列回覆（方便直接閱讀 Before / After），只在最尾端第 6 段放一個 ```json``` 區塊給 EssayDot 網頁貼回畫紅筆用。' : '【排版規定】請直接用一般好讀的純文字與條列回覆，不要使用程式碼區塊或 JSON 格式。'}

【公開標準來源與分數尺規】
- 主辦單位：${meta.org}（${meta.verifiedYear}）
- 滿分尺規：${pack.officialScaleNote}
${anchorLines}${pack.taskScaleRule ? `\n- ${pack.taskScaleRule}` : ''}

【批改重點】
- 嚴格依照上方分數標準給分，不隨意給高分；先參考字數與分段規定。
- 區分「語法必改（真正寫錯會扣分）」與「進階更好的說法（文法沒錯但能更自然高分）」。
- 若為手寫考卷照片，請先忠實辨識原文並保留拼字錯，再批改。
- 進階改寫請維持自然道地英文，不要用破折號（—）或生硬公版腔。

${ACCURACY_BLOCK}
${hcBlock}${styleBlock}${noteBlock}
【輸出語言】
${langRule}

【請依這 5 段清楚回覆】
1. 總分（/ ${pack.taskScaleRule ? '滿分依上方級別與題型' : `${pack.maxScore} ${pack.unit}`}）＋ 各項得分 ＋ 簡明扣分原因
2. Before（原文）v.s. After（最小語法修正版 ＋ 自然高分版）對照
3. 最優先改善的 3 個重點
4. 🔴 語法必改（逐條列出：原句錯處 → 修正版 ＋ 一句白話原因）
5. 🟢 進階更好的說法（挑 3 句文法沒錯但能更道地高分的句子改寫）${workbenchBlock}

${examPrompt ? `【題目】\n${examPrompt}\n\n` : ''}${bodyBlock}`;
}

export function buildGradingPrompt(packId, essayText, examPrompt = '', hasImage = false, options = {}) {
  const pack = resolvePack(packId);
  const dimSpec = pack.dimensions.map((d) => `${d.key}(${d.label}, 滿分 ${d.max})`).join('、');
  const teacherTags = Array.isArray(options.teacherTags) ? options.teacherTags : [];
  const teacherNote = (options.teacherNote || '').trim();
  const styleMeta = resolveStyleMeta(options.rewriteStyleId || 'exam', options.customStyle || '');
  const lang = options.lang || 'zh-TW';
  const langRule = getAiLanguageInstruction(lang);
  const hardCheckResult = !hasImage && essayText ? runDeterministicChecks(pack.id, essayText, lang) : null;
  const hardCheckBlock = hardCheckResult
    ? `\n【前端程式碼已精算之硬指標（100% 準確，請直接採用，勿自行亂估字數與分段）】\n${hardCheckResult.summaryForPrompt}\n`
    : '';

  const teacherDirectiveLines = [];
  if (teacherTags.length > 0) {
    teacherDirectiveLines.push(`- 老師／使用者勾選的改善重點：${teacherTags.join('、')}`);
  }
  if (teacherNote) {
    teacherDirectiveLines.push(`- 老師／使用者特別要求：「${teacherNote}」`);
  }
  const teacherDirectiveBlock =
    teacherDirectiveLines.length > 0
      ? `\n【老師／使用者指定的改善方式（最高優先遵守）】\n${teacherDirectiveLines.join('\n')}\n`
      : '';

  return `你是專業嚴格的「EssayDot 紅筆作文批改教練」，正在依【${pack.name}】公開評分基準進行「兩層式分層批改」（第一層：基本語法必改；第二層：進階更好的說法）。
公開評分依據：${pack.sourceCitation}
${pack.officialScaleNote ? `分數尺規：${pack.officialScaleNote}` : ''}

【輸出語言要求（最高優先）】
${langRule}

【核心校準規則】
${pack.calibrationRules.map((r, i) => `${i + 1}. ${r}`).join('\n')}

${ACCURACY_BLOCK}
${hardCheckBlock}${teacherDirectiveBlock}
【整篇風格改寫指定風格】
風格名稱：${styleMeta.shortLabel}（${styleMeta.desc}）

【題目說明】
${examPrompt.trim() || '（未提供特定題目，請依文章本身主題判斷切題與邏輯）'}

【學生作答】
${
  hasImage
    ? '（【Verbatim 忠實手寫 OCR 鐵律】① 逐字辨識附圖中學生「黑色手寫原稿」全文放入 originalText，若附有多張頁數請依序合併接續；② 嚴禁在 OCR 階段偷偷幫學生修正拼字錯（如 situition / responsiable / costumers / learn money 必須原樣保留！）與文法錯；③ 學生自己用插入符號 ^ 補寫的字必須讀入，已劃掉的字跳過；④ 若紙上已有紅筆或螢光筆標記，一律忽略只讀學生原稿；⑤ 辨識完再進行兩段式批改。）'
    : essayText
}

【強制輸出格式】
請「只輸出」一個合法的 JSON 物件（可用 \`\`\`json 包覆，不要在前後加多餘閒聊），結構嚴格如下：
{
  "originalText": "忠實保留學生原文（若是圖片則放完整辨識結果）",
  "score": 12.5,
  "maxScore": ${pack.maxScore},
  "scoreReason": "Briefly explain why this score was awarded based on the rubric criteria (write in the user's selected output language above)",
  "dimensions": [
    ${pack.dimensions.map((d) => `{"key":"${d.key}","label":"${d.label}","score":0,"max":${d.max},"note":"一句話評語"}`).join(',\n    ')}
  ],
  "howToImprove": [
    "最優先改善建議 1（具體可執行）",
    "最優先改善建議 2",
    "最優先改善建議 3"
  ],
  "issues": [
    {
      "original": "【第一段・基本語法必改】原文中確實寫錯的精確片段（只框出錯處，不可整大段全框；必須完全出現在 originalText 中）",
      "shortTag": "2-4字紅筆快註（如：少 s、改過去式、缺 V-ing、逗號拼接）",
      "category": "錯誤類別標籤（如：單複數不一致、時態不一致、中式直譯、冠詞遺漏、逗號拼接句）",
      "hint": "不直接爆雷答案的自改提示",
      "fix": "最小紅筆改動（保留學生原意，只把語法改對）",
      "reason": "Plain explanation of the grammar rule (in the user's selected output language above)",
      "example": "一句考場可直接套用的類似正確英文例句（附簡短中文）"
    }
  ],
  "upgrades": [
    {
      "original": "【第二段・進階更好的說法】挑選 3-5 句『文法其實沒錯，但用字太基本或句型太單調』的精確原句／片語（必須完全出現在 originalText 與 minimalFixText 中，且不要跟 issues 片段重疊）",
      "shortTag": "2-5字升級標籤（如：去 very 換精準詞、跳脫模板開場、分詞構句升級）",
      "category": "升級面向（如：字彙升級、句型變化、道地搭配、銜接流暢）",
      "upgraded": "保留原意但更高階自然的改寫句子／片語",
      "reason": "First confirm the original sentence is grammatically valid, then explain why this upgrade sounds more natural or scores higher (in the user's selected output language above)",
      "tip": "一句可背起來套用到其他題目的句型公式或搭配詞"
    }
  ],
  "minimalFixText": "只套用第一段 issues 最小紅筆修正後的完整文章（必須完整包含 upgrades 的 original 片段，方便前端做雙層連動）",
  "upgradedText": "依【${styleMeta.shortLabel}】風格改寫的整篇文章（保留學生核心想法）",
  "styleRewrites": {
    "${styleMeta.id}": {
      "label": "${styleMeta.shortLabel}",
      "text": "同上，依【${styleMeta.shortLabel}】風格改寫的整篇文章",
      "highlights": [
        {
          "phrase": "改寫文章中值得畫黃色螢光筆的精確佳句或升級片段",
          "note": "Explain why this phrase adds value and how to reuse it (in the user's selected output language above)"
        }
      ]
    }
  },
  "highlights": [
    {
      "phrase": "upgradedText 中值得畫黃色螢光筆的精確佳句或升級片段",
      "note": "Explain why this phrase adds value (in the user's selected output language above)"
    }
  ]
}
注意：請嚴格遵守上方【輸出語言要求】；評分項目為 ${dimSpec}${pack.taskScaleRule ? '。以上是 16 分題型的預設值，其他題型的項目和滿分請依【滿分依級別與題型】調整' : ''}。`;
}

export function buildStyleRewritePrompt(exam, styleMeta, teacherTags = [], teacherNote = '', essayIssueTags = [], lang = 'zh-TW') {
  const pack = SKILL_PACKS[exam.packId] || SKILL_PACKS['gsat-en'];
  const directives = [];
  if (essayIssueTags.length > 0) directives.push(`- ① 針對本篇文章看到的問題特別加強練習：${essayIssueTags.join('、')}`);
  if (teacherTags.length > 0) directives.push(`- ② 想要自己再提升的進階方向：${teacherTags.join('、')}`);
  if (teacherNote.trim()) directives.push(`- ③ 補充特別要求：「${teacherNote.trim()}」`);

  return localizePrompt(`你是「EssayDot 紅筆英文寫作教練」。請針對這篇已批改過的【${pack.name}】作文，重新產出「第二段：進階更好的說法（3–5 句精選升級）」與「整篇【${styleMeta.shortLabel}】風格改寫」。

【目標風格】
${styleMeta.shortLabel}：${styleMeta.desc}
${directives.length ? `\n【改善要求（請嚴格分成對症加強＋進階提升遵守）】\n${directives.join('\n')}` : ''}

【學生原文（已修完基本文法版 minimalFixText）】
${exam.result.minimalFixText || exam.result.originalText}

請「只輸出」一個合法的 JSON 物件（可用 \`\`\`json 包覆）：
{
  "upgrades": [
    {
      "original": "從上方文章挑選 3–5 句『文法沒錯但能更好』的精確片段（必須完全出現在上方文章中）",
      "shortTag": "2-5字升級標籤",
      "category": "字彙升級 / 句型變化 / 道地搭配 / 語氣自然",
      "upgraded": "依老師要求與風格升級後的改寫句",
      "reason": "台灣繁體中文說明為何這樣改更好",
      "tip": "一句下次可套用的萬用搭配或句型"
    }
  ],
  "styleId": "${styleMeta.id}",
  "styleLabel": "${styleMeta.shortLabel}",
  "rewrittenText": "依【${styleMeta.shortLabel}】風格改寫的整篇英文短文（保留作者核心觀點）",
  "highlights": [
    {
      "phrase": "rewrittenText 中最值得畫螢光筆學習的 3–4 個精確佳句片段",
      "note": "台灣繁體中文解說這句的修辭或高分亮點"
    }
  ]
}`, lang, [exam.result.minimalFixText, exam.result.originalText, teacherNote.trim(), styleMeta.shortLabel]);
}

export function buildFollowUpPrompt(exam, spokenQuestion, lang = 'zh-TW') {
  return localizePrompt(`我們正在討論編號 #${exam.number}（${exam.studentName || '未命名學生'}）的【${(SKILL_PACKS[exam.packId] || SKILL_PACKS['gsat-en']).name}】批改結果。

【學生原文】
${exam.result.originalText}

【目前評分】${exam.result.score} / ${exam.result.maxScore}
【使用者語音提問】
「${spokenQuestion}」

請用台灣繁體中文、像親切清楚的家教老師一樣直接回答（3–5 句內講重點，若需要舉例請給 1–2 個自然英文例句，不要寫長篇官腔）。`, lang, [exam.result.originalText, spokenQuestion]);
}

export const PRACTICE_BANKS = {
  'demo-diary': [
    {
      focus: '日記過去式一致性',
      prompt: 'The bubble tea shop was crowded, so we _____ in line for twenty minutes.',
      options: ['wait', 'waited', 'waiting', 'waits'],
      answerIndex: 1,
      explain: '前面已用過去式 was crowded，描述同一件剛發生的事要一致使用 waited。'
    },
    {
      focus: '道地搭配（upcoming exam）',
      prompt: '表達「即將到來的考試」，哪個形容詞最自然？We talked about our _____ exam over milk tea.',
      options: ['coming soon', 'upcoming', 'arriving', 'going'],
      answerIndex: 1,
      explain: 'upcoming exam 是英文母語者最常說的「即將到來的考試」。'
    },
    {
      focus: '去中式直譯（站到腳痠）',
      prompt: '排隊站很久腳很痠，母語者最常怎麼說？After standing in line for 20 minutes, my _____.',
      options: ['legs were very tired', 'feet were sore', 'foots were tired', 'leg felt sleep'],
      answerIndex: 1,
      explain: '久站腳痠英文慣用 my feet were sore（比直譯 legs were tired 更道地）。'
    }
  ]
};

export function getDefaultPracticeQuestions(exam) {
  if (Array.isArray(exam.practiceQuestions) && exam.practiceQuestions.length > 0) {
    return exam.practiceQuestions;
  }
  if (PRACTICE_BANKS[exam.id]) return structuredClone(PRACTICE_BANKS[exam.id]);
  // Framework-first: do not fabricate clunky 2-choice quizzes; let the user's own AI generate 4 fresh MCQs!
  return [];
}

function buildChineseComment(exam, tone) {
  const pack = resolvePack(exam.packId);
  const r = exam.result || {};
  const name = exam.studentName || `編號 #${exam.number}`;
  const topIssues = (r.issues || []).slice(0, 3).map((i) => `${i.category}（${i.shortTag || i.original}）`).join('、');
  const tips = (r.howToImprove || []).map((t, idx) => `${idx + 1}. ${t}`).join('\n');

  if (tone === 'strict') {
    return `【${pack.shortName} 衝刺診斷｜${r.score}/${r.maxScore} ${pack.unit}】\n${r.scoreReason}\n\n本次最直接拉低分數的錯誤：${topIssues || '基礎結構尚稱穩定'}。\n\n下一次動筆前優先注意的 3 件事：\n${tips}\n\n目標：把基本語法錯誤清零後，再把右欄進階句型套進 2–3 句，分數就能穩定往上提升。`;
  }
  if (tone === 'parent') {
    return `家長您好：\n\n這份是 ${name} 本次的【${pack.name}】批改回饋（得分：${r.score} / ${r.maxScore} ${pack.unit}）。\n\n孩子這次的表現與重點如下：\n${r.scoreReason}\n\n回家最有效率的練習方式（每天只要 10 分鐘）：\n${tips}\n\n不用急著背很難的單字，先把「對症練習」裡的 4 題做熟、再把右欄的修正版自己大聲唸順兩遍，下次就會看到明顯進步！`;
  }
  if (tone === 'self') {
    return `📝 我的英文寫作筆記（${exam.createdAt}｜${r.score}/${r.maxScore} ${pack.unit}）\n\n這次寫得不錯的地方與總評：\n${r.scoreReason}\n\n這篇最常出錯的地方：${topIssues || '無重大文法錯'}。\n\n下次寫短文前先檢查：\n${tips}\n\n這次想記起來的進階句：\n${(r.upgrades || []).map((u) => `• ${u.upgraded}`).join('\n') || '• 複習本篇佳句'}`;
  }
  // Default: 'student'
  return `${name} 同學你好：\n\n這次【${pack.name}】拿到 ${r.score} / ${r.maxScore} ${pack.unit}！\n${r.scoreReason}\n\n老師特別建議你先集中火力修好這幾個地方（${topIssues || '細節潤飾'}）：\n${tips}\n\n你已經有很好的內容想法了！請先切到「Grammar Practice」把專屬的對症小測驗做完，再把右欄的進階升級句大聲唸順兩遍，下一篇一定會進步超有感！`;
}

const COMMENT_TEXT = {
  en: {
    list: ', ',
    tag: (c, s) => `${c} (${s})`,
    essay: (n) => `Essay #${n}`,
    strict: (c) => `[${c.packShort} score check | ${c.score}]\n${c.reason}\n\nMistakes that cost the most points: ${c.issues || 'none, the basics are steady'}.\n\nThree things to check before your next essay:\n${c.tips}\n\nGoal: clear the basic grammar mistakes first, then work two or three of the upgraded sentences into your next essay.`,
    parent: (c) => `Dear parent,\n\nHere is the ${c.pack} feedback for ${c.name} (score: ${c.score}).\n\nHow this essay went:\n${c.reason}\n\nThe most useful practice at home (10 minutes a day is enough):\n${c.tips}\n\nThere is no need to rush into difficult vocabulary. Start with the four Practice questions, then read the corrected version aloud twice.`,
    self: (c) => `📝 My English writing notes (${c.date} | ${c.score})\n\nOverall:\n${c.reason}\n\nWhere I slipped most: ${c.issues || 'no major grammar mistakes'}.\n\nCheck before the next essay:\n${c.tips}\n\nSentences worth remembering:\n${c.upgrades || '• Review the best sentences in this essay'}`,
    student: (c) => `Hi, here is the feedback for ${c.name}.\n\nYou scored ${c.score} on ${c.pack}.\n${c.reason}\n\nFix these first (${c.issues || 'small polish only'}):\n${c.tips}\n\nYour ideas are already good. Do the short quiz in the Practice tab, then read the upgraded sentences aloud twice. That will help your next essay.`
  },
  ja: {
    list: '、',
    tag: (c, s) => `${c}（${s}）`,
    essay: (n) => `答案 #${n}`,
    strict: (c) => `【${c.packShort} 得点アップ診断｜${c.score}】\n${c.reason}\n\n今回、失点に直結したミス：${c.issues || '基礎は安定しています'}。\n\n次に書く前に確認したい3点：\n${c.tips}\n\n目標：まず基本の文法ミスをなくし、そのうえで表現アップの文を2〜3文取り入れましょう。`,
    parent: (c) => `保護者の方へ\n\n${c.name} の【${c.pack}】添削結果をお知らせします（得点：${c.score}）。\n\n今回の様子と要点：\n${c.reason}\n\nご家庭でおすすめの練習（1日10分で十分です）：\n${c.tips}\n\n難しい単語を急いで覚える必要はありません。まず「弱点練習」の4問に取り組み、修正版の英文を2回音読してみてください。`,
    self: (c) => `📝 英作文ノート（${c.date}｜${c.score}）\n\n総評：\n${c.reason}\n\n今回多かったミス：${c.issues || '大きな文法ミスなし'}。\n\n次に書く前に確認すること：\n${c.tips}\n\n覚えておきたい表現：\n${c.upgrades || '• この答案の良い文を復習する'}`,
    student: (c) => `${c.name} の講評です。\n\n今回の【${c.pack}】は ${c.score} でした。\n${c.reason}\n\nまずは次の点から直しましょう（${c.issues || '細かな仕上げ'}）：\n${c.tips}\n\n内容のアイデアはもう十分に良いです。「弱点練習」の小テストを解いてから、表現アップの文を2回音読してみてください。次の答案につながります。`
  },
  ko: {
    list: ', ',
    tag: (c, s) => `${c}(${s})`,
    essay: (n) => `답안 #${n}`,
    strict: (c) => `[${c.packShort} 점수 올리기 진단 | ${c.score}]\n${c.reason}\n\n이번에 점수를 가장 많이 깎은 실수: ${c.issues || '기본기는 안정적이에요'}\n\n다음 글을 쓰기 전에 확인할 3가지:\n${c.tips}\n\n목표: 기본 문법 실수부터 없앤 다음, 업그레이드 문장을 2~3개 활용해 보세요.`,
    parent: (c) => `학부모님, 안녕하세요.\n\n${c.name}의 [${c.pack}] 첨삭 결과를 전해 드려요(점수: ${c.score}).\n\n이번 글의 결과와 핵심:\n${c.reason}\n\n집에서 하면 좋은 연습(하루 10분이면 충분해요):\n${c.tips}\n\n어려운 단어를 서둘러 외울 필요는 없어요. 먼저 맞춤 연습 4문제를 풀고, 수정한 글을 두 번 소리 내어 읽게 해 주세요.`,
    self: (c) => `📝 나의 영어 글쓰기 노트 (${c.date} | ${c.score})\n\n총평:\n${c.reason}\n\n이번에 자주 틀린 부분: ${c.issues || '큰 문법 실수 없음'}\n\n다음 글을 쓰기 전에 확인할 것:\n${c.tips}\n\n기억해 둘 표현:\n${c.upgrades || '• 이번 글의 좋은 문장 복습하기'}`,
    student: (c) => `안녕하세요! ${c.name}에 대한 총평이에요.\n\n이번 [${c.pack}] 점수는 ${c.score}예요.\n${c.reason}\n\n먼저 이 부분부터 고쳐 보세요(${c.issues || '세부 다듬기'}):\n${c.tips}\n\n내용 아이디어는 이미 좋아요. 맞춤 연습 퀴즈를 푼 다음, 업그레이드 문장을 두 번 소리 내어 읽어 보세요. 다음 글에 도움이 될 거예요.`
  }
};

// `exam` must already be in `lang` for built-in samples; `translate` localizes exam names and units.
export function buildDefaultComment(exam, tone = 'student', lang = 'zh-TW', translate = (s) => s) {
  const text = COMMENT_TEXT[lang];
  if (!text) return buildChineseComment(exam, tone);
  const pack = resolvePack(exam.packId);
  const r = exam.result || {};
  return (text[tone] || text.student)({
    pack: translate(pack.name),
    packShort: translate(pack.shortName),
    name: exam.studentName || text.essay(exam.number),
    date: exam.createdAt,
    score: `${r.score} / ${r.maxScore}`,
    reason: r.scoreReason || '',
    issues: (r.issues || []).slice(0, 3).map((i) => text.tag(i.category, i.shortTag || i.original)).join(text.list),
    tips: (r.howToImprove || []).map((tip, i) => `${i + 1}. ${tip}`).join('\n'),
    upgrades: (r.upgrades || []).map((u) => `• ${u.upgraded}`).join('\n')
  });
}

export function buildGrammarPracticePrompt(exam, lang = 'zh-TW') {
  const pack = resolvePack(exam.packId);
  const issueSummary = (exam.result?.issues || [])
    .map((iss, i) => `${i + 1}. [${iss.category}] 原錯：${iss.original} → 正確：${iss.fix}`)
    .join('\n');
  const dims = Array.isArray(exam.result?.dimensions) ? exam.result.dimensions : [];
  const isArgPack = ['gsat-en', 'ielts-t2', 'gre-en', 'toefl-en', 'eiken-jp'].includes(pack.id);
  const weakStructure = dims.some((d) => {
    const key = String(d?.key || '').toLowerCase();
    const label = String(d?.label || '').toLowerCase();
    const isStructDim = ['content', 'organization', 'tr', 'cc'].includes(key) || /內容|組織|構成|content|organization|coherence|task/.test(label);
    const max = Number(d?.max || d?.maxScore || 0);
    const score = Number(d?.score);
    return isStructDim && max > 0 && Number.isFinite(score) && score / max <= 0.6;
  });
  const structureRule = isArgPack && weakStructure
    ? '\n\n【結構與表達題彈性配額】\n本篇主要失分包含內容或組織面向：4 題中可將 1 題做成針對這篇實際弱點（如切題聚焦、論點展開或段落銜接）的判斷選擇題，讓學生練習分辨更有力、更貼題的寫法（嚴格只有 1 個正確選項），不局限於文法題。'
    : '';
  return localizePrompt(`你是「EssayDot 英文對症練習出題老師」。請針對這位學生在【${pack.name}】剛犯下的錯誤，設計 4 題「全新情境（不要照抄原句）、四選一、超有感的對症文法選擇題」。

【學生本篇犯下的錯誤】
${issueSummary || '（本篇基礎文法穩定，請針對進階字彙搭配與句型變化出題）'}${structureRule}

請「只輸出」一個合法 JSON 物件：
{
  "questions": [
    {
      "focus": "本題對應的弱點標籤（如：時態一致 / 拼字陷阱）",
      "prompt": "英文題幹（用 _____ 表示空格，附簡短繁中引導）",
      "options": ["選項A", "選項B", "選項C", "選項D"],
      "answerIndex": 1,
      "explain": "台灣繁體中文白話解析為什麼選這個答案"
    }
  ]
}`, lang, (exam.result?.issues || []).flatMap((i) => [i.original, i.fix]));
}

export function buildImprovementCommentPrompt(exam, tone = 'student', lang = 'zh-TW') {
  const toneDesc = {
    student: '給學生看的溫暖鼓勵＋具體行動評語（親切有溫度、不說教）',
    strict: '給考場衝刺生的直白提分建議（不客套、直指主要扣分原因與具體練習步驟）',
    parent: '給家長看的清楚易懂回報（肯定優點、誠實說明現況、給具體居家 10 分鐘協助法）',
    self: '第一人稱的個人學習筆記（像寫給自己的英文寫作重點與下次提醒）'
  };
  return localizePrompt(`請根據以下英文作文批改結果，撰寫一段【${toneDesc[tone] || toneDesc.student}】（台灣繁體中文，約 150–250 字，分段清爽好讀，不要用官腔）：

- 考試模式：${resolvePack(exam.packId).name}
- 得分：${exam.result.score} / ${exam.result.maxScore}
- 評分總評：${exam.result.scoreReason}
- 本次錯誤：${(exam.result.issues || []).map((i) => `${i.category}(${i.original}→${i.fix})`).join('；')}
- 優先改善：${(exam.result.howToImprove || []).join('；')}

請直接輸出評語純文字即可（不要 JSON）。`, lang, [exam.result.scoreReason, ...(exam.result.howToImprove || [])]);
}

export {
  DEMO_EXAMS,
  BENCHMARK_SETS,
  PROMPT_BANK,
  LEGACY_DEMO_IDS,
  getBenchmarkSetByGroupId,
  getBenchmarkSetForExam,
  getBenchmarkSetsForPack,
  getAllBenchmarkExams
} from './sample-benchmarks.js?v=9.15';
