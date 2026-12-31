// EssayDot v9.9 — Open Two-Tier Red-Pen English Writing Workbench (100% Static, Zero-Key)
// Tier 1 (Basic Grammar Fixes) + Tier 2 (Advanced Better Expressions) + Standalone Skill Hub

import {
  SKILL_PACKS,
  REWRITE_STYLES,
  TEACHER_FOCUS_PRESETS,
  MAX_SHORT_ESSAY_WORDS,
  DEMO_EXAMS,
  BENCHMARK_SETS,
  PROMPT_BANK,
  LEGACY_DEMO_IDS,
  getBenchmarkSetByGroupId,
  getBenchmarkSetForExam,
  getBenchmarkSetsForPack,
  RUBRIC_FRAMEWORK_VERSION,
  resolvePack,
  getOfficialMeta,
  buildStandaloneFrameworkPrompt,
  runDeterministicChecks,
  resolveStyleMeta,
  buildQuickHumanPrompt,
  buildGradingPrompt,
  buildStyleRewritePrompt,
  buildFollowUpPrompt,
  getDefaultPracticeQuestions,
  buildDefaultComment,
  buildGrammarPracticePrompt,
  buildImprovementCommentPrompt
} from './skill-packs.js?v=9.15';

import {
  DEFAULT_MODEL_LIBRARY,
  DEMO_MODEL_PACKS,
  getProficiencyTier,
  getLevelUpgradePatterns,
  buildModelAnalysisPrompt,
  buildSameTopicModelPrompt,
  buildPatternCheckPrompt,
  assemblePatternSentence
} from './model-patterns.js?v=9.15';

import { I18N, LOCALE_CARD_ORDER, getAiLanguageInstruction, localizePrompt } from './i18n.js?v=9.15';
import { textHash, RETIRED_COMMENTS, RETIRED_UPGRADES } from './retired-samples.js?v=9.15';
import { tr, trDeep, trHtml, translateTree, setTranslateLang, toSource, watchTranslations } from './translate.js?v=9.15';

const STORAGE_KEY = 'muse_v05_real_exams';
const SETTINGS_KEY = 'muse_v01_settings';
const TEMPLATE_KEY = 'muse_v04_template';
const MODEL_LIB_KEY = 'muse_v09_model_library';
const SAVED_PATTERNS_KEY = 'muse_v09_saved_patterns';

const TEMPLATE_PRESETS = {
  school: {
    name: '學校／補習班英文作文評量回饋單',
    body: `========================================
【英文作文批改回饋單】 {{packName}}
========================================
編號：#{{examNum}}　　學生姓名：{{studentName}}　　日期：{{date}}
得分：{{score}} / {{maxScore}}
題目：{{examPrompt}}

一、評分明細與總評
{{scoreReason}}
{{dimensions}}

二、本次最優先改善重點
{{howToImprove}}

三、基本語法必改清單（寫錯會扣分）
{{issuesList}}

四、進階表達升級建議（文法沒錯，但有更好說法）
{{upgradesList}}

五、修正／升級後文章參考
{{modifiedText}}

----------------------------------------
教師簽章：________________　　家長簽名：________________
`
  },
  obsidian: {
    name: '個人學習筆記（Obsidian / Notion Markdown）',
    body: `# 英文寫作筆記 #{{examNum}}（{{date}}）

- **模式**：{{packName}}
- **分數**：{{score}} / {{maxScore}}
- **題目**：{{examPrompt}}

## 總評與改善重點
{{scoreReason}}

{{howToImprove}}

## 🔴 第一段：基本語法必改
{{issuesList}}

## 🟢 第二段：進階更好的說法
{{upgradesList}}

## 原文 vs 改寫對照
### 原文
{{originalText}}

### 改寫參考
{{modifiedText}}
`
  },
  parent: {
    name: '家長 LINE 回報精簡版',
    body: `【EssayDot 作文批改回報】
學生：{{studentName}}（#{{examNum}}）｜{{packName}}
本次成績：{{score}} / {{maxScore}}

📌 老師總評：
{{scoreReason}}

🎯 回家最優先練習：
{{howToImprove}}

🔴 這次主要文法修正：
{{issuesList}}

🟢 進階加分好句：
{{upgradesList}}`
  }
};

const state = {
  view: 'lobby',             // 'lobby' (Act 1 Library Cards) | 'desk' (Act 2 Kyoto Manuscript)
  lang: 'zh-TW',             // 'zh-TW' | 'en' | 'ja' | 'ko'
  lobbySelectedPack: 'gsat-en',
  syncDirHandle: null,       // Optional File System Access API folder handle for cloud sync
  exams: [],
  activeExamId: null,
  activePackId: 'gsat-en',
  activeDeskTab: 'analysis', // 'analysis' | 'models' | 'practice' | 'comment' | 'history'
  commentTone: 'student',    // 'student' | 'strict' | 'parent' | 'self'
  practiceAnswers: {},       // { [examId]: { [qIdx]: selectedOptIdx } }
  practiceChecked: {},       // { [examId]: boolean }
  modelLibrary: [],          // User-imported + built-in model essays
  savedPatterns: [],         // User's personal sentence pattern notebook
  patternDrafts: {},         // { [examId]: { [patternId]: { [slotKey]: string } } }
  modelPhotoDataUrl: null,   // Pending uploaded model photo for OCR
  roleMode: 'personal',      // Default clean Personal Mode; Teacher Beta hidden under ⋯ menu!
  showBasic: true,         // Tier 1: Basic Grammar Red-Pen (🔴)
  showAdvanced: true,      // Tier 2: Advanced Better Expressions (🟢)
  upgradeMode: 'sentences', // 'sentences' (a. 3-5 sentences) | 'full' (b. full essay style rewrite)
  rewriteStyleId: 'exam',   // 'exam' | 'native' | 'economist' | 'shakespeare' | 'custom'
  customStyle: '',
  essayIssueTags: new Set(), // ① Issues seen in THIS essay
  teacherTags: new Set(),    // ② Proactive self-boost goals
  teacherNote: '',
  voice: {
    engine: 'browser',       // 'browser' | 'gemini-tts' | 'openai-tts'
    accent: 'en-US',         // 'en-US' | 'en-GB' | 'en-AU'
    voiceName: '',
    rate: 0.94
  },
  pendingStylePrompt: '',
  selfQuizMode: false,
  historyTab: 'all',       // 'all' | 'person'
  selectedPerson: '',
  selectedKeyId: null,
  activeInlineAskId: null,   // Inline follow-up box right below each grammar/upgrade item
  inlineAskReplies: {},      // { [examId|keyId]: { q: string, a: string } }
  expandedGrammarIds: new Set(),
  revealedQuizIds: new Set(),
  selectedPhotoFiles: [],
  relayedPhotos: [],         // [{ name, dataUrl }] received from QR Code Mobile Scanner
  qrRelay: {
    token: null,
    url: '',
    pollTimer: null
  },
  extBridge: {
    connected: false,
    version: '',
    preferredTarget: 'gemini',
    pending: new Map()
  },
  trial: {
    checked: false,
    enabled: false,
    limitPerDay: 1,
    globalDailyLimit: 10,
    poolRemaining: 0,
    remaining: 0,
    activeMode: false
  },
  pencilEnabled: false,
  penTool: 'red',
  penOnly: false,
  aiModalTab: 'basic',     // 'basic' (100% zero-key static workbench)
  settings: {
    mode: 'basic',
    basicWebAi: 'gemini',  // 'gemini' | 'chatgpt' | 'claude'
    provider: 'bridge'
  },
  customTemplate: {
    name: TEMPLATE_PRESETS.school.name,
    body: TEMPLATE_PRESETS.school.body
  }
};

// --- DOM Helpers ---
const $ = (id) => document.getElementById(id);

function showToast(msg) {
  const el = $('toast');
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => el.classList.remove('show'), 2800);
}

function countWords(text) {
  const trimmed = (text || '').trim();
  if (!trimmed) return 0;
  return trimmed.split(/\s+/).length;
}

// --- Data shapes: AI replies and record files can hold fields of the wrong kind. Put them right before they are shown or saved. ---
const isPlainObject = (v) => Boolean(v) && typeof v === 'object' && !Array.isArray(v);
const onlyObjects = (list) => (Array.isArray(list) ? list.filter(isPlainObject) : []);
const onlyStrings = (obj) => Object.fromEntries(Object.entries(isPlainObject(obj) ? obj : {}).filter(([, v]) => typeof v === 'string'));
const isText = (v) => typeof v === 'string' || typeof v === 'number';

function tidyQuestions(list) {
  return onlyObjects(list).map((q) => {
    // Some AIs write the options as {"A": "...", "B": "..."} or [{"label": "A", "text": "..."}], and the answer as a letter or in full.
    const keys = isPlainObject(q.options) ? Object.keys(q.options) : [];
    const list = keys.length > 0 ? Object.values(q.options) : Array.isArray(q.options) ? q.options : [];
    const options = list.map((o) => {
      const text = isPlainObject(o) ? o.text ?? o.option ?? o.value : o;
      return isText(text) ? String(text) : '';
    });
    let answerIndex = q.answerIndex ?? q.answer;
    if (typeof answerIndex === 'string') {
      const answer = answerIndex.trim();
      const plain = (t) => t.trim().toLowerCase().replace(/[.!?。！？]+$/, '');
      const letter = answer.match(/^(?:option\s+|answer:?\s+)?\(?([A-H])(?:$|[.):、])/i)?.[1].toUpperCase();
      const isNumber = /^\d+$/.test(answer) && q.answerIndex !== undefined && Number(answer) < options.length;
      const found = [
        isNumber ? Number(answer) : -1,
        keys.findIndex((k) => k.trim() === answer),
        options.findIndex((o) => o.trim() === answer),
        letter ? keys.findIndex((k) => k.trim().toUpperCase() === letter) : -1,
        letter ? letter.charCodeAt(0) - 65 : -1,
        options.findIndex((o) => plain(o) === plain(answer)),
        /^\d+$/.test(answer) && Number(answer) < options.length ? Number(answer) : -1
      ].find((n) => n >= 0);
      answerIndex = answer ? found : undefined;
    }
    return { ...q, prompt: q.prompt ?? q.question, options, answerIndex };
  });
}

function tidyModelPack(pack) {
  return {
    ...pack,
    structureMap: onlyObjects(pack.structureMap),
    highlights: onlyObjects(pack.highlights).filter((h) => typeof h.phrase === 'string'),
    gapChecks: (Array.isArray(pack.gapChecks) ? pack.gapChecks : []).filter(isText),
    patterns: onlyObjects(pack.patterns).map((p) => ({ ...p, templateParts: onlyObjects(p.templateParts), sampleAnswers: onlyStrings(p.sampleAnswers) }))
  };
}

function tidyExam(exam) {
  const { result } = exam;
  if (result.issues) result.issues = onlyObjects(result.issues);
  if (result.upgrades) result.upgrades = onlyObjects(result.upgrades);
  if (result.dimensions) result.dimensions = onlyObjects(result.dimensions);
  if (result.highlights) result.highlights = onlyObjects(result.highlights);
  if (result.styleRewrites) {
    const rewrites = Object.entries(isPlainObject(result.styleRewrites) ? result.styleRewrites : {}).filter(([, r]) => typeof r?.text === 'string');
    result.styleRewrites = Object.fromEntries(rewrites.map(([k, r]) => [k, { ...r, highlights: onlyObjects(r.highlights) }]));
  }
  if (exam.strokes) {
    const isPoint = (p) => Array.isArray(p) && Number.isFinite(p[0]) && Number.isFinite(p[1]);
    exam.strokes = onlyObjects(exam.strokes).map((st) => ({ ...st, points: (Array.isArray(st.points) ? st.points : []).filter(isPoint) }));
  }
  if (exam.practiceQuestions) exam.practiceQuestions = tidyQuestions(exam.practiceQuestions);
  if (exam.practiceQuestions?.length === 0) delete exam.practiceQuestions;
  if (exam.modelPack) {
    if (isPlainObject(exam.modelPack)) exam.modelPack = tidyModelPack(exam.modelPack);
    else delete exam.modelPack;
  }
  if (exam.chatHistory) exam.chatHistory = onlyObjects(exam.chatHistory);
  if (exam.commentsByTone) exam.commentsByTone = onlyStrings(exam.commentsByTone);
  if (exam.patternReviews && !isPlainObject(exam.patternReviews)) delete exam.patternReviews;
  return exam;
}

// --- Persistence ---
const unsavedKeys = new Set();

function tryStore(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    unsavedKeys.delete(key);
    return true;
  } catch {
    unsavedKeys.add(key);
    return false;
  }
}

// Saves one part of the data. While any part could not be saved, a bar at the bottom says so.
function storeJson(key, value) {
  const saved = tryStore(key, value);
  // Space may have been freed: try again with whatever could not be saved before.
  if (saved) {
    const parts = { [STORAGE_KEY]: state.exams, [MODEL_LIB_KEY]: state.modelLibrary, [SAVED_PATTERNS_KEY]: state.savedPatterns };
    [...unsavedKeys].forEach((k) => tryStore(k, parts[k]));
  }
  showStorageBar(unsavedKeys.size > 0);
  return saved;
}

function showStorageBar(show) {
  let bar = $('storageFullBar');
  if (!show) {
    bar?.remove();
    document.body.style.paddingBottom = '';
    $('toast').style.bottom = '';
    return;
  }
  if (bar) return;
  bar = document.createElement('div');
  bar.id = 'storageFullBar';
  bar.setAttribute('role', 'alert');
  bar.style.cssText = 'position:fixed;bottom:0;left:0;right:0;z-index:1500;display:flex;align-items:center;gap:12px;padding:10px 16px;background:#b91c1c;color:#fff;font-size:0.88rem;font-weight:700;line-height:1.5;';
  const msg = document.createElement('span');
  msg.style.flex = '1';
  msg.textContent = '⚠️ 這台裝置的儲存空間已滿，剛才的內容沒有存起來。請先到「歷史紀錄」另存紀錄檔，再刪除舊紀錄。';
  const close = document.createElement('button');
  close.type = 'button';
  close.textContent = '✕';
  close.setAttribute('aria-label', tr('關閉'));
  close.style.cssText = 'flex:none;min-width:36px;min-height:36px;border:1px solid rgba(255,255,255,0.6);border-radius:8px;background:transparent;color:#fff;font-size:1rem;cursor:pointer;';
  close.addEventListener('click', () => showStorageBar(false));
  bar.append(msg, close);
  document.body.appendChild(bar);
  // Keep the end of the page and the short messages clear of the bar, also when its height changes with the language.
  new ResizeObserver(() => {
    if (!bar.isConnected) return;
    document.body.style.paddingBottom = `${bar.offsetHeight}px`;
    $('toast').style.bottom = `${bar.offsetHeight + 20}px`;
  }).observe(bar);
}

// Bring a saved sample up to date. The user can change the essay text, the name, the feedback and the suggestions;
// everything else in a sample is ours and is always replaced.
function upgradeStoredSample(prev) {
  const fresh = Object.values(getBenchmarkSetForExam(prev)?.tiers || {}).find((e) => e.id === prev.id);
  if (!fresh) return prev;
  const { commentsByTone, sampleComments, sampleLevels, ...rest } = structuredClone(prev);
  // v9.6.1 and earlier stored the IELTS and TOEFL samples in English.
  const next = /^(ielts|toefl)/.test(prev.packId || '') ? toSource(rest) : rest;
  const isOurs = (upgrades) => !Array.isArray(upgrades) || RETIRED_UPGRADES.has(textHash(JSON.stringify(upgrades)));
  const { originalText, upgrades, styleRewrites } = next.result;
  next.result = { ...next.result, ...structuredClone(fresh.result), originalText };
  if (!isOurs(prev.result.upgrades) && !isOurs(upgrades)) next.result.upgrades = upgrades;
  if (styleRewrites) next.result.styleRewrites = { ...next.result.styleRewrites, ...styleRewrites };

  const ownComments = (comments) => {
    const own = Object.entries(comments || {}).filter(([, text]) => {
      if (typeof text !== 'string') return false;
      const named = prev.studentName ? text.replaceAll(prev.studentName, '{name}') : text;
      return !RETIRED_COMMENTS.has(textHash(text)) && !RETIRED_COMMENTS.has(textHash(named));
    });
    return Object.fromEntries(own);
  };
  if (commentsByTone) next.commentsByTone = ownComments(commentsByTone);
  if (sampleComments) next.sampleComments = Object.fromEntries(Object.entries(sampleComments).map(([id, c]) => [id, ownComments(c)]));
  const goodLevels = Object.entries(sampleLevels || {}).filter(([, level]) => typeof level?.result?.originalText === 'string');
  if (goodLevels.length > 0) next.sampleLevels = Object.fromEntries(goodLevels.map(([id, level]) => [id, tidyExam(upgradeStoredSample(level))]));
  return next;
}

// One damaged sample must not stop the user's own essays from loading.
function tryUpgradeStoredSample(prev) {
  try {
    return tidyExam(upgradeStoredSample(prev));
  } catch {
    return structuredClone(getBenchmarkSetForExam(prev).tiers.mid);
  }
}

function loadState() {
  try {
    // One-time privacy cleanup: wipe any legacy API keys stored by pre-v8 builds
    sessionStorage.removeItem('essaydot_session_keys');
    const savedSettings = JSON.parse(localStorage.getItem(SETTINGS_KEY) || 'null');
    if (savedSettings) {
      let strippedLegacyKey = false;
      ['geminiKey', 'openaiKey', 'claudeKey', 'customApiKey', 'apiKey'].forEach((k) => {
        if (k in savedSettings) {
          delete savedSettings[k];
          strippedLegacyKey = true;
        }
      });
      Object.assign(state.settings, savedSettings);
      if (strippedLegacyKey) {
        localStorage.setItem(SETTINGS_KEY, JSON.stringify(savedSettings));
      }
    }
    state.settings.mode = 'basic';
    state.settings.provider = 'bridge';
  } catch {}
  try {
    const savedTpl = JSON.parse(localStorage.getItem(TEMPLATE_KEY) || 'null');
    if (savedTpl && savedTpl.body) Object.assign(state.customTemplate, savedTpl);
  } catch {}
  try {
    const savedExams = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');
    if (Array.isArray(savedExams) && savedExams.length > 0) {
      // Auto-clean broken entries AND migrate legacy copyrighted demo IDs (real-1/2/3) while preserving all user-created essays
      const cleaned = savedExams.filter(
        (x) =>
          x &&
          x.result &&
          typeof x.result.originalText === 'string' &&
          x.result.originalText.trim().length > 0 &&
          !LEGACY_DEMO_IDS.has(x.id)
      );
      const userOwned = cleaned.filter((x) => !getBenchmarkSetForExam(x)).map(tidyExam);
      const existingDemos = cleaned.filter((x) => Boolean(getBenchmarkSetForExam(x)));
      const mergedDemos = structuredClone(DEMO_EXAMS).map((freshDemo) => {
        const prev = existingDemos.find((e) => e.benchmarkGroupId === freshDemo.benchmarkGroupId);
        return prev ? tryUpgradeStoredSample(prev) : freshDemo;
      });
      // Samples for the other exams are added when the user opens them; keep those too.
      const openedDemos = existingDemos
        .filter((e, i) => !DEMO_EXAMS.some((d) => d.benchmarkGroupId === getBenchmarkSetForExam(e).groupId)
          && existingDemos.findIndex((x) => getBenchmarkSetForExam(x) === getBenchmarkSetForExam(e)) === i)
        .map(tryUpgradeStoredSample);
      state.exams = [...userOwned, ...mergedDemos, ...openedDemos];
      if (state.exams.length === 0) state.exams = structuredClone(DEMO_EXAMS);
    } else {
      state.exams = structuredClone(DEMO_EXAMS);
    }
  } catch {
    state.exams = structuredClone(DEMO_EXAMS);
  }
  state.activeExamId = state.exams[0]?.id || null;
  state.activePackId = getActiveExam()?.packId || 'gsat-en';
}

function saveState() {
  // Always save minimal non-sensitive preferences & templates independently
  try {
    const cleanSettings = {
      mode: 'basic',
      basicWebAi: state.settings.basicWebAi || 'gemini',
      provider: 'bridge'
    };
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(cleanSettings));
    sessionStorage.removeItem('essaydot_session_keys');
    localStorage.setItem(TEMPLATE_KEY, JSON.stringify(state.customTemplate));
  } catch {}

  const { saved, photosRemoved } = storeExams();
  if (saved && photosRemoved > 0) showToast('本機空間較滿，已自動移除最舊一篇的考卷原圖以保留批改文字');
  return saved;
}

// When storage is full, gives up photos one by one, oldest first, to keep the text. If even that is not enough, the photos stay.
function storeExams(canDropPhoto = () => true) {
  if (storeJson(STORAGE_KEY, state.exams)) return { saved: true, photosRemoved: 0 };
  const removed = [];
  for (const exam of [...state.exams].reverse()) {
    if (!exam?.imageDataUrl?.startsWith?.('data:') || !canDropPhoto(exam)) continue;
    removed.push([exam, exam.imageDataUrl]);
    exam.imageDataUrl = null;
    if (storeJson(STORAGE_KEY, state.exams)) return { saved: true, photosRemoved: removed.length };
  }
  removed.forEach(([exam, photo]) => { exam.imageDataUrl = photo; });
  return { saved: false, photosRemoved: 0 };
}

// Built-in samples are stored in Chinese and shown in the chosen language; the user's own essays pass through untouched.
function localizeExam(exam) {
  return exam && getBenchmarkSetForExam(exam) ? trDeep(exam, state.lang) : exam;
}

// Short labels on the user's own essay are shown exactly as saved, never partly translated.
function markOwnText(el, exam, text) {
  if (text && !getBenchmarkSetForExam(exam)) el.setAttribute('data-no-translate', '');
  else el.removeAttribute('data-no-translate');
}

function trFmt(tpl, ...args) {
  return tr(tpl).replace(/\{(\d+)\}/g, (_, i) => String(args[i] ?? ''));
}

// Default feedback follows the current language. Only text the user edited (or their AI wrote) is kept as saved.
function getComment(exam) {
  const tone = state.commentTone;
  const saved = exam.commentsByTone?.[tone];
  const buildFor = (lang) => buildDefaultComment(getBenchmarkSetForExam(exam) ? trDeep(exam, lang) : exam, tone, lang, (s) => tr(s, lang));
  const isDefault = !saved || Object.keys(I18N).some((lang) => buildFor(lang) === saved);
  return isDefault ? buildFor(state.lang) : saved;
}

function exportFont() {
  const own = { ja: '"Hiragino Sans", "Yu Gothic", "Noto Sans JP"', ko: '"Apple SD Gothic Neo", "Malgun Gothic", "Noto Sans KR"' };
  return own[state.lang] || '"Noto Sans TC"';
}

function getActiveExam() {
  return state.exams.find((x) => x.id === state.activeExamId) || state.exams[0];
}

function isAutoAiReady() {
  return state.settings.provider !== 'bridge' || state.extBridge.connected;
}

function updateAiBadge() {
  const badge = $('activeAiBadge');
  const lobbyBadge = $('lobbyAiBadge');
  const label = getT().topSkillBadge || 'Full Skill / GitHub';
  if (badge) badge.textContent = label;
  if (lobbyBadge) lobbyBadge.textContent = label;
}

// --- Safe Single-Modal Helper (Prevents iPadOS Safari nested <dialog> touch-freeze bug!) ---
function safeShowModal(dialogEl) {
  if (!dialogEl) return;
  document.querySelectorAll('dialog[open]').forEach((d) => {
    if (d !== dialogEl) {
      try { d.close(); } catch {}
    }
  });
  if (!dialogEl.open) dialogEl.showModal();
}

function updateIntakePhotoPreview() {
  const preview = $('selectedFilesPreview');
  const strip = $('intakeThumbStrip');
  const multiRow = $('multiPageModeRow');
  const photoWarn = $('webAiPhotoWarning');
  const total = state.selectedPhotoFiles.length;
  if (preview) {
    preview.textContent = total ? `✅ 已備妥 ${total} 張考卷照片` : '';
  }
  if (photoWarn) {
    photoWarn.style.display = total > 0 ? 'block' : 'none';
  }
  if (multiRow) {
    multiRow.style.display = total >= 2 ? 'flex' : 'none';
  }
  if (strip) {
    strip.replaceChildren();
    strip.style.display = 'none';
  }
}

// --- Act 1 (Archival Library Cards Lobby) <-> Act 2 (Kyoto Manuscript Desk) + 4-Lang i18n ---
function getT() {
  return I18N[state.lang] || I18N['zh-TW'];
}

// Lobby card for an exam without its own written card: shows one correction from its sample.
function buildSampleCard(packId) {
  const pack = resolvePack(packId);
  const set = getBenchmarkSetsForPack(pack.id)[0];
  const { result } = trDeep(set.tiers.mid, state.lang);
  const issue = result.issues.at(-1);
  const upgrade = result.upgrades.find((u) => /[.!?]$/.test(u.upgraded)) || result.upgrades[0];
  return {
    spine: getT().packShort?.[pack.id] || tr(pack.shortName),
    meta: result.dimensions.map((d) => d.label).join(' · '),
    sampleLine1: '',
    sampleErrTag: issue.shortTag,
    sampleErrOld: issue.original,
    sampleErrNew: issue.fix,
    sampleUpg: upgrade.upgraded,
    checks: `👀 ${tr(set.shortLabel)}`
  };
}

function renderLobbyAccordion() {
  const host = $('libraryAccordion');
  if (!host) return;
  const t = getT();
  const order = LOCALE_CARD_ORDER[state.lang] || LOCALE_CARD_ORDER['zh-TW'];
  // An exam picked from the full list takes the last card.
  const shown = order.includes(state.lobbySelectedPack) ? order : [...order.slice(0, 3), state.lobbySelectedPack];

  const spineColors = ['#C8372D', '#2A7B6F', '#1B365D', '#8C6D46'];
  const spineTints = ['#F9F4EC', '#EEF4F1', '#F4ECE9', '#F2EFE6'];
  host.replaceChildren();

  shown.forEach((packId, idx) => {
    const pack = resolvePack(packId);
    const c = { ...(t.cards?.[packId] || buildSampleCard(packId)) };
    c.spine = `0${idx + 1} · ${c.spine.replace(/^\d+ · /, '')}`;
    const isExpanded = state.lobbySelectedPack === packId;

    const card = document.createElement('div');
    card.className = 'lib-card' + (isExpanded ? ' expanded' : '');
    if (!isExpanded) card.style.background = spineTints[idx % spineTints.length];

    // Collapsed Vertical Spine
    const spine = document.createElement('div');
    spine.className = 'lib-spine';
    const dot = document.createElement('span');
    dot.className = 'lib-spine-dot';
    dot.style.background = spineColors[idx % spineColors.length];
    const stitle = document.createElement('span');
    stitle.className = 'lib-spine-title';
    stitle.textContent = c.spine;
    const snum = document.createElement('span');
    snum.className = 'lib-spine-num';
    snum.textContent = `0${idx + 1}`;
    spine.append(dot, stitle, snum);

    // Expanded Index Card Body
    const body = document.createElement('div');
    body.className = 'lib-body';

    const head = document.createElement('div');
    head.className = 'lib-card-head';
    const hl = document.createElement('span');
    hl.textContent = c.spine || `NO. 0${idx + 1} · ${pack.name}`;
    const hr = document.createElement('span');
    hr.style.color = 'var(--red-pen)';
    hr.textContent = c.meta;
    head.append(hl, hr);

    const lined = document.createElement('div');
    lined.className = 'lib-card-lined';
    const p1 = document.createElement('div');
    const sup = document.createElement('span');
    sup.className = 'lib-sample-sup';
    sup.textContent = c.sampleErrTag;
    const err = document.createElement('span');
    err.className = 'lib-sample-err';
    err.textContent = c.sampleErrOld;
    const fix = document.createElement('strong');
    fix.style.color = 'var(--ink-primary)';
    fix.textContent = ` → ${c.sampleErrNew}`;
    p1.append(document.createTextNode(c.sampleLine1), sup, err, fix);

    const p3 = document.createElement('div');
    const upg = document.createElement('span');
    upg.className = 'lib-sample-upg';
    upg.textContent = c.sampleUpg;
    p3.appendChild(upg);
    lined.append(p1, p3);

    const foot = document.createElement('div');
    foot.className = 'lib-card-foot';
    const checks = document.createElement('span');
    checks.style.cssText = 'font-family:var(--font-mono);font-size:0.74rem;color:var(--ink-secondary);';
    checks.textContent = c.checks;

    const rubBtn = document.createElement('button');
    rubBtn.type = 'button';
    rubBtn.className = 'btn btn-sm btn-ghost';
    rubBtn.style.cssText = 'color:var(--accent-teal);font-weight:700;padding:0 6px;';
    rubBtn.textContent = `${t.lobbyViewRubric} ↗`;
    rubBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      openRubricFrameworkModal(packId);
    });
    foot.append(checks, rubBtn);

    body.append(head, lined, foot);
    card.append(spine, body);

    card.addEventListener('click', () => {
      if (state.lobbySelectedPack !== packId) {
        state.lobbySelectedPack = packId;
        renderLobbyAccordion();
      }
    });
    host.appendChild(card);
  });

  // Sync the 4 primary action cards right below the accordion!
  const activePack = resolvePack(state.lobbySelectedPack);
  const packLabel = (t.packShort && t.packShort[activePack.id]) || activePack.shortName;
  if ($('lobbySampleTitle')) $('lobbySampleTitle').textContent = t.lobbyViewSample || '👀 先看範例';
  if ($('lobbySampleSub')) $('lobbySampleSub').textContent = t.lobbySampleSubFmt ? t.lobbySampleSubFmt(packLabel) : packLabel;
  if ($('lobbyGradeTitle')) $('lobbyGradeTitle').textContent = t.lobbyCtaCard || '📋 免安裝，複製貼上直接玩';
  if ($('lobbyGradeSub')) $('lobbyGradeSub').textContent = t.lobbyGradeSubFmt ? t.lobbyGradeSubFmt(packLabel) : packLabel;
  if ($('lobbyInstallTitle') && t.lobbyInstallTitle) $('lobbyInstallTitle').textContent = t.lobbyInstallTitle;
  if ($('lobbyInstallSub') && t.lobbyInstallSub) $('lobbyInstallSub').textContent = t.lobbyInstallSub;
  if ($('lobbyGithubTitle') && t.lobbyGithubTitle) $('lobbyGithubTitle').textContent = t.lobbyGithubTitle;
  if ($('lobbyGithubSub') && t.lobbyGithubSub) $('lobbyGithubSub').textContent = t.lobbyGithubSub;
  if ($('lobbyStarFootLink') && t.lobbyStarFoot) $('lobbyStarFootLink').textContent = t.lobbyStarFoot;
  renderGsatStarterMap($('lobbyGsatMap'), activePack.id);
}

function renderGsatStarterMap(el, packId) {
  if (!el) return;
  const pid = resolvePack(packId).id;
  const m = getT().gsatMap;
  if (pid !== 'gsat-en' || !m || !Array.isArray(m.cards)) {
    el.hidden = true;
    el.open = false;
    return;
  }
  const wasOpen = el.open;
  el.hidden = false;
  el.replaceChildren();

  const summary = document.createElement('summary');
  summary.className = 'gsat-map-summary';
  const sumText = document.createElement('span');
  sumText.className = 'gsat-map-summary-text';
  sumText.textContent = m.summary;
  const badge = document.createElement('span');
  badge.className = 'gsat-map-badge';
  badge.textContent = m.badge;
  summary.append(sumText, badge);

  const body = document.createElement('div');
  body.className = 'gsat-map-body';

  const sub = document.createElement('p');
  sub.className = 'gsat-map-sub';
  sub.textContent = m.sub;

  const grid = document.createElement('div');
  grid.className = 'gsat-map-grid';
  m.cards.forEach((cardData) => {
    const card = document.createElement('article');
    card.className = 'gsat-map-card';
    const head = document.createElement('div');
    head.className = 'gsat-map-card-head';
    const num = document.createElement('span');
    num.className = 'gsat-map-num';
    num.textContent = cardData.num;
    const title = document.createElement('span');
    title.className = 'gsat-map-title';
    title.textContent = cardData.title;
    head.append(num, title);

    const dl = document.createElement('dl');
    dl.className = 'gsat-map-rows';
    [
      [m.p1Label, cardData.p1],
      [m.p2Label, cardData.p2],
      [m.openLabel, cardData.open]
    ].forEach(([label, text]) => {
      const row = document.createElement('div');
      row.className = 'gsat-map-row';
      const dt = document.createElement('dt');
      dt.textContent = label;
      const dd = document.createElement('dd');
      dd.textContent = text;
      row.append(dt, dd);
      dl.appendChild(row);
    });

    card.append(head, dl);
    grid.appendChild(card);
  });

  const foot = document.createElement('div');
  foot.className = 'gsat-map-foot';
  const note = document.createElement('span');
  note.className = 'gsat-map-cta-note';
  note.textContent = m.ctaNote;
  const ctaBtn = document.createElement('button');
  ctaBtn.type = 'button';
  ctaBtn.className = 'btn btn-sm btn-accent gsat-map-cta-btn';
  ctaBtn.textContent = m.ctaBtn;
  ctaBtn.addEventListener('click', () => {
    if (typeof window.openIntakeDialogForPack === 'function') {
      window.openIntakeDialogForPack('gsat-en');
    }
  });
  foot.append(note, ctaBtn);

  body.append(sub, grid, foot);
  el.append(summary, body);
  el.open = wasOpen;
}

function applyViewUI() {
  const isLobby = state.view === 'lobby';
  $('lobbyScreen').style.display = isLobby ? 'flex' : 'none';
  $('deskShell').style.display = isLobby ? 'none' : 'block';
  if (isLobby) {
    renderLobbyAccordion();
  } else {
    syncStickyOffset();
    if (state.activeDeskTab === 'analysis') resizeAndRedrawCanvas();
  }
}

function enterDesk(packId = null, skipPush = false, preferSample = false) {
  if (packId) {
    state.activePackId = packId;
    const targetPid = resolvePack(packId).id;
    const validExams = state.exams.filter((e) => e?.result?.originalText && e.result.originalText.trim().length > 0);
    if (preferSample) {
      const benchSets = getBenchmarkSetsForPack(targetPid);
      if (benchSets.length > 0) {
        selectBenchmarkExam(benchSets[0].groupId, 'mid', true);
      } else {
        // No sample for this exam yet: show the user's own essay, or a sample that makes sense outside Taiwan.
        const ownMatch = validExams.find((e) => resolvePack(e.packId).id === targetPid);
        if (ownMatch) state.activeExamId = ownMatch.id;
        else {
          const groupId = state.lang === 'zh-TW' ? 'gsat-115-pets' : 'ielts-remote';
          const opened = state.exams.find((e) => e.benchmarkGroupId === groupId);
          if (opened) state.activeExamId = opened.id;
          else selectBenchmarkExam(groupId, 'mid', true);
          state.activePackId = packId;
        }
      }
    } else {
      const matchExam = validExams.find((e) => resolvePack(e.packId).id === targetPid) || validExams[0];
      if (matchExam) state.activeExamId = matchExam.id;
    }
  }
  if ($('reportDetailsDrawer')) $('reportDetailsDrawer').style.display = 'none';
  if ($('toggleReportDetailsBtn')) $('toggleReportDetailsBtn').textContent = getT().btnReportDetails;
  state.view = 'desk';
  localStorage.setItem('essaydot_v20_visited', '1');
  if (!skipPush && location.hash !== '#desk') {
    history.pushState({ view: 'desk' }, '', '#desk');
  }
  populatePackAndStyleUI();
  renderAll();
  applyViewUI();
  window.scrollTo({ top: 0, behavior: 'instant' });
}

function renderSkillGuideSteps(tabKey = 'geminiWeb') {
  state.activeGuideTab = tabKey;
  const t = getT();
  const list = $('skillGuideStepsList');
  if (!list) return;
  const steps = (t.guideSteps && t.guideSteps[tabKey]) || [];
  list.replaceChildren();
  steps.forEach((stepText) => {
    const li = document.createElement('li');
    li.textContent = stepText;
    list.appendChild(li);
  });
  // Show ONLY the 1-2 buttons relevant to the chosen AI platform
  const showSkillMd = tabKey === 'geminiWeb';
  const showCopyInst = tabKey === 'claudeWeb' || tabKey === 'chatgpt';
  const showTxt = tabKey === 'geminiWeb' || tabKey === 'claudeWeb' || tabKey === 'chatgpt';
  const showZip = tabKey === 'manus' || tabKey === 'dev';
  const showGh = tabKey === 'dev';
  const toggleBtn = (id, show) => {
    const el = $(id);
    if (el) el.style.display = show ? 'inline-flex' : 'none';
  };
  toggleBtn('settingsDlSkillMdLink', showSkillMd);
  toggleBtn('copySkillInstructionsBtn', showCopyInst);
  toggleBtn('settingsDlTxtLink', showTxt);
  toggleBtn('settingsDlZipLink', showZip);
  toggleBtn('settingsGhLink', showGh);
  if ($('skillCopyStatus') && !showCopyInst) {
    $('skillCopyStatus').style.display = 'none';
  }
  if ($('settingsActiveHint') && t.settingsActiveHint) {
    $('settingsActiveHint').textContent = t.settingsActiveHint;
  }
  const noticeEl = $('skillNoticeBox');
  if (noticeEl) {
    const noticeText = (t.guideNotices && t.guideNotices[tabKey]) || '';
    noticeEl.textContent = noticeText;
    noticeEl.style.display = noticeText ? 'block' : 'none';
  }
  document.querySelectorAll('[data-guide-tab]').forEach((b) => {
    const active = b.dataset.guideTab === tabKey;
    b.classList.toggle('btn-primary', active);
  });
}

function showLobby(skipPush = false) {
  state.view = 'lobby';
  if (!skipPush && location.hash === '#desk') {
    history.pushState({ view: 'lobby' }, '', location.pathname);
  }
  applyViewUI();
  window.scrollTo({ top: 0, behavior: 'instant' });
}

function applyLanguageUI() {
  const t = getT();
  setTranslateLang(state.lang);
  document.documentElement.lang = state.lang;
  document.title = {
    'zh-TW': 'EssayDot. — 紅筆英文寫作教練 (v9.9)',
    en: 'EssayDot — Red-Pen English Essay Coach (v9.9)',
    ja: 'EssayDot — 赤ペン英作文コーチ (v9.9)',
    ko: 'EssayDot — 빨간펜 영어 글쓰기 코치 (v9.9)'
  }[state.lang];
  if ($('lobbyLangSelect')) $('lobbyLangSelect').value = state.lang;
  if ($('deskLangSelect')) $('deskLangSelect').value = state.lang;

  if ($('lobbyNavTag')) $('lobbyNavTag').textContent = t.navTag;
  if ($('lobbyKicker')) $('lobbyKicker').textContent = t.lobbyKicker;
  if ($('lobbyTitle')) $('lobbyTitle').textContent = t.lobbyTitle;
  if ($('lobbyDesc')) $('lobbyDesc').textContent = t.lobbyDesc;
  if ($('lobbySkipBtn')) $('lobbySkipBtn').textContent = t.lobbySkipToDesk;
  if ($('lobbyFootNote')) $('lobbyFootNote').textContent = t.lobbyFootNote;
  if ($('lobbyAboutBtn')) $('lobbyAboutBtn').textContent = t.btnAboutPrivacy;
  if ($('lobbySkillDownloadLink')) $('lobbySkillDownloadLink').textContent = t.lobbySkillDownload;
  if ($('lobbyAllPacksBtn')) $('lobbyAllPacksBtn').textContent = t.lobbyAllPacks;
  if ($('activeAiBadge')) $('activeAiBadge').textContent = t.topSkillBadge;
  if ($('openIntakeBtn')) $('openIntakeBtn').textContent = t.newEssayBtn;
  if ($('moreMenuBtn')) $('moreMenuBtn').textContent = t.moreBtn;
  if ($('menuBackLobbyBtn')) $('menuBackLobbyBtn').textContent = t.menuHome;
  if ($('openQrRelayBtn')) $('openQrRelayBtn').textContent = t.menuQr;
  if ($('openRubricBtn')) $('openRubricBtn').textContent = t.menuRubric;
  if ($('openExportBtn')) $('openExportBtn').textContent = t.menuExport;
  if ($('openAboutBtn')) $('openAboutBtn').textContent = t.menuAbout;

  // Clean single-language Desk Tabs
  if ($('tabLblAnalysis')) $('tabLblAnalysis').textContent = t.tabAnalysis;
  if ($('tabLblModels')) $('tabLblModels').textContent = t.tabModels;
  if ($('tabLblPractice')) $('tabLblPractice').textContent = t.tabPractice;
  if ($('tabLblComment')) $('tabLblComment').textContent = t.tabComment;
  if ($('tabLblHistory')) $('tabLblHistory').textContent = t.tabHistory;

  // Report & Compare Desk Chrome
  if ($('scoreReasonHeading')) $('scoreReasonHeading').textContent = t.secScoreReason;
  if ($('aiAccuracyNote')) $('aiAccuracyNote').textContent = t.aiAccuracyNote;
  if ($('skillUpdatedNote')) $('skillUpdatedNote').textContent = t.skillUpdatedNote;
  if ($('howToImproveHeading')) $('howToImproveHeading').textContent = t.secHowToImprove;
  const detOpen = $('reportDetailsDrawer') && $('reportDetailsDrawer').style.display !== 'none';
  if ($('toggleReportDetailsBtn')) $('toggleReportDetailsBtn').textContent = detOpen ? t.btnReportDetailsOpen : t.btnReportDetails;
  if ($('basicTierLabel')) $('basicTierLabel').textContent = t.tierBasic;
  if ($('advTierLabel')) $('advTierLabel').textContent = t.tierAdv;
  if ($('teacherDrawerBtn')) $('teacherDrawerBtn').textContent = t.btnSettingsDrawer;
  if ($('pencilToggleBtn')) $('pencilToggleBtn').textContent = state.pencilEnabled ? t.btnPencilOn : t.btnPencil;
  if ($('origPaneTitle')) $('origPaneTitle').textContent = t.paneOriginal;
  if ($('togglePhotoBtn')) $('togglePhotoBtn').textContent = t.btnPhoto;
  if ($('editOcrBtn')) $('editOcrBtn').textContent = t.btnOcr;
  if ($('speakAdviceBtn')) $('speakAdviceBtn').textContent = t.btnSpeak;
  if ($('voiceSettingsToggleBtn')) $('voiceSettingsToggleBtn').textContent = t.btnVoice;
  if ($('grammarHeadTitle')) $('grammarHeadTitle').textContent = `📝 ${t.grammarTitle}`;
  if ($('expandAllGrammarBtn')) $('expandAllGrammarBtn').textContent = t.btnExpandAll;
  if ($('collapseAllGrammarBtn')) $('collapseAllGrammarBtn').textContent = t.btnCollapseAll;
  if ($('collapseAllBottomBtn')) $('collapseAllBottomBtn').textContent = t.btnCollapseBottom;
  if ($('micBtn')) $('micBtn').textContent = t.btnMicDiscuss;
  if ($('voiceInput')) $('voiceInput').placeholder = t.voicePlaceholder;
  if ($('sendChatBtn')) $('sendChatBtn').textContent = t.btnSendDiscuss;
  if ($('autoSpeakLabel')) $('autoSpeakLabel').textContent = t.autoSpeakLabel;

  // History Panel Chrome
  if ($('histHeading')) $('histHeading').textContent = t.histTitle;
  if ($('histSubtext')) $('histSubtext').textContent = t.histSub;
  if ($('exportDataBtn')) $('exportDataBtn').textContent = t.histExportJson;
  if ($('importDataBtn')) $('importDataBtn').textContent = t.histImportJson;
  if ($('linkSyncFolderBtn')) {
    $('linkSyncFolderBtn').textContent = state.syncDirHandle ? t.histSyncedActive : t.histSyncFolder;
  }

  // Intake Modal (Action 1 / Action 2)
  if ($('intakeDialogTitle')) $('intakeDialogTitle').textContent = t.intakeTitle;
  if ($('intakePackLabel')) $('intakePackLabel').textContent = t.intakePackLabel;
  if ($('intakePickPromptBtn')) $('intakePickPromptBtn').textContent = t.intakePickPrompt;
  if ($('intakeOptSummary')) $('intakeOptSummary').textContent = t.intakeOptSummary;
  if ($('intakeAct1Title')) $('intakeAct1Title').textContent = t.intakeAct1Title;
  if ($('copyPlainSelfAiBtn')) $('copyPlainSelfAiBtn').textContent = t.intakeCopyPromptBtn;
  if ($('downloadPromptTxtBtn')) $('downloadPromptTxtBtn').textContent = t.intakeDlTxtBtn;
  if ($('intakeIncludeJsonLbl')) $('intakeIncludeJsonLbl').textContent = t.intakeIncludeJsonLbl;
  if ($('intakeAct2Title')) $('intakeAct2Title').textContent = t.intakeAct2Title;
  if ($('intakeOptBadge')) $('intakeOptBadge').textContent = t.intakeOptBadge;
  if ($('pasteBackInput')) $('pasteBackInput').placeholder = t.intakePastePlaceholder;
  if ($('applyPasteBackBtn')) $('applyPasteBackBtn').textContent = t.intakeApplyBtn;
  if ($('intakeFullHint')) $('intakeFullHint').textContent = t.intakeFullHint;
  if ($('intakeOpenSkillHubBtn')) $('intakeOpenSkillHubBtn').textContent = t.intakeFullBtn;
  if ($('intakeCloseFootBtn')) $('intakeCloseFootBtn').textContent = t.btnClose;

  // Tab 2 (Same-Topic Model & Patterns)
  if ($('modelCardHeading')) $('modelCardHeading').textContent = t.modelCardHeading;
  if ($('reopenModelFlowBtn')) $('reopenModelFlowBtn').textContent = t.modelReopenBtn;
  if ($('modelAct1Title')) $('modelAct1Title').textContent = t.modelAct1Title;
  if ($('genTopicModelBtn')) $('genTopicModelBtn').textContent = t.modelGenBtn;
  if ($('modelAct2Title')) $('modelAct2Title').textContent = t.modelAct2Title;
  if ($('modelJsonInput')) $('modelJsonInput').placeholder = t.modelPastePlaceholder;
  if ($('modelSaveLibLbl')) $('modelSaveLibLbl').textContent = t.modelSaveLibLbl;
  if ($('applyModelJsonBtn')) $('applyModelJsonBtn').textContent = t.modelApplyBtn;
  if ($('modelOwnSummary')) $('modelOwnSummary').textContent = t.modelOwnSummary;

  // Tab 3 (Targeted Practice)
  if ($('practiceHeading')) $('practiceHeading').textContent = t.practiceHeading;
  if ($('resetPracticeBtn')) $('resetPracticeBtn').textContent = t.practiceResetBtn;
  if ($('reopenPracticeFlowBtn')) $('reopenPracticeFlowBtn').textContent = t.practiceReopenBtn;
  if ($('practiceAct1Title')) $('practiceAct1Title').textContent = t.practiceAct1Title;
  if ($('genMorePracticeBtn')) $('genMorePracticeBtn').textContent = t.practiceGenBtn;
  if ($('practiceAct2Title')) $('practiceAct2Title').textContent = t.practiceAct2Title;
  if ($('practiceJsonInput')) $('practiceJsonInput').placeholder = t.practicePastePlaceholder;
  if ($('applyPracticeJsonBtn')) $('applyPracticeJsonBtn').textContent = t.practiceApplyBtn;
  if ($('checkPracticeBtn')) $('checkPracticeBtn').textContent = t.practiceCheckBtn;

  // Tab 4 (Feedback Comment)
  if ($('commentHeading')) $('commentHeading').textContent = t.commentHeading;
  if ($('copyCommentBtn')) $('copyCommentBtn').textContent = t.commentCopyBtn;
  if ($('regenCommentBtn')) $('regenCommentBtn').textContent = t.commentRegenBtn;
  if ($('commentToneHeading')) $('commentToneHeading').textContent = t.commentToneHeading;
  if ($('commentEditorLabel')) $('commentEditorLabel').textContent = t.commentEditorLabel;
  if ($('commentMicBtn')) $('commentMicBtn').textContent = t.commentMicBtn;
  document.querySelectorAll('[data-comment-tone]').forEach((b) => {
    const map = { student: t.toneStudent, strict: t.toneStrict, parent: t.toneParent, self: t.toneSelf };
    if (map[b.dataset.commentTone]) b.textContent = map[b.dataset.commentTone];
  });

  // Full Edition Modal (#settingsDialog)
  if ($('settingsDialogTitle')) $('settingsDialogTitle').textContent = t.settingsTitle;
  if ($('settingsCompareBox')) $('settingsCompareBox').innerHTML = t.settingsCompareHtml;
  if ($('settingsCard1Title')) $('settingsCard1Title').textContent = t.settingsCard1Title;
  if ($('settingsCard1Desc')) $('settingsCard1Desc').textContent = t.settingsCard1Desc;
  if ($('copySkillInstructionsBtn')) $('copySkillInstructionsBtn').textContent = t.settingsCopyInstBtn;
  if ($('skillCopyStatus')) {
    $('skillCopyStatus').style.display = 'none';
    $('skillCopyStatus').textContent = '';
  }
  if ($('settingsDlZipLink')) $('settingsDlZipLink').textContent = t.settingsDlZip;
  if ($('downloadCustomSkillBtn')) $('downloadCustomSkillBtn').textContent = t.settingsDlSingle;
  if ($('settingsDlTxtLink')) $('settingsDlTxtLink').textContent = t.settingsDlTxt;
  if ($('settingsDlSkillMdLink') && t.settingsDlSkillMd) $('settingsDlSkillMdLink').textContent = t.settingsDlSkillMd;
  if ($('settingsGuideTitle')) $('settingsGuideTitle').textContent = t.settingsGuideTitle;
  const tabLabels = {
    claudeWeb: t.guideTabClaudeWeb,
    geminiWeb: t.guideTabGeminiWeb,
    chatgpt: t.guideTabChatgpt,
    manus: t.guideTabManus,
    dev: t.guideTabDev
  };
  document.querySelectorAll('[data-guide-tab]').forEach((b) => {
    if (tabLabels[b.dataset.guideTab]) b.textContent = tabLabels[b.dataset.guideTab];
  });
  renderSkillGuideSteps(state.activeGuideTab || 'geminiWeb');
  if ($('settingsCard2Title')) $('settingsCard2Title').textContent = t.settingsCard2Title;
  if ($('settingsCard2Desc')) $('settingsCard2Desc').textContent = t.settingsCard2Desc;
  if ($('settingsGhLink')) $('settingsGhLink').textContent = t.settingsGhBtn;
  if ($('settingsPrivacyBox')) $('settingsPrivacyBox').textContent = t.settingsPrivacy;
  if ($('resetDemoBtn')) $('resetDemoBtn').textContent = t.settingsResetDemo;
  if ($('settingsCloseFootBtn')) $('settingsCloseFootBtn').textContent = t.btnClose;

  // Visual Illustrated Beginner Guide ("不會用請教我")
  if ($('lobbyHowToBtn') && t.howToBtn) $('lobbyHowToBtn').textContent = t.howToBtn;
  if ($('deskHowToBtn') && t.howToBtn) $('deskHowToBtn').textContent = t.howToBtn;
  if ($('howToDialogTitle') && t.howToTitle) $('howToDialogTitle').textContent = t.howToTitle;
  if ($('howToIntroBox') && t.howToIntroHtml) $('howToIntroBox').innerHTML = t.howToIntroHtml;
  const howToTextMap = {
    howToTrackABadge: t.howToTrackABadge,
    howToTrackATitle: t.howToTrackATitle,
    howToA1Title: t.howToA1Title,
    howToA1Desc: t.howToA1Desc,
    howToA2Title: t.howToA2Title,
    howToA2Desc: t.howToA2Desc,
    howToA3Title: t.howToA3Title,
    howToA3Desc: t.howToA3Desc,
    howToTrackBBadge: t.howToTrackBBadge,
    howToTrackBTitle: t.howToTrackBTitle,
    howToB1Title: t.howToB1Title,
    howToB1Desc: t.howToB1Desc,
    howToB2Title: t.howToB2Title,
    howToB2Desc: t.howToB2Desc,
    howToB3Title: t.howToB3Title,
    howToB3Desc: t.howToB3Desc,
    howToGoSampleBtn: t.howToGoSample,
    howToGoTryBtn: t.howToGoTry,
    howToGoInstallBtn: t.howToGoInstall,
    howToCloseFootBtn: t.howToCloseBtn
  };
  Object.entries(howToTextMap).forEach(([id, val]) => {
    if (val && $(id)) $(id).textContent = val;
  });
  if (t.howToSvg) {
    Object.entries(t.howToSvg).forEach(([id, val]) => {
      if (val && $(id)) $(id).textContent = val;
    });
  }
  if ($('aboutDialogTitle') && t.aboutTitle) $('aboutDialogTitle').textContent = t.aboutTitle;
  if ($('aboutDialogBody') && t.aboutBodyHtml) $('aboutDialogBody').innerHTML = t.aboutBodyHtml;
  if ($('aboutDialogCloseBtn') && t.aboutCloseBtn) $('aboutDialogCloseBtn').textContent = t.aboutCloseBtn;

  populatePackAndStyleUI();
  renderLobbyAccordion();
  if (state.view === 'desk') {
    renderAll();
    syncStickyOffset();
  }
}

// --- Local Cloud Sync Folder (File System Access API: Google Drive / iCloud / Dropbox / Obsidian) ---
async function writeSyncBackupToFolder() {
  if (!state.syncDirHandle) return;
  try {
    const payload = {
      app: 'EssayDot',
      version: '2.0',
      exportedAt: new Date().toISOString(),
      exams: state.exams,
      modelLibrary: state.modelLibrary,
      savedPatterns: state.savedPatterns
    };
    const fh = await state.syncDirHandle.getFileHandle('essaydot-backup.json', { create: true });
    const w = await fh.createWritable();
    await w.write(JSON.stringify(payload, null, 2));
    await w.close();

    // Also save the latest active exam as a readable Markdown note for Obsidian / Google Drive preview!
    const ex = getActiveExam();
    if (ex) {
      const pack = resolvePack(ex.packId);
      const md = `# EssayDot #${ex.number} (${ex.createdAt})\n\n- **Mode**: ${pack.name}\n- **Score**: ${ex.result.score} / ${ex.result.maxScore} ${pack.unit}\n- **Prompt**: ${ex.examPrompt || 'Free writing'}\n\n## Reason\n${ex.result.scoreReason || ''}\n\n## Original Essay\n${ex.result.originalText || ''}\n\n## Minimal Red-Pen Fix\n${ex.result.minimalFixText || ''}\n`;
      const mfh = await state.syncDirHandle.getFileHandle(`essaydot-latest-#${ex.number}.md`, { create: true });
      const mw = await mfh.createWritable();
      await mw.write(md);
      await mw.close();
    }
    const st = $('syncFolderStatus');
    if (st) {
      st.style.display = 'block';
      st.textContent = `🟢 已自動同步至資料夾「${state.syncDirHandle.name}」（最後同步：${new Date().toTimeString().slice(0, 8)}）`;
    }
  } catch (err) {
    console.warn('Sync folder write skipped:', err);
  }
}

function applyRoleModeUI() {
  const isTeacher = state.roleMode === 'teacher';
  $('batchStrip').style.display = isTeacher ? 'flex' : 'none';
  $('studentNameInput').style.display = isTeacher ? 'inline-block' : 'none';
  $('openTemplateBtn').style.display = isTeacher ? 'flex' : 'none';
  const betaLbl = $('teacherBetaLabel');
  if (betaLbl) {
    betaLbl.textContent = isTeacher
      ? '🧪 老師批次測試模式（Beta：已開啟 ✓）'
      : '🧪 老師批次測試模式（Beta：關）';
  }
  const drawerTitle = $('directiveDrawerTitle');
  if (drawerTitle) {
    drawerTitle.textContent = isTeacher
      ? '⚙️ 老師改寫風格、自改闖關與改善要求（① 本篇問題 vs ② 進階提升）'
      : '⚙️ 進階改寫風格、自改闖關與自訂改善要求';
  }
  if (!isTeacher && state.historyTab === 'person') {
    state.historyTab = 'all';
  }
  const segGroup = $('histModeSegGroup');
  if (segGroup) segGroup.style.display = isTeacher ? 'inline-flex' : 'none';
  const personBtn = document.querySelector('[data-hist="person"]');
  if (personBtn) personBtn.style.display = isTeacher ? '' : 'none';
  syncStickyOffset();
}

function openRubricFrameworkModal(packId) {
  const pack = resolvePack(packId || state.activePackId);
  const meta = getOfficialMeta(pack.id);
  $('rubricModalTitle').textContent = `📜 ${pack.name} · 公開評分框架`;
  const srcBox = $('rubricSourceBox');
  srcBox.replaceChildren();
  const l1 = document.createElement('div');
  l1.innerHTML = `<strong>參考考試主辦單位：</strong>${escapeHtml(meta.org)}`;
  const l2 = document.createElement('div');
  l2.innerHTML = `<strong>核實考制版本：</strong>${escapeHtml(meta.verifiedYear)}（框架版本：<code>${RUBRIC_FRAMEWORK_VERSION}</code>${state.lang === 'zh-TW' || state.lang === 'ja' ? '）' : ')'}`;
  const l3 = document.createElement('div');
  const a = document.createElement('a');
  a.href = meta.url;
  a.target = '_blank';
  a.rel = 'noopener';
  a.style.cssText = 'color:var(--accent-teal);font-weight:600;word-break:break-all;';
  a.textContent = `${meta.url} ↗`;
  l3.append(document.createTextNode('公開一手來源網址：'), a);
  const l4 = document.createElement('div');
  l4.style.marginTop = '4px';
  l4.textContent = `分數尺規：${pack.officialScaleNote || ''}`;
  srcBox.append(l1, l2, l3, l4);

  const anchorsEl = $('rubricAnchorsList');
  anchorsEl.replaceChildren();
  (meta.anchors || []).forEach((an) => {
    const row = document.createElement('div');
    row.style.cssText = 'padding:8px 10px;border-radius:8px;background:#fff;border:1px solid var(--border-hair);font-size:0.81rem;line-height:1.5;display:flex;gap:10px;align-items:baseline;';
    const b = document.createElement('span');
    b.style.cssText = 'font-family:var(--font-mono);font-weight:700;color:var(--red-pen);flex-shrink:0;min-width:96px;';
    b.textContent = an.band;
    const d = document.createElement('span');
    d.textContent = an.desc;
    row.append(b, d);
    anchorsEl.appendChild(row);
  });

  const rulesEl = $('rubricRulesList');
  rulesEl.replaceChildren();
  (pack.calibrationRules || []).forEach((r) => {
    const li = document.createElement('li');
    li.textContent = r;
    rulesEl.appendChild(li);
  });

  $('rubricFrameworkDialog').dataset.packId = pack.id;
  if ($('rubricFrameworkBox')) $('rubricFrameworkBox').style.display = 'none';
  if ($('rubricFrameworkTextarea')) $('rubricFrameworkTextarea').value = buildStandaloneFrameworkPrompt(pack.id, state.lang);
  $('rubricFrameworkDialog').showModal();
}

function renderEssayIssueChips(exam) {
  const box = $('essayIssueChips');
  if (!box) return;
  box.replaceChildren();
  const issues = exam?.result?.issues || [];
  if (issues.length === 0) {
    const span = document.createElement('span');
    span.style.cssText = 'font-size:0.78rem;color:var(--ink-muted);';
    span.textContent = '這篇目前沒有明顯文法錯誤，可直接選右側的進階練習方向。';
    box.appendChild(span);
    return;
  }
  const isSample = Boolean(getBenchmarkSetForExam(exam));
  const seen = new Set();
  issues.forEach((iss) => {
    const cat = (isSample ? tr(iss.category) : iss.category) || tr('文法重點');
    const tag = isSample ? tr(iss.shortTag) : iss.shortTag;
    const label = iss.shortTag ? (state.lang === 'zh-TW' ? `${cat}（${tag}）` : `${cat} (${tag})`) : cat;
    if (seen.has(label)) return;
    seen.add(label);
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'focus-chip issue-chip' + (state.essayIssueTags.has(label) ? ' active' : '');
    btn.textContent = label;
    markOwnText(btn, exam, iss.shortTag || iss.category ? label : '');
    btn.addEventListener('click', () => {
      if (state.essayIssueTags.has(label)) state.essayIssueTags.delete(label);
      else state.essayIssueTags.add(label);
      btn.classList.toggle('active', state.essayIssueTags.has(label));
    });
    box.appendChild(btn);
  });
}

function syncStickyOffset() {
  const topbar = document.querySelector('.topbar');
  if (!topbar) return;
  const h = Math.ceil(topbar.getBoundingClientRect().height);
  document.documentElement.style.setProperty('--topbar-h', `${h}px`);
}

function applyDeskTabUI() {
  document.querySelectorAll('[data-desk-tab]').forEach((b) => {
    const active = b.dataset.deskTab === state.activeDeskTab;
    b.classList.toggle('active', active);
    b.setAttribute('aria-selected', String(active));
  });
  $('tabPanelAnalysis').style.display = state.activeDeskTab === 'analysis' ? 'flex' : 'none';
  $('tabPanelModels').style.display = state.activeDeskTab === 'models' ? 'flex' : 'none';
  $('tabPanelPractice').style.display = state.activeDeskTab === 'practice' ? 'flex' : 'none';
  $('tabPanelComment').style.display = state.activeDeskTab === 'comment' ? 'flex' : 'none';
  $('tabPanelHistory').style.display = state.activeDeskTab === 'history' ? 'flex' : 'none';
}

function getBridgeUrl(promptText = '') {
  const t = state.settings.basicWebAi || 'gemini';
  const canPrefill = promptText && promptText.length <= 1800;
  if (t === 'chatgpt') {
    return canPrefill ? `https://chatgpt.com/?q=${encodeURIComponent(promptText)}` : 'https://chatgpt.com/';
  }
  if (t === 'claude') {
    return canPrefill ? `https://claude.ai/new?q=${encodeURIComponent(promptText)}` : 'https://claude.ai/new';
  }
  return 'https://gemini.google.com/app';
}

function copyTextSyncFallback(text, visibleTextarea = null) {
  let ok = false;
  if (window.isSecureContext && navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).catch(() => {});
    ok = true;
  }
  let target = null;
  try {
    // CRITICAL FOR iOS/iPadOS SAFARI:
    // 1. Inside showModal() <dialog>, document.body is inert — mount inside topmost open <dialog>.
    // 2. Do NOT use readonly or 4px tiny boxes on WebKit; use real size + Range + setSelectionRange.
    const openDialogs = document.querySelectorAll('dialog[open]');
    const mountHost = openDialogs.length > 0 ? openDialogs[openDialogs.length - 1] : document.body;

    target = visibleTextarea || document.createElement('textarea');
    if (!visibleTextarea) {
      target.value = text;
      target.setAttribute('aria-hidden', 'true');
      target.setAttribute('inputmode', 'none');
      target.style.cssText =
        'position:fixed;top:0;left:0;width:200px;height:60px;padding:0;border:0;font-size:16px;opacity:0.001;z-index:99999;';
      mountHost.appendChild(target);
    } else {
      target.value = text;
      target.setAttribute('inputmode', 'none');
    }

    const prevRo = target.readOnly;
    target.readOnly = false;
    target.focus({ preventScroll: true });
    target.select();
    try {
      const range = document.createRange();
      range.selectNodeContents(target);
      const sel = window.getSelection();
      sel.removeAllRanges();
      sel.addRange(range);
    } catch {}
    target.setSelectionRange(0, text.length);
    const execOk = document.execCommand('copy');
    target.readOnly = prevRo;
    if (execOk) {
      ok = true;
      try { target.blur(); } catch {}
    }
  } catch {} finally {
    if (!visibleTextarea && target) {
      try { window.getSelection().removeAllRanges(); } catch {}
      try { target.remove(); } catch {}
    }
  }
  return ok;
}

// iPad-Safari-Proof AI Launcher: copies synchronously inside open <dialog> BEFORE window.open,
// AND opens a guaranteed clickable <a> + pre-selected prompt fallback if Safari blocks popup or copy!
function launchUserWebAi(promptText, purposeLabel = '這項任務') {
  const target = state.settings.basicWebAi || 'gemini';
  const names = { gemini: '免費 Gemini', chatgpt: 'ChatGPT', claude: 'Claude' };
  const targetName = names[target] || '免費 Gemini';
  const url = getBridgeUrl(promptText);

  const copied = copyTextSyncFallback(promptText);
  window.open(url, '_blank', 'noopener,noreferrer');

  if (!copied) {
    $('webAiLaunchTitle').textContent = `🚀 前往你的 ${targetName}（${purposeLabel}）`;
    const copyNote = '⚠️ 瀏覽器限制自動複製，請點下方「📋 再複製一次指令」或直接長按文字框全選拷貝。';
    const geminiNote =
      target === 'gemini'
        ? '（提醒：Google Gemini 網頁版不支援網址自動帶入文字，點開後在對話框按「貼上」即可；若有考卷照順手附圖送出！）'
        : '（若指令超過網址長度上限，點開後按「貼上」即可。）';
    $('webAiLaunchDesc').textContent = `${copyNote} ${geminiNote}`;
    const anchor = $('webAiLaunchAnchor');
    anchor.href = url;
    anchor.textContent = `🚀 點此立刻打開 ${targetName} ↗`;
    $('webAiLaunchPromptBox').value = promptText;
    safeShowModal($('webAiLaunchDialog'));
  } else {
    showToast(`✅ 已複製指令（${promptText.length} 字）並開啟 ${targetName}！進對話框按「貼上」即可`);
  }
}

// --- Tab 2: Model Essay X-Ray & 4D Sentence Pattern Forge ---
function loadModelAndPatternStores() {
  try {
    const lib = JSON.parse(localStorage.getItem(MODEL_LIB_KEY) || 'null');
    const hasLegacyParttime = Array.isArray(lib) && lib.some((m) => m?.id === 'model-gsat-parttime');
    state.modelLibrary =
      Array.isArray(lib) && lib.length && !hasLegacyParttime ? lib : structuredClone(DEFAULT_MODEL_LIBRARY);
  } catch {
    state.modelLibrary = structuredClone(DEFAULT_MODEL_LIBRARY);
  }
  try {
    const sp = JSON.parse(localStorage.getItem(SAVED_PATTERNS_KEY) || '[]');
    state.savedPatterns = Array.isArray(sp) ? sp : [];
  } catch {
    state.savedPatterns = [];
  }
}

function saveModelLibrary() {
  return storeJson(MODEL_LIB_KEY, state.modelLibrary);
}

function savePatternsStore() {
  return storeJson(SAVED_PATTERNS_KEY, state.savedPatterns);
}

function getExamModelPack(exam) {
  if (exam.modelPack) return { ...exam.modelPack, hasModel: true };
  if (DEMO_MODEL_PACKS[exam.id]) return { ...DEMO_MODEL_PACKS[exam.id], hasModel: true };
  // User's own essay without a same-topic model yet: keep empty until they run Action 1 -> Action 2 (or Skill Set auto-fills modelPack)!
  return {
    hasModel: false,
    modelId: null,
    modelTitle: '',
    modelText: '',
    structureMap: [],
    highlights: [],
    gapChecks: [],
    patterns: []
  };
}

function renderAnnotatedModelEssay(text, highlights = []) {
  const box = $('modelEssayAnnotated');
  box.replaceChildren();
  const src = text || '';
  const spans = [];
  (highlights || []).forEach((h) => {
    if (!h.phrase) return;
    const idx = src.indexOf(h.phrase);
    if (idx >= 0) {
      const end = idx + h.phrase.length;
      if (!spans.some((s) => idx < s.end && end > s.start)) {
        spans.push({ start: idx, end, h });
      }
    }
  });
  spans.sort((a, b) => a.start - b.start);

  let cursor = 0;
  spans.forEach((s) => {
    if (s.start > cursor) box.appendChild(document.createTextNode(src.slice(cursor, s.start)));
    const wrap = document.createElement('span');
    wrap.className = `model-hl model-hl-${s.h.color || 'teal'}`;
    wrap.title = s.h.note || '';
    if (s.h.tag) {
      const tag = document.createElement('span');
      tag.className = 'model-hl-tag';
      tag.textContent = s.h.tag;
      wrap.appendChild(tag);
    }
    wrap.appendChild(document.createTextNode(src.slice(s.start, s.end)));
    box.appendChild(wrap);
    cursor = s.end;
  });
  if (cursor < src.length) box.appendChild(document.createTextNode(src.slice(cursor)));

  const legend = $('modelHighlightLegend');
  legend.replaceChildren();
  (highlights || []).forEach((h) => {
    const row = document.createElement('div');
    row.className = 'model-legend-item';
    const b = document.createElement('strong');
    b.style.color = 'var(--ink-primary)';
    b.textContent = state.lang === 'zh-TW' ? `【${h.tag || '亮點'}】${h.phrase}：` : `[${tr(h.tag || '亮點')}] ${h.phrase}: `;
    row.append(b, document.createTextNode(h.note || ''));
    legend.appendChild(row);
  });
}

function renderSavedPatternsDrawer() {
  $('savedPatternsCount').textContent = String(state.savedPatterns.length);
  const drawer = $('savedPatternsDrawer');
  drawer.replaceChildren();
  if (state.savedPatterns.length === 0) {
    drawer.textContent = '目前句型本還是空的！在下方任一黃金句型按「⭐ 存進句型本」就會收進來，下次寫新題目隨時翻出來套。';
    return;
  }
  const head = document.createElement('div');
  head.style.cssText = 'font-weight:700;font-size:0.85rem;color:#92400e;';
  head.textContent = `⭐ 我的萬用句型本（共 ${state.savedPatterns.length} 條，存在你的瀏覽器本機）`;
  drawer.appendChild(head);

  state.savedPatterns.forEach((item, idx) => {
    const row = document.createElement('div');
    row.style.cssText = 'display:flex;justify-content:space-between;align-items:flex-start;gap:10px;padding:8px 10px;border-radius:8px;background:#fff;border:1px solid #fde68a;font-size:0.82rem;';
    const left = document.createElement('div');
    const t = document.createElement('div');
    t.style.fontWeight = '700';
    t.textContent = item.name;
    const s = document.createElement('div');
    s.style.cssText = 'color:var(--accent-teal);margin-top:2px;font-family:var(--font-sans);';
    s.textContent = item.sentence;
    left.append(t, s);

    const del = document.createElement('button');
    del.type = 'button';
    del.className = 'btn btn-sm btn-ghost';
    del.textContent = '移除';
    del.addEventListener('click', () => {
      state.savedPatterns.splice(idx, 1);
      savePatternsStore();
      renderSavedPatternsDrawer();
    });
    row.append(left, del);
    drawer.appendChild(row);
  });
}

function renderModelsTab(exam) {
  const pack = resolvePack(exam.packId);
  const mp = getExamModelPack(exam);
  const tier = getProficiencyTier(exam);

  $('patternsTabCount').textContent = `${(mp.patterns || []).length}`;
  $('modelSubhead').textContent = `針對 #${exam.number}（${exam.studentName || '本篇'} · ${exam.result.score}/${exam.result.maxScore} ${pack.unit}）— 匯入範文後由你的 AI 做 X 光拆解與程度匹配造句`;

  const libSel = $('modelLibrarySelect');
  libSel.replaceChildren();
  state.modelLibrary.forEach((m) => {
    const opt = document.createElement('option');
    opt.value = m.id;
    opt.textContent = `📂 ${tr(m.title)}`;
    libSel.appendChild(opt);
  });
  if (mp.modelId && state.modelLibrary.some((m) => m.id === mp.modelId)) {
    libSel.value = mp.modelId;
  }

  const hasModel = Boolean(mp.hasModel && mp.modelText);
  const patternsList = Array.isArray(mp.patterns) && mp.patterns.length > 0 ? mp.patterns : [];
  $('patternsTabCount').textContent = hasModel ? `${patternsList.length || 3}` : (getT().badgePending || '待生成');

  if ($('modelXrayCard')) $('modelXrayCard').style.order = '1';
  if ($('patternForgeCard')) {
    $('patternForgeCard').style.order = '2';
    $('patternForgeCard').style.display = hasModel ? 'flex' : 'none';
  }
  if ($('modelXrayGrid')) $('modelXrayGrid').style.display = hasModel ? 'grid' : 'none';
  if ($('modelImportDrawer')) $('modelImportDrawer').style.display = hasModel ? 'none' : 'flex';
  if ($('closeModelImportBtn')) $('closeModelImportBtn').style.display = hasModel ? 'inline-flex' : 'none';
  if ($('reopenModelFlowBtn')) $('reopenModelFlowBtn').style.display = hasModel ? 'inline-flex' : 'none';
  if (libSel) libSel.style.display = hasModel ? 'inline-block' : 'none';

  if (hasModel) {
    $('activeModelTitle').textContent = mp.modelTitle || '範文原文標色解析';
    renderAnnotatedModelEssay(mp.modelText, mp.highlights || []);
  }

  const mapEl = $('modelStructureMap');
  mapEl.replaceChildren();
  (mp.structureMap || []).forEach((st) => {
    const box = document.createElement('div');
    box.className = 'structure-step';
    const top = document.createElement('div');
    top.style.cssText = 'font-weight:700;color:var(--ink-primary);margin-bottom:2px;';
    top.textContent = `${tr(st.part)} — ${tr(st.role)}`;
    const q = document.createElement('div');
    q.style.cssText = 'font-style:italic;color:var(--accent-teal);font-size:0.8rem;margin-bottom:3px;';
    q.textContent = `“${st.quote}”`;
    const n = document.createElement('div');
    n.style.color = 'var(--ink-secondary)';
    n.textContent = st.note;
    box.append(top, q, n);
    mapEl.appendChild(box);
  });

  const gapEl = $('modelGapList');
  gapEl.replaceChildren();
  (mp.gapChecks || []).forEach((g) => {
    const li = document.createElement('li');
    li.textContent = g;
    gapEl.appendChild(li);
  });

  const badge = $('proficiencyTierBadge');
  badge.textContent = tier.badge;
  badge.style.color = tier.color;
  badge.style.background = tier.bg;
  $('proficiencyTierDesc').textContent = tier.desc;
  renderSavedPatternsDrawer();

  const list = $('patternCardsList');
  list.replaceChildren();
  (mp.patterns || []).forEach((pat) => {
    const card = document.createElement('div');
    card.className = 'pattern-card';

    const titleRow = document.createElement('div');
    titleRow.style.cssText = 'display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;';
    const title = document.createElement('strong');
    title.style.fontSize = '0.96rem';
    title.textContent = pat.name;
    titleRow.append(title);

    const why = document.createElement('div');
    why.style.cssText = 'font-size:0.83rem;color:var(--ink-secondary);line-height:1.5;';
    why.textContent = `💡 為什麼挑這招給你：${pat.whyForYou}`;

    const cmpRow = document.createElement('div');
    cmpRow.className = 'pattern-compare-row';
    const weakBox = document.createElement('div');
    weakBox.className = 'pattern-box-weak';
    weakBox.innerHTML = '<div style="font-size:0.74rem;font-weight:700;color:var(--red-pen);margin-bottom:2px;">你這篇原本卡卡的原句</div>';
    const weakTxt = document.createElement('div');
    weakTxt.textContent = pat.yourWeakSentence || '（可直接填入自己的想法練習）';
    weakBox.appendChild(weakTxt);

    const modBox = document.createElement('div');
    modBox.className = 'pattern-box-model';
    const modLbl = hasModel
      ? '範文用這個句型這樣寫'
      : pat.fromThisEssay
        ? '本篇升級參考句（對照你這題的主題）'
        : '通用句型示範句（任何題目都能套用）';
    modBox.innerHTML = `<div style="font-size:0.74rem;font-weight:700;color:var(--accent-teal);margin-bottom:2px;">${modLbl}</div>`;
    const modTxt = document.createElement('div');
    modTxt.textContent = pat.modelSentence;
    modBox.appendChild(modTxt);
    cmpRow.append(weakBox, modBox);

    const builder = document.createElement('div');
    builder.className = 'pattern-builder';
    const bHead = document.createElement('div');
    bHead.style.cssText = 'display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;';
    const bLabel = document.createElement('span');
    bLabel.style.cssText = 'font-size:0.8rem;font-weight:700;color:#854d0e;';
    bLabel.textContent = '✏️ 輪到你照樣造句（把你自己的想法填進空格，馬上拼出高分句）：';
    const fillSampleBtn = document.createElement('button');
    fillSampleBtn.type = 'button';
    fillSampleBtn.className = 'btn btn-sm btn-ghost';
    fillSampleBtn.textContent = '✨ 填入示範靈感';
    bHead.append(bLabel, fillSampleBtn);

    const drafts = (state.patternDrafts[exam.id] = state.patternDrafts[exam.id] || {});
    const draft = (drafts[pat.id] = drafts[pat.id] || {});
    const slotsWrap = document.createElement('div');
    slotsWrap.className = 'pattern-slots-wrap';
    const preview = document.createElement('div');
    preview.className = 'pattern-preview-line';

    const updatePreview = () => {
      const assembled = assemblePatternSentence(pat, draft);
      preview.textContent = `👉 你的成品句：${assembled}`;
    };

    const slotInputs = [];
    (pat.templateParts || []).forEach((part) => {
      if (part.type === 'fixed') {
        const sp = document.createElement('span');
        sp.style.fontWeight = '600';
        sp.textContent = part.text;
        slotsWrap.appendChild(sp);
      } else {
        const inp = document.createElement('input');
        inp.type = 'text';
        inp.className = 'pattern-slot-input';
        inp.placeholder = part.label || part.placeholder || '填入英文';
        inp.value = draft[part.key] || '';
        inp.addEventListener('input', () => {
          draft[part.key] = inp.value;
          updatePreview();
        });
        slotInputs.push({ key: part.key, el: inp });
        slotsWrap.appendChild(inp);
      }
    });

    fillSampleBtn.addEventListener('click', () => {
      slotInputs.forEach(({ key, el }) => {
        const val = (pat.sampleAnswers && pat.sampleAnswers[key]) || el.placeholder;
        draft[key] = val;
        el.value = val;
      });
      updatePreview();
    });

    updatePreview();

    const actRow = document.createElement('div');
    actRow.style.cssText = 'display:flex;align-items:center;gap:8px;flex-wrap:wrap;';

    const checkBtn = document.createElement('button');
    checkBtn.type = 'button';
    checkBtn.className = 'btn btn-accent btn-sm';
    checkBtn.textContent = '✅ 讓你的 AI 驗收這句';

    const copyBtn = document.createElement('button');
    copyBtn.type = 'button';
    copyBtn.className = 'btn btn-action';
    copyBtn.textContent = '📋 複製成品句';
    copyBtn.addEventListener('click', () => {
      const s = assemblePatternSentence(pat, draft);
      const ok = copyTextSyncFallback(s);
      showToast(ok ? '已複製你造好的句子！' : '已選取句子，請按複製');
    });

    const saveBtn = document.createElement('button');
    saveBtn.type = 'button';
    saveBtn.className = 'btn btn-action';
    saveBtn.textContent = '⭐ 存進句型本';
    saveBtn.addEventListener('click', () => {
      const s = assemblePatternSentence(pat, draft);
      if (!state.savedPatterns.some((x) => x.sentence === s)) {
        state.savedPatterns.unshift({ name: pat.name, sentence: s, createdAt: new Date().toISOString().slice(0, 10) });
        savePatternsStore();
        renderSavedPatternsDrawer();
      }
      showToast('⭐ 已收進你的萬用句型本！');
    });

    const replyBox = document.createElement('div');
    replyBox.className = 'pattern-ai-reply';
    replyBox.style.cssText = 'display:none;flex-direction:column;gap:8px;';

    const pasteWrap = document.createElement('div');
    pasteWrap.style.cssText = 'display:none;flex-direction:column;gap:7px;margin-top:8px;padding:10px 12px;border-radius:9px;background:#fffafa;border:1.5px solid var(--red-pen-border);';
    const pasteHead = document.createElement('div');
    pasteHead.style.cssText = 'display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;';
    const pasteTitle = document.createElement('strong');
    pasteTitle.style.cssText = 'font-size:0.81rem;color:var(--red-pen);';
    pasteTitle.textContent = '② 把 AI 驗收回覆貼回這裡，看這句哪裡還不夠好';
    const pasteLinks = document.createElement('div');
    pasteLinks.style.cssText = 'display:flex;gap:6px;flex-wrap:wrap;';
    pasteLinks.innerHTML =
      '<a href="https://gemini.google.com/app" target="_blank" rel="noopener" class="btn btn-sm" style="text-decoration:none;">開 Gemini ↗</a>' +
      '<a href="https://chatgpt.com/" target="_blank" rel="noopener" class="btn btn-sm" style="text-decoration:none;">開 ChatGPT ↗</a>';
    pasteHead.append(pasteTitle, pasteLinks);

    const pasteCopyHint = document.createElement('div');
    pasteCopyHint.style.cssText = 'font-size:0.75rem;font-weight:600;color:#0f766e;';

    const pasteArea = document.createElement('textarea');
    pasteArea.rows = 3;
    pasteArea.style.cssText = 'width:100%;padding:7px 9px;border-radius:8px;border:1px solid var(--border-strong);font-size:0.8rem;font-family:var(--font-mono);background:#fff;';
    pasteArea.placeholder = '把 Gemini / ChatGPT / Claude 回覆的這句驗收診斷（含尾端 JSON 或純文字）貼在這裡…';

    const pasteFoot = document.createElement('div');
    pasteFoot.style.cssText = 'display:flex;justify-content:flex-end;gap:6px;';
    const applyCheckBtn = document.createElement('button');
    applyCheckBtn.type = 'button';
    applyCheckBtn.className = 'btn btn-sm btn-red';
    applyCheckBtn.textContent = '✨ 展開這句的診斷與升級';
    pasteFoot.appendChild(applyCheckBtn);
    pasteWrap.append(pasteHead, pasteCopyHint, pasteArea, pasteFoot);

    const renderPatternReview = (reviewData) => {
      replyBox.replaceChildren();
      if (!reviewData) {
        replyBox.style.display = 'none';
        return;
      }
      replyBox.style.display = 'flex';
      if (typeof reviewData === 'string') {
        const p = document.createElement('div');
        p.style.cssText = 'white-space:pre-wrap;line-height:1.55;';
        p.textContent = reviewData;
        replyBox.appendChild(p);
        return;
      }
      const head = document.createElement('div');
      head.style.cssText = 'display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;';
      const badgeEl = document.createElement('strong');
      badgeEl.style.cssText = 'color:var(--accent-teal);font-size:0.86rem;';
      badgeEl.textContent = reviewData.verdict || '🔍 練習句診斷結果';
      head.appendChild(badgeEl);
      replyBox.appendChild(head);

      if (reviewData.studentSentence || reviewData.polishedSentence) {
        const diffBox = document.createElement('div');
        diffBox.style.cssText = 'display:flex;flex-direction:column;gap:5px;padding:8px 10px;border-radius:8px;background:#fff;border:1px solid var(--border-hair);font-size:0.83rem;';
        if (reviewData.studentSentence) {
          const beforeRow = document.createElement('div');
          beforeRow.innerHTML = '<span style="font-size:0.72rem;font-weight:700;color:var(--red-pen);margin-right:6px;">你原本的練習句</span>';
          beforeRow.appendChild(document.createTextNode(reviewData.studentSentence));
          diffBox.appendChild(beforeRow);
        }
        if (reviewData.polishedSentence) {
          const afterRow = document.createElement('div');
          afterRow.style.color = '#0f766e';
          afterRow.style.fontWeight = '600';
          afterRow.innerHTML = '<span style="font-size:0.72rem;font-weight:700;color:var(--accent-teal);margin-right:6px;">精修升級版</span>';
          afterRow.appendChild(document.createTextNode(reviewData.polishedSentence));
          diffBox.appendChild(afterRow);
        }
        replyBox.appendChild(diffBox);
      }

      if (Array.isArray(reviewData.weaknesses) && reviewData.weaknesses.length > 0) {
        const wkTitle = document.createElement('div');
        wkTitle.style.cssText = 'font-size:0.78rem;font-weight:700;color:var(--red-pen);';
        wkTitle.textContent = '🔍 為什麼這句還不夠好／可以更好：';
        const ul = document.createElement('ul');
        ul.style.cssText = 'margin:2px 0 0;padding-left:18px;font-size:0.82rem;line-height:1.55;color:var(--ink-primary);';
        reviewData.weaknesses.forEach((w) => {
          const li = document.createElement('li');
          li.textContent = w;
          ul.appendChild(li);
        });
        replyBox.append(wkTitle, ul);
      }

      if (reviewData.whyBetter) {
        const wb = document.createElement('div');
        wb.style.cssText = 'font-size:0.81rem;color:var(--ink-secondary);line-height:1.5;';
        wb.textContent = `💡 精修亮點：${reviewData.whyBetter}`;
        replyBox.appendChild(wb);
      }

      if (reviewData.polishedSentence) {
        const rowBtns = document.createElement('div');
        rowBtns.style.cssText = 'display:flex;gap:8px;flex-wrap:wrap;margin-top:2px;';
        const savePolishedBtn = document.createElement('button');
        savePolishedBtn.type = 'button';
        savePolishedBtn.className = 'btn btn-sm btn-accent';
        savePolishedBtn.textContent = '⭐ 存精修版進句型本';
        savePolishedBtn.addEventListener('click', () => {
          if (!state.savedPatterns.some((x) => x.sentence === reviewData.polishedSentence)) {
            state.savedPatterns.unshift({ name: `${pat.name}（精修）`, sentence: reviewData.polishedSentence, createdAt: new Date().toISOString().slice(0, 10) });
            savePatternsStore();
            renderSavedPatternsDrawer();
          }
          showToast('⭐ 已把精修版存進萬用句型本！');
        });
        rowBtns.appendChild(savePolishedBtn);
        replyBox.appendChild(rowBtns);
      }
    };

    const existingReview = exam.patternReviews?.[pat.id];
    if (existingReview) renderPatternReview(existingReview);

    applyCheckBtn.addEventListener('click', () => {
      const raw = pasteArea.value.trim();
      if (!raw) {
        showToast('請先把 AI 的驗收回覆貼進上方框！');
        return;
      }
      if (raw.includes('你是親切但精準的英文造句教練')) {
        showToast('⚠️ 這裡貼到的是指令本身，請貼 AI 給你的回覆喔！');
        return;
      }
      let savedReview = raw;
      try {
        const parsed = extractAnyJsonFromText(raw);
        if (parsed && (parsed.verdict || parsed.polishedSentence || Array.isArray(parsed.weaknesses))) {
          savedReview = parsed;
        }
      } catch {}
      exam.patternReviews = exam.patternReviews || {};
      exam.patternReviews[pat.id] = savedReview;
      saveState();
      renderPatternReview(savedReview);
      pasteArea.value = '';
      pasteWrap.style.display = 'none';
      showToast('✅ 已展開這句練習句的診斷分析！');
    });

    checkBtn.addEventListener('click', async () => {
      const missing = slotInputs.some(({ key }) => !(draft[key] || '').trim());
      if (missing) {
        showToast('請先把空格填滿（或點右上角「填入示範靈感」試試）！');
        return;
      }
      const built = assemblePatternSentence(pat, draft);
      const prompt = buildPatternCheckPrompt(exam, pat, built, state.lang);
      if (!state.extBridge.connected && (state.settings.provider === 'bridge' || !state.settings.apiKey)) {
        const ok = copyTextSyncFallback(prompt);
        pasteWrap.style.display = 'flex';
        pasteCopyHint.textContent = ok
          ? `✅ 已複製驗收指令（針對「${built}」），貼給你的 AI 後把回覆貼回下方框即可看這句哪裡還不夠好！`
          : '⚠️ 無法自動複製，請改用 HTTPS 正式站或手動複製成品句。';
        showToast('📋 已複製造句驗收指令！貼給你的 AI 再貼回下方看診斷');
        return;
      }
      checkBtn.disabled = true;
      checkBtn.textContent = '⏳ AI 驗收中…';
      try {
        const aiText = await callUserAI({ promptText: prompt });
        let savedReview = aiText;
        try {
          const parsed = extractAnyJsonFromText(aiText);
          if (parsed && (parsed.verdict || parsed.polishedSentence || Array.isArray(parsed.weaknesses))) savedReview = parsed;
        } catch {}
        exam.patternReviews = exam.patternReviews || {};
        exam.patternReviews[pat.id] = savedReview;
        saveState();
        renderPatternReview(savedReview);
      } catch (err) {
        renderPatternReview(`⚠️ ${tr(err.message)}`);
      } finally {
        checkBtn.disabled = false;
        checkBtn.textContent = '✅ 讓你的 AI 驗收這句';
      }
    });

    actRow.append(checkBtn, copyBtn, saveBtn);
    builder.append(bHead, slotsWrap, preview, actRow, pasteWrap, replyBox);
    card.append(titleRow, why, cmpRow, builder);
    list.appendChild(card);
  });
}

function renderPracticeTab(exam) {
  const qs = getDefaultPracticeQuestions(exam);
  const hasQuiz = qs.length > 0;
  $('practiceTabCount').textContent = hasQuiz ? `${qs.length}` : (getT().badgePending || '待生成');
  $('practiceSubhead').textContent = `針對 #${exam.number}（${exam.studentName || '本篇考卷'}）抓出來的紅筆盲點量身設計，做完立刻核對！`;

  if ($('practiceAiDrawer')) $('practiceAiDrawer').style.display = hasQuiz ? 'none' : 'flex';
  if ($('closePracticeAiDrawerBtn')) $('closePracticeAiDrawerBtn').style.display = hasQuiz ? 'inline-flex' : 'none';
  if ($('reopenPracticeFlowBtn')) $('reopenPracticeFlowBtn').style.display = hasQuiz ? 'inline-flex' : 'none';
  if ($('resetPracticeBtn')) $('resetPracticeBtn').style.display = hasQuiz ? 'inline-flex' : 'none';
  if ($('practiceSubmitRow')) $('practiceSubmitRow').style.display = hasQuiz ? 'flex' : 'none';

  const ansMap = (state.practiceAnswers[exam.id] = state.practiceAnswers[exam.id] || {});
  const isChecked = Boolean(state.practiceChecked[exam.id]);

  const list = $('practiceList');
  list.replaceChildren();
  if (!hasQuiz) {
    if ($('practiceScoreBadge')) $('practiceScoreBadge').style.display = 'none';
    return;
  }

  let rightCount = 0;
  qs.forEach((q, qi) => {
    const picked = ansMap[qi];
    const hasAnswer = q.options?.[q.answerIndex] !== undefined;
    const isRight = isChecked && hasAnswer && picked === q.answerIndex;
    const isWrong = isChecked && hasAnswer && picked !== q.answerIndex;
    if (isRight) rightCount++;

    const card = document.createElement('div');
    card.className = 'practice-q' + (isRight ? ' correct' : isWrong ? ' wrong' : '');

    const head = document.createElement('div');
    head.style.cssText = 'display:flex;align-items:center;gap:8px;flex-wrap:wrap;';
    const badge = document.createElement('span');
    badge.className = 'num-badge ' + (isRight ? 'teal' : 'red');
    badge.textContent = `Q${qi + 1}`;
    const focus = document.createElement('span');
    focus.className = 'short-tag teal';
    focus.textContent = q.focus || tr('文法重點');
    markOwnText(focus, exam, q.focus);
    head.append(badge, focus);

    const prompt = document.createElement('div');
    prompt.style.cssText = 'font-size:0.93rem;font-weight:600;line-height:1.6;color:var(--ink-primary);';
    prompt.textContent = q.prompt;
    markOwnText(prompt, exam, q.prompt);

    const opts = document.createElement('div');
    opts.className = 'practice-opts';
    (q.options || []).forEach((optText, oi) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      let cls = 'practice-opt-btn';
      if (isChecked) {
        if (oi === q.answerIndex) cls += ' is-right';
        else if (picked === oi) cls += hasAnswer ? ' is-wrong' : ' selected';
      } else if (picked === oi) {
        cls += ' selected';
      }
      btn.className = cls;
      btn.textContent = `${String.fromCharCode(65 + oi)}. ${optText}`;
      markOwnText(btn, exam, optText);
      btn.addEventListener('click', () => {
        if (state.practiceChecked[exam.id]) return;
        ansMap[qi] = oi;
        renderPracticeTab(exam);
      });
      opts.appendChild(btn);
    });

    card.append(head, prompt, opts);

    if (isChecked) {
      const exp = document.createElement('div');
      exp.style.cssText = 'font-size:0.84rem;line-height:1.55;padding:8px 10px;border-radius:8px;background:#ffffff;border:1px solid var(--border-hair);';
      const prefix = document.createTextNode(!hasAnswer ? tr('這題沒有附答案，不計分。') : isRight ? tr('✅ 答對了！') : trFmt('❌ 正確答案是 {0}。', String.fromCharCode(65 + q.answerIndex)));
      const expBody = document.createElement('span');
      expBody.textContent = q.explain || '';
      markOwnText(expBody, exam, q.explain);
      exp.append(prefix, state.lang === 'en' || state.lang === 'ko' ? ' ' : '', expBody);
      card.appendChild(exp);
    }

    list.appendChild(card);
  });

  const scoreBadge = $('practiceScoreBadge');
  const scored = qs.filter((q) => q.options?.[q.answerIndex] !== undefined).length;
  if (isChecked && scored > 0) {
    scoreBadge.style.display = 'inline-block';
    scoreBadge.textContent = `答對 ${rightCount} / ${scored} 題`;
  } else {
    scoreBadge.style.display = 'none';
  }
}

function renderCommentTab(exam) {
  document.querySelectorAll('[data-comment-tone]').forEach((b) => {
    b.classList.toggle('active', b.dataset.commentTone === state.commentTone);
  });
  $('commentEditor').value = getComment(exam);

  const chips = $('commentActionChips');
  chips.replaceChildren();
  const title = document.createElement('strong');
  title.textContent = getT().commentActionTitle || '📌 建議追蹤目標：';
  chips.appendChild(title);
  const weakCats = [...new Set((exam.result?.issues || []).map((i) => i.category).filter(Boolean))].slice(0, 4);
  if (weakCats.length === 0) {
    const s = document.createElement('span');
    s.textContent = '基礎穩固，可專攻右欄進階表達！';
    chips.appendChild(s);
  } else {
    weakCats.forEach((c) => {
      const s = document.createElement('span');
      s.style.cssText = 'padding:2px 8px;border-radius:999px;background:#fff;border:1px solid #e5d199;font-size:0.78rem;';
      s.textContent = c;
      markOwnText(s, exam, c);
      chips.appendChild(s);
    });
  }
}

// --- Render All ---
function renderAll() {
  const exam = getActiveExam();
  if (!exam) return;

  applyRoleModeUI();
  applyDeskTabUI();
  updateAiBadge();
  const pack = resolvePack(state.activePackId);
  const t = getT();
  $('activePackLabel').textContent = (t.packShort && t.packShort[pack.id]) || pack.shortName;

  renderBatchPills();
  renderBenchmarkSwitchBar(exam);
  renderGsatStarterMap($('deskGsatMap'), exam.packId || state.activePackId);
  renderReport(exam);
  renderEssayIssueChips(exam);
  syncOcrEditor(exam);
  syncPasteDrafts(exam);
  renderComparison(exam);
  renderModelsTab(exam);
  renderPracticeTab(exam);
  renderCommentTab(exam);
  renderHistory();
  renderChatLog(exam);
  if (state.activeDeskTab === 'analysis') resizeAndRedrawCanvas();
}

function renderBatchPills() {
  const container = $('examPills');
  container.replaceChildren();
  state.exams.forEach((ex) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'exam-pill' + (ex.id === state.activeExamId ? ' active' : '');
    const num = document.createElement('span');
    num.className = 'num';
    num.textContent = `#${ex.number}`;
    const name = document.createElement('span');
    name.textContent = ex.studentName || '未命名';
    const sc = document.createElement('span');
    sc.className = 'mini-score';
    sc.textContent = `${ex.result.score}/${ex.result.maxScore}`;
    btn.append(num, name, sc);
    btn.addEventListener('click', () => {
      state.activeExamId = ex.id;
      state.autoSampleId = null;
      state.activePackId = ex.packId;
      state.selectedKeyId = null;
      renderAll();
    });
    container.appendChild(btn);
  });
}

// Opens the sample for the first exam of the current language, for people who have not picked one.
// With addMissing off (after a delete) it only picks from the samples still in the list.
function openDefaultSample(addMissing = true) {
  const sets = (LOCALE_CARD_ORDER[state.lang] || LOCALE_CARD_ORDER['zh-TW']).map((id) => getBenchmarkSetsForPack(id)[0]);
  const stored = (set) => state.exams.find((e) => getBenchmarkSetForExam(e) === set);
  let exam = addMissing ? stored(sets[0]) : sets.map(stored).find(Boolean) || state.exams[0];
  if (!exam) {
    exam = structuredClone(sets[0].tiers.mid);
    state.exams.push(exam);
  }
  state.activeExamId = exam.id;
  state.activePackId = exam.packId;
  state.selectedKeyId = null;
  state.expandedGrammarIds.clear();
  state.showOriginalPhoto = false;
  state.autoSampleId = exam.id;
}

// --- Proofreading box: a draft always belongs to the essay it was opened on ---
const ocrEdit = { examId: null, startText: '', drafts: new Map() };

function showOcrEditor(examId, text) {
  ocrEdit.examId = examId;
  $('ocrEditorBox').style.display = examId ? 'block' : 'none';
  $('editOcrBtn').classList.toggle('active', Boolean(examId));
  if (examId) $('ocrEditorTextarea').value = text;
}

function showExamPhoto() {
  $('examPhotoPreview').style.display = 'block';
  $('togglePhotoBtn').classList.add('active');
}

function discardOcrDraft(examId) {
  ocrEdit.drafts.delete(examId);
  if (ocrEdit.examId === examId) showOcrEditor(null);
}

// When another essay is shown, put the unsaved draft aside and bring back that essay's own draft, if any.
function syncOcrEditor(exam) {
  if (ocrEdit.examId === exam.id) return;
  if (ocrEdit.examId) {
    const text = $('ocrEditorTextarea').value;
    if (text !== ocrEdit.startText) ocrEdit.drafts.set(ocrEdit.examId, { text, startText: ocrEdit.startText });
    else ocrEdit.drafts.delete(ocrEdit.examId);
    showOcrEditor(null);
  }
  const draft = ocrEdit.drafts.get(exam.id);
  if (draft) {
    ocrEdit.startText = draft.startText;
    showOcrEditor(exam.id, draft.text);
    if (exam.imageDataUrl) showExamPhoto();
  }
}

// Same content, whatever the order of the keys; empty fields count as missing.
function sameContent(a, b) {
  const tidy = (k, v) =>
    isPlainObject(v)
      ? Object.fromEntries(Object.entries(v).filter(([, x]) => x != null && !(Array.isArray(x) && x.length === 0)).sort(([x], [y]) => (x < y ? -1 : 1)))
      : v;
  return JSON.stringify(a, tidy) === JSON.stringify(b, tidy);
}

// What the user changed on any level of a sample: the feedback, and the rest of the level (text, pen marks, name...).
function collectSampleEdits(exam) {
  const { sampleComments, sampleLevels, commentsByTone, ...level } = exam;
  const levels = { ...sampleLevels };
  const comments = { ...sampleComments };
  const { commentsByTone: _, ...untouched } = Object.values(getBenchmarkSetForExam(exam).tiers).find((t) => t.id === exam.id) || {};
  if (sameContent(level, untouched)) delete levels[exam.id];
  else levels[exam.id] = level;
  if (commentsByTone && Object.keys(commentsByTone).length > 0) comments[exam.id] = commentsByTone;
  return { levels, comments };
}

// One level of a sample with the user's changes put back; changes on the other levels are carried along.
function buildSample(tier, { levels, comments }) {
  const { [tier.id]: own, ...others } = levels;
  const exam = structuredClone(own || tier);
  if (Object.keys(others).length > 0) exam.sampleLevels = others;
  if (Object.keys(comments).length > 0) exam.sampleComments = comments;
  if (comments[tier.id]) exam.commentsByTone = structuredClone(comments[tier.id]);
  return exam;
}

// Puts the built-in samples back as they were. The user's own essays are never touched.
function resetSamples() {
  const isSample = (e) => Boolean(getBenchmarkSetForExam(e));
  state.exams.filter(isSample).forEach(discardSampleDrafts);
  state.exams = [...state.exams.filter((e) => !isSample(e)), ...structuredClone(DEMO_EXAMS)];
  openDefaultSample();
  saveState();
  renderAll();
  showToast('已恢復內建範例，自己的作文都還在');
}

function selectBenchmarkExam(groupId, tierKey = 'mid', silent = false) {
  const set = getBenchmarkSetByGroupId(groupId);
  if (!set) return;
  const target = set.tiers[tierKey] || set.tiers.mid || set.tiers.high;
  let chosen = structuredClone(target);
  const existingIdx = state.exams.findIndex((e) => getBenchmarkSetForExam(e) === set);
  if (existingIdx >= 0) {
    chosen = buildSample(target, collectSampleEdits(state.exams[existingIdx]));
    state.exams[existingIdx] = chosen;
  } else {
    state.exams.push(chosen);
  }
  state.activeExamId = chosen.id;
  state.activePackId = chosen.packId;
  state.autoSampleId = null;
  state.selectedKeyId = null;
  state.expandedGrammarIds.clear();
  state.showOriginalPhoto = false;
  saveState();
  if (!silent) {
    renderAll();
    showToast(trFmt('已切換：{0}・{1}', tr(set.shortLabel), tr(chosen.tierLabel)));
  }
}

// --- Boxes for pasting AI replies and model essays: what is typed stays with its own essay until applied ---
const PASTE_FIELDS = ['modelJsonInput', 'modelTitleInput', 'modelTextInput', 'practiceJsonInput'];
const pasteEdit = { examId: null, drafts: new Map() };

function showPasteDraft(draft) {
  PASTE_FIELDS.forEach((id) => { $(id).value = draft?.[id] || ''; });
  state.modelPhotoDataUrl = draft?.photo || null;
  $('modelPhotoStatus').style.display = draft?.photo ? 'block' : 'none';
  if (draft?.photo) $('modelPhotoStatus').textContent = draft.photoNote;
  ['modelJsonStatus', 'practiceJsonStatus', 'modelPromptPreviewWrap', 'practicePromptPreviewWrap'].forEach((id) => {
    $(id).style.display = 'none';
  });
}

function syncPasteDrafts(exam) {
  if (pasteEdit.examId === exam.id) return;
  if (pasteEdit.examId) {
    const draft = Object.fromEntries(PASTE_FIELDS.map((id) => [id, $(id).value]));
    draft.photo = state.modelPhotoDataUrl;
    if (draft.photo) draft.photoNote = $('modelPhotoStatus').textContent;
    if (Object.values(draft).some(Boolean)) pasteEdit.drafts.set(pasteEdit.examId, draft);
    else pasteEdit.drafts.delete(pasteEdit.examId);
  }
  pasteEdit.examId = exam.id;
  state.expandedGrammarIds.clear();
  state.revealedQuizIds.clear();
  state.activeInlineAskId = null;
  showPasteDraft(pasteEdit.drafts.get(exam.id));
}

function discardDrafts(examId) {
  discardOcrDraft(examId);
  pasteEdit.drafts.delete(examId);
  if (pasteEdit.examId === examId) {
    pasteEdit.examId = null;
    showPasteDraft(null);
  }
}

// A sample is one record with several levels, so drop the drafts of every level.
function discardSampleDrafts(exam) {
  Object.values(getBenchmarkSetForExam(exam)?.tiers || {}).forEach((t) => discardDrafts(t.id));
}

function renderBenchmarkSwitchBar(exam) {
  const bar = $('benchmarkSwitchBar');
  if (!bar) return;
  const set = getBenchmarkSetForExam(exam);
  if (!set) {
    bar.style.display = 'none';
    bar.replaceChildren();
    return;
  }
  bar.style.display = 'flex';
  bar.replaceChildren();

  const left = document.createElement('div');
  left.className = 'bench-group';
  const k1 = document.createElement('span');
  k1.className = 'bench-kicker';
  k1.textContent = tr('範例題目');
  left.appendChild(k1);

  const packSets = getBenchmarkSetsForPack(set.packId);
  packSets.forEach((ps) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `bench-topic-btn${ps.groupId === set.groupId ? ' active' : ''}`;
    btn.textContent = tr(ps.shortLabel);
    btn.addEventListener('click', () => selectBenchmarkExam(ps.groupId, exam.tier || 'mid'));
    left.appendChild(btn);
  });

  const right = document.createElement('div');
  right.className = 'bench-group';
  const k2 = document.createElement('span');
  k2.className = 'bench-kicker';
  k2.textContent = tr('同題三階比較');
  right.appendChild(k2);

  const activeTier = exam.tier || (Object.entries(set.tiers).find(([, v]) => v.id === exam.id)?.[0] || 'mid');
  [
    { key: 'high', icon: '🟢', cls: 'tier-high' },
    { key: 'mid', icon: '🟡', cls: 'tier-mid' },
    { key: 'low', icon: '🔴', cls: 'tier-low' }
  ].forEach(({ key, icon, cls }) => {
    const tObj = set.tiers[key];
    if (!tObj) return;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `bench-tier-btn ${cls}${activeTier === key ? ' active' : ''}`;
    btn.dataset.benchTier = key;
    btn.textContent = `${icon} ${tr(tObj.tierLabel)}`;
    btn.addEventListener('click', () => selectBenchmarkExam(set.groupId, key));
    right.appendChild(btn);
  });

  bar.append(left, right);

  const wanted = resolvePack(state.activePackId);
  if (wanted.id !== resolvePack(set.packId).id && getBenchmarkSetsForPack(wanted.id).length === 0) {
    const short = (p) => getT().packShort?.[p.id] || p.shortName;
    const note = document.createElement('div');
    note.style.cssText = 'flex-basis:100%;font-size:0.8rem;color:var(--ink-secondary);';
    note.textContent = trFmt('「{0}」還沒有專屬範例，先用「{1}」示範批改方式。', short(wanted), short(resolvePack(set.packId)));
    bar.appendChild(note);
  }
}

function renderPromptBankList(packId) {
  const bank = PROMPT_BANK[packId] || PROMPT_BANK['gsat-en'];
  document.querySelectorAll('#promptBankTabs [data-pb-pack]').forEach((b) => {
    b.classList.toggle('active', b.dataset.pbPack === packId);
  });
  const notice = $('promptBankNotice');
  if (notice) notice.textContent = bank.notice || '';
  const list = $('promptBankList');
  if (!list) return;
  list.replaceChildren();

  (bank.prompts || []).forEach((item) => {
    const card = document.createElement('div');
    card.className = 'prompt-bank-card';

    const head = document.createElement('div');
    head.className = 'prompt-bank-head';
    const title = document.createElement('strong');
    title.style.fontSize = '0.9rem';
    title.textContent = item.title;
    const badge = document.createElement('span');
    badge.className = 'prompt-bank-badge';
    badge.textContent = item.year;
    head.append(title, badge);

    const body = document.createElement('div');
    body.className = 'prompt-bank-body';
    body.textContent = item.prompt;

    const actions = document.createElement('div');
    actions.className = 'prompt-bank-actions';

    if (item.benchmarkGroupId) {
      const sampleBtn = document.createElement('button');
      sampleBtn.type = 'button';
      sampleBtn.className = 'btn btn-sm';
      sampleBtn.style.fontWeight = '700';
      sampleBtn.textContent = '👀 看高／中／低三階示範';
      sampleBtn.addEventListener('click', () => {
        $('promptBankDialog')?.close();
        if (state.view !== 'desk') enterDesk(packId, false, true);
        selectBenchmarkExam(item.benchmarkGroupId, 'mid');
      });
      actions.appendChild(sampleBtn);
    }

    const writeBtn = document.createElement('button');
    writeBtn.type = 'button';
    writeBtn.className = 'btn btn-sm btn-accent';
    writeBtn.textContent = '✍️ 用這題開寫';
    writeBtn.addEventListener('click', () => {
      $('promptBankDialog')?.close();
      if (typeof window.openIntakeDialogForPack === 'function') {
        window.openIntakeDialogForPack(packId, tr(item.prompt));
      }
    });
    actions.appendChild(writeBtn);

    card.append(head, body, actions);
    list.appendChild(card);
  });
}

function openPromptBankModal(initialPackId = null) {
  const activeId = resolvePack(state.activePackId).id;
  const bankId = activeId === 'toefl-en' ? 'toefl-2026' : activeId;
  const pid = PROMPT_BANK[initialPackId]
    ? initialPackId
    : PROMPT_BANK[bankId]
      ? bankId
      : 'gsat-en';
  renderPromptBankList(pid);
  safeShowModal($('promptBankDialog'));
}

function renderReport(exam) {
  const pack = resolvePack(exam.packId);
  const t = getT();
  const isSample = Boolean(getBenchmarkSetForExam(exam));
  $('activeExamNum').textContent = `#${exam.number}`;
  $('studentNameInput').value = localizeExam(exam).studentName || '';
  $('reportPackBadge').textContent = (t.packShort && t.packShort[pack.id]) || pack.name;
  $('reportWordCount').textContent = `${countWords(exam.result.originalText)} words · ${exam.createdAt}`;
  const promptEl = $('reportPromptText');
  promptEl.replaceChildren();
  if (exam.examPrompt) {
    promptEl.appendChild(document.createTextNode(t.promptPrefix));
    const pSpan = document.createElement('span');
    pSpan.textContent = isSample ? tr(exam.examPrompt) : exam.examPrompt;
    markOwnText(pSpan, exam, exam.examPrompt);
    promptEl.appendChild(pSpan);
  } else {
    promptEl.textContent = t.freeWritingLabel;
  }

  $('scoreNum').textContent = exam.result.score;
  $('scoreMax').textContent = state.lang === 'zh-TW' ? `/ ${exam.result.maxScore} ${pack.unit}` : `/ ${exam.result.maxScore}`;
  $('scoreReason').textContent = exam.result.scoreReason || '';
  markOwnText($('scoreReason'), exam, exam.result.scoreReason);

  // Slim 1-Line Hard Checks + Rubric Button (No A-to-Z prose bloat!)
  const strip = $('officialRubricStrip');
  if (strip) {
    strip.replaceChildren();
    const hc = runDeterministicChecks(pack.id, exam.result.originalText || '', state.lang, exam.minWords ? { minWords: exam.minWords } : {});
    const pills = document.createElement('div');
    pills.className = 'hard-check-pills';
    hc.checks.forEach((c) => {
      const pill = document.createElement('span');
      pill.className = `hard-check-pill ${c.status}`;
      pill.title = c.detail;
      const icon = c.status === 'pass' ? '✓' : c.status === 'fail' ? '!' : c.status === 'warn' ? '⚠' : 'i';
      pill.textContent = `${icon} ${c.label}`;
      pills.appendChild(pill);
    });
    const viewRubricBtn = document.createElement('button');
    viewRubricBtn.type = 'button';
    viewRubricBtn.className = 'btn btn-sm btn-ghost';
    viewRubricBtn.style.cssText = 'color:var(--accent-teal);font-weight:700;height:26px;padding:0 8px;font-size:0.75rem;flex-shrink:0;';
    viewRubricBtn.textContent = t.viewRubricBtn;
    viewRubricBtn.addEventListener('click', () => openRubricFrameworkModal(pack.id));
    strip.append(pills, viewRubricBtn);
  }

  const dimGrid = $('dimGrid');
  dimGrid.replaceChildren();
  const dimNotesList = $('dimNotesList');
  if (dimNotesList) dimNotesList.replaceChildren();
  (exam.result.dimensions || []).forEach((d) => {
    const item = document.createElement('div');
    item.className = 'dim-item';
    const top = document.createElement('div');
    top.className = 'dim-top';
    const lbl = document.createElement('span');
    lbl.textContent = d.label;
    markOwnText(lbl, exam, d.label);
    const val = document.createElement('span');
    val.style.fontFamily = 'var(--font-mono)';
    val.textContent = `${d.score}/${d.max}`;
    top.append(lbl, val);

    const track = document.createElement('div');
    track.className = 'dim-bar-track';
    const fill = document.createElement('div');
    fill.className = 'dim-bar-fill';
    const pct = Math.max(0, Math.min(100, (Number(d.score) / Math.max(1, Number(d.max))) * 100));
    fill.style.width = `${pct}%`;
    track.appendChild(fill);

    item.append(top, track);
    dimGrid.appendChild(item);

    if (dimNotesList && d.note) {
      const nr = document.createElement('div');
      const strong = document.createElement('strong');
      strong.style.color = 'var(--ink-primary)';
      strong.textContent = `${d.label} (${d.score}/${d.max})${state.lang === 'en' || state.lang === 'ko' ? ': ' : '：'}`;
      markOwnText(strong, exam, d.label);
      const noteSpan = document.createElement('span');
      noteSpan.textContent = d.note;
      markOwnText(noteSpan, exam, d.note);
      nr.append(strong, noteSpan);
      dimNotesList.appendChild(nr);
    }
  });

  const improveList = $('improveList');
  improveList.replaceChildren();
  (exam.result.howToImprove || []).forEach((tip, i) => {
    const li = document.createElement('li');
    const idx = document.createElement('span');
    idx.className = 'improve-idx';
    idx.textContent = `0${i + 1}`;
    const txt = document.createElement('span');
    txt.textContent = tip;
    markOwnText(txt, exam, tip);
    li.append(idx, txt);
    improveList.appendChild(li);
  });
}

// Word-level LCS diff so ONLY actually changed words get red-pen / yellow marks!
function computeWordDiff(origStr, fixStr) {
  const a = (origStr || '').split(/(\s+)/).filter((t) => t.length > 0);
  const b = (fixStr || '').split(/(\s+)/).filter((t) => t.length > 0);
  const m = a.length;
  const n = b.length;
  const dp = Array.from({ length: m + 1 }, () => new Uint16Array(n + 1));
  for (let i = m - 1; i >= 0; i--) {
    for (let j = n - 1; j >= 0; j--) {
      if (a[i] === b[j]) dp[i][j] = dp[i + 1][j + 1] + 1;
      else dp[i][j] = Math.max(dp[i + 1][j], dp[i][j + 1]);
    }
  }
  const origTokens = [];
  const fixTokens = [];
  let i = 0;
  let j = 0;
  while (i < m && j < n) {
    if (a[i] === b[j]) {
      origTokens.push({ text: a[i], changed: false });
      fixTokens.push({ text: b[j], changed: false });
      i++;
      j++;
    } else if (dp[i + 1][j] >= dp[i][j + 1]) {
      origTokens.push({ text: a[i], changed: a[i].trim().length > 0 });
      i++;
    } else {
      fixTokens.push({ text: b[j], changed: b[j].trim().length > 0 });
      j++;
    }
  }
  while (i < m) {
    origTokens.push({ text: a[i], changed: a[i].trim().length > 0 });
    i++;
  }
  while (j < n) {
    fixTokens.push({ text: b[j], changed: b[j].trim().length > 0 });
    j++;
  }
  return { origTokens, fixTokens };
}

function buildCompactDiffPreview(origStr, fixStr) {
  const { origTokens, fixTokens } = computeWordDiff(origStr, fixStr);
  const changedOrig = origTokens.filter((t) => t.changed).map((t) => t.text).join(' / ');
  const changedFix = fixTokens.filter((t) => t.changed).map((t) => t.text).join(' / ');
  return {
    oldLabel: changedOrig || origStr,
    newLabel: changedFix || fixStr
  };
}

// Safely highlight exact substrings (supports BOTH Tier 1 red badges & Tier 2 teal badges simultaneously!)
function renderHighlightedText(container, text, ranges, onClickItem) {
  container.replaceChildren();
  if (!text) return;

  const matches = [];
  ranges.forEach((r, idx) => {
    if (!r.needle) return;
    const pos = text.indexOf(r.needle);
    if (pos !== -1) {
      matches.push({ start: pos, end: pos + r.needle.length, idx, data: r });
    }
  });
  // Sort by start position; on tie, prioritize basic issues over upgrades
  matches.sort((a, b) => a.start - b.start || (a.data.priority || 0) - (b.data.priority || 0));

  let cursor = 0;
  matches.forEach((m) => {
    if (m.start < cursor) return;
    if (m.start > cursor) {
      container.appendChild(document.createTextNode(text.slice(cursor, m.start)));
    }

    const wrap = document.createElement('span');
    wrap.className =
      'issue-span' +
      (m.data.kind === 'upgrade' ? ' upgrade-span' : '') +
      (m.data.selected ? ' selected' : '');
    wrap.tabIndex = 0;

    const badge = document.createElement('span');
    badge.className = `num-badge ${m.data.badgeColor || 'red'}`;
    badge.textContent = m.data.badgeText;
    wrap.appendChild(badge);

    // Teacher red-pen inline superscript gloss (e.g., "(少 s)") right above the error!
    if (m.data.gloss) {
      const gl = document.createElement('span');
      gl.className = 'pen-gloss';
      gl.textContent = `(${m.data.gloss})`;
      wrap.appendChild(gl);
    }

    if (m.data.tokens) {
      m.data.tokens.forEach((tok) => {
        if (tok.changed) {
          const inner = document.createElement('span');
          inner.className = m.data.wordClass;
          inner.textContent = tok.text;
          wrap.appendChild(inner);
        } else {
          wrap.appendChild(document.createTextNode(tok.text));
        }
      });
    } else {
      const inner = document.createElement('span');
      inner.className = m.data.wordClass;
      inner.textContent = text.slice(m.start, m.end);
      wrap.appendChild(inner);
    }

    wrap.addEventListener('click', () => onClickItem(m.data));
    wrap.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        onClickItem(m.data);
      }
    });
    container.appendChild(wrap);
    cursor = m.end;
  });
  if (cursor < text.length) {
    container.appendChild(document.createTextNode(text.slice(cursor)));
  }
}

function getActiveStyleObj(exam) {
  const rewrites = exam.result.styleRewrites || {};
  const styleId = state.rewriteStyleId;
  if (styleId === 'custom') {
    const customKey = `custom:${(state.customStyle || '').trim()}`;
    if (rewrites[customKey]) return { ready: true, entry: rewrites[customKey] };
    if (rewrites.custom) return { ready: true, entry: rewrites.custom };
    return { ready: false, entry: null };
  }
  if (rewrites[styleId]) return { ready: true, entry: rewrites[styleId] };
  if (styleId === 'exam' && exam.result.upgradedText) {
    return {
      ready: true,
      entry: { label: '考場高分範文', text: exam.result.upgradedText, highlights: exam.result.highlights || [] }
    };
  }
  return { ready: false, entry: null };
}

function focusGrammarItem(exam, keyId) {
  state.selectedKeyId = keyId;
  state.expandedGrammarIds.add(keyId);
  renderComparison(exam);
  const el = document.querySelector(`[data-grammar-id="${keyId}"]`);
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

function buildActiveLeftTextAndRanges(exam, diffs) {
  const issues = exam.result.issues || [];
  const upgrades = exam.result.upgrades || [];

  // Case 1: Advanced ON + Full Essay Style Rewrite (mode b)
  const t = getT();
  if (state.showAdvanced && state.upgradeMode === 'full') {
    const styleMeta = resolveStyleMeta(state.rewriteStyleId, state.customStyle);
    const activeStyle = getActiveStyleObj(exam);
    if (!activeStyle.ready) {
      return {
        title: `${t.paneFullStyle} (${styleMeta.shortLabel})`,
        text: `（本篇尚未生成【${styleMeta.shortLabel}】風格改寫。\n👉 請點上方青色按鈕「✨ 依此風格生成」，將使用你自己的 AI 立刻產出這篇風格！）`,
        ranges: [],
        highlights: []
      };
    }
    const hls = activeStyle.entry.highlights || [];
    return {
      title: `${t.paneFullStyle} (${activeStyle.entry.label || styleMeta.shortLabel})`,
      text: activeStyle.entry.text,
      ranges: hls.map((h, i) => ({
        needle: h.phrase,
        badgeText: `★${i + 1}`,
        badgeColor: 'yellow',
        wordClass: 'hl-yellow',
        selected: state.selectedKeyId === `hl-${i}`,
        kind: 'highlight',
        keyId: `hl-${i}`,
        priority: 2
      })),
      highlights: hls
    };
  }

  // Case 2: Basic only / Advanced sentences only / BOTH Basic + Advanced sentences (2 colors together!)
  let text = state.showBasic ? exam.result.minimalFixText || exam.result.originalText : exam.result.originalText;
  const ranges = [];

  if (state.showBasic) {
    issues.forEach((iss, i) => {
      ranges.push({
        needle: iss.fix,
        badgeText: `${i + 1}`,
        badgeColor: 'yellow',
        wordClass: 'fix-word',
        tokens: diffs[i].fixTokens,
        selected: state.selectedKeyId === `iss-${i}`,
        kind: 'issue',
        keyId: `iss-${i}`,
        priority: 1
      });
    });
  }

  if (state.showAdvanced && state.upgradeMode === 'sentences') {
    upgrades.forEach((up, i) => {
      if (up.original && up.upgraded && text.includes(up.original)) {
        text = text.replace(up.original, () => up.upgraded);
      }
      ranges.push({
        needle: up.upgraded,
        badgeText: `A${i + 1}`,
        badgeColor: 'teal',
        wordClass: 'upg-new',
        selected: state.selectedKeyId === `upg-${i}`,
        kind: 'upgrade',
        keyId: `upg-${i}`,
        priority: 2
      });
    });
  }

  const title = t.paneRevised;

  return { title, text, ranges, highlights: [] };
}

function renderComparison(exam) {
  // Sync tier switches & sub-bars
  $('toggleBasic').checked = state.showBasic;
  $('toggleAdvanced').checked = state.showAdvanced;
  $('basicPill').classList.toggle('on', state.showBasic);
  $('advancedPill').classList.toggle('on', state.showAdvanced);
  $('advancedSubbar').style.display = state.showAdvanced ? 'flex' : 'none';
  $('styleSelectWrap').style.display = state.showAdvanced && state.upgradeMode === 'full' ? 'inline-flex' : 'none';
  $('customStyleInput').style.display = state.rewriteStyleId === 'custom' ? 'inline-block' : 'none';

  document.querySelectorAll('[data-upgrade-mode]').forEach((b) => {
    b.classList.toggle('active', b.dataset.upgradeMode === state.upgradeMode);
  });

  const issues = exam.result.issues || [];
  const upgrades = exam.result.upgrades || [];
  const diffs = issues.map((iss) => computeWordDiff(iss.original, iss.fix));

  // Left Pane
  const leftModel = buildActiveLeftTextAndRanges(exam, diffs);
  $('leftPaneTitle').textContent = leftModel.title;
  renderHighlightedText($('modifiedProse'), leftModel.text, leftModel.ranges, (data) => {
    focusGrammarItem(exam, data.keyId);
  });

  // Right Pane: Original Text (supports RED basic + TEAL advanced simultaneously!)
  const isSample = Boolean(getBenchmarkSetForExam(exam));
  const rightRanges = [];
  if (state.showBasic) {
    issues.forEach((iss, i) => {
      rightRanges.push({
        needle: iss.original,
        badgeText: `${i + 1}`,
        badgeColor: 'red',
        gloss: state.selfQuizMode ? '' : (isSample ? tr(iss.shortTag || '') : iss.shortTag || ''),
        wordClass: 'err-word' + (state.selfQuizMode ? ' hint-only' : ''),
        tokens: diffs[i].origTokens,
        selected: state.selectedKeyId === `iss-${i}`,
        kind: 'issue',
        keyId: `iss-${i}`,
        priority: 1
      });
    });
  }
  if (state.showAdvanced) {
    upgrades.forEach((up, i) => {
      rightRanges.push({
        needle: up.original,
        badgeText: `A${i + 1}`,
        badgeColor: 'teal',
        wordClass: 'upg-orig',
        selected: state.selectedKeyId === `upg-${i}`,
        kind: 'upgrade',
        keyId: `upg-${i}`,
        priority: 2
      });
    });
  }

  renderHighlightedText($('originalProse'), exam.result.originalText, rightRanges, (data) => {
    focusGrammarItem(exam, data.keyId);
  });

  // Full Two-Tier Grammar & Upgrade Accordion below
  renderGrammarList(exam, leftModel.highlights);

  // Uploaded photo preview toggle
  const photoBtn = $('togglePhotoBtn');
  const photoImg = $('examPhotoPreview');
  if (exam.imageDataUrl) {
    photoBtn.style.display = 'inline-flex';
    photoImg.src = exam.imageDataUrl;
  } else {
    photoBtn.style.display = 'none';
    photoBtn.classList.remove('active');
    photoImg.style.display = 'none';
  }
}

function renderGrammarList(exam, styleHighlights = []) {
  const listEl = $('grammarList');
  listEl.replaceChildren();
  const issues = exam.result.issues || [];
  const upgrades = exam.result.upgrades || [];

  const t = getT();
  const basicCount = state.showBasic ? issues.length : 0;
  const advCount = state.showAdvanced
    ? state.upgradeMode === 'full'
      ? styleHighlights.length + upgrades.length
      : upgrades.length
    : 0;
  $('grammarCountBadge').textContent = t.grammarCountFmt(basicCount, advCount);

  if (!state.showBasic && !state.showAdvanced) {
    const empty = document.createElement('div');
    empty.style.cssText = 'padding:16px 18px;font-size:0.84rem;color:var(--ink-muted);';
    empty.textContent = t.grammarEmpty;
    listEl.appendChild(empty);
    return;
  }

  // --- SECTION 1: BASIC GRAMMAR ISSUES (🔴) ---
  if (state.showBasic) {
    const div1 = document.createElement('div');
    div1.className = 'grammar-group-divider basic';
    const d1Left = document.createElement('span');
    d1Left.textContent = t.grammarDivBasic(issues.length);
    div1.appendChild(d1Left);
    listEl.appendChild(div1);

    if (issues.length === 0) {
      const none = document.createElement('div');
      none.style.cssText = 'padding:10px 18px;font-size:0.84rem;color:var(--ink-secondary);';
      none.textContent = t.noIssuesFound;
      listEl.appendChild(none);
    }

    issues.forEach((iss, i) => {
      const keyId = `iss-${i}`;
      const isExpanded = state.expandedGrammarIds.has(keyId);
      const hideAns = state.selfQuizMode && !state.revealedQuizIds.has(keyId);
      const compact = buildCompactDiffPreview(iss.original, iss.fix);

      const row = document.createElement('div');
      row.className = 'grammar-item' + (isExpanded ? ' expanded' : '');
      row.dataset.grammarId = keyId;

      const summary = document.createElement('button');
      summary.type = 'button';
      summary.className = 'grammar-summary';

      const left = document.createElement('div');
      left.className = 'grammar-summary-left';

      const num = document.createElement('span');
      num.className = 'num-badge red';
      num.textContent = `${i + 1}`;

      const cat = document.createElement('span');
      cat.className = 'cat-chip';
      cat.textContent = iss.category || '文法必改';
      markOwnText(cat, exam, iss.category);
      left.append(num, cat);

      if (iss.shortTag) {
        const tag = document.createElement('span');
        tag.className = 'short-tag';
        tag.textContent = iss.shortTag;
        markOwnText(tag, exam, iss.shortTag);
        left.appendChild(tag);
      }

      const diff = document.createElement('span');
      diff.className = 'diff-line';
      const oldEl = document.createElement('span');
      oldEl.className = 'diff-old';
      oldEl.textContent = compact.oldLabel;
      diff.appendChild(oldEl);
      if (!hideAns) {
        const arr = document.createElement('span');
        arr.textContent = '→';
        const newEl = document.createElement('span');
        newEl.className = 'diff-new';
        newEl.textContent = compact.newLabel;
        diff.append(arr, newEl);
      } else {
        const mask = document.createElement('span');
        mask.style.cssText = 'font-size:0.78rem;color:var(--red-pen);';
        mask.textContent = '→（點開看自改提示）';
        diff.appendChild(mask);
      }
      left.appendChild(diff);

      const chev = document.createElement('span');
      chev.className = 'grammar-chevron';
      chev.textContent = isExpanded ? t.chevCollapse : t.chevGrammar;

      summary.append(left, chev);
      summary.addEventListener('click', () => {
        if (state.expandedGrammarIds.has(keyId)) state.expandedGrammarIds.delete(keyId);
        else state.expandedGrammarIds.add(keyId);
        state.selectedKeyId = keyId;
        renderComparison(exam);
      });

      const detail = document.createElement('div');
      detail.className = 'grammar-detail';

      if (hideAns) {
        const hint = document.createElement('div');
        hint.style.fontSize = '0.88rem';
        hint.appendChild(document.createTextNode(tr('💡 自改提示：')));
        const hintVal = document.createElement('span');
        hintVal.textContent = iss.hint || tr('想想這句的文法或用字可以怎麼修？');
        markOwnText(hintVal, exam, iss.hint);
        hint.appendChild(hintVal);
        const revealBtn = document.createElement('button');
        revealBtn.type = 'button';
        revealBtn.className = 'btn btn-sm btn-red';
        revealBtn.style.alignSelf = 'flex-start';
        revealBtn.textContent = '👀 揭曉文法解說與建議修法';
        revealBtn.addEventListener('click', () => {
          state.revealedQuizIds.add(keyId);
          renderComparison(exam);
        });
        detail.append(hint, revealBtn);
      } else {
        const fullDiff = document.createElement('div');
        fullDiff.className = 'diff-line';
        const fOld = document.createElement('span');
        fOld.className = 'diff-old';
        fOld.textContent = iss.original;
        const fArr = document.createElement('span');
        fArr.textContent = '→';
        const fNew = document.createElement('span');
        fNew.className = 'diff-new';
        fNew.textContent = iss.fix;
        fullDiff.append(fOld, fArr, fNew);

        const reason = document.createElement('div');
        reason.style.cssText = 'font-size:0.86rem;color:var(--ink-primary);line-height:1.6;';
        reason.appendChild(document.createTextNode(tr('📌 文法規則：')));
        const reasonVal = document.createElement('span');
        reasonVal.textContent = iss.reason;
        markOwnText(reasonVal, exam, iss.reason);
        reason.appendChild(reasonVal);
        detail.append(fullDiff, reason);

        if (iss.example) {
          const exDiv = document.createElement('div');
          exDiv.style.cssText = 'font-size:0.82rem;color:var(--accent-teal);background:var(--accent-teal-soft);padding:6px 10px;border-radius:6px;';
          exDiv.appendChild(document.createTextNode(tr('✨ 類似正確例句：')));
          const exVal = document.createElement('span');
          exVal.textContent = iss.example;
          markOwnText(exVal, exam, iss.example);
          exDiv.appendChild(exVal);
          detail.appendChild(exDiv);
        }

        const bar = document.createElement('div');
        bar.style.cssText = 'display:flex;gap:8px;flex-wrap:wrap;';
        const askBtn = document.createElement('button');
        askBtn.type = 'button';
        askBtn.className = 'btn btn-action' + (state.activeInlineAskId === keyId ? ' active' : '');
        askBtn.textContent = state.activeInlineAskId === keyId ? '💬 收起追問框' : '💬 追問這條文法';
        askBtn.addEventListener('click', () => {
          state.activeInlineAskId = state.activeInlineAskId === keyId ? null : keyId;
          renderComparison(exam);
        });
        bar.append(askBtn);
        detail.appendChild(bar);

        if (state.activeInlineAskId === keyId) {
          detail.appendChild(
            buildInlineAskBox(
              exam,
              keyId,
              tr(`關於基本第 ${i + 1} 點（${iss.original} → ${iss.fix}），可以再給我兩個類似的錯誤對比讓我練習嗎？`)
            )
          );
        }
      }

      row.append(summary, detail);
      listEl.appendChild(row);
    });
  }

  // --- SECTION 2: ADVANCED BETTER EXPRESSIONS (🟢) ---
  if (state.showAdvanced) {
    const styleMeta = resolveStyleMeta(state.rewriteStyleId, state.customStyle);
    const div2 = document.createElement('div');
    div2.className = 'grammar-group-divider advanced';
    const d2Left = document.createElement('span');
    d2Left.textContent =
      state.upgradeMode === 'full'
        ? t.grammarDivStyle(styleMeta.shortLabel)
        : t.grammarDivAdv(upgrades.length);
    div2.appendChild(d2Left);
    listEl.appendChild(div2);

    // Full style highlights when in mode b
    if (state.upgradeMode === 'full' && styleHighlights.length > 0) {
      styleHighlights.forEach((hl, i) => {
        const keyId = `hl-${i}`;
        const isExpanded = state.expandedGrammarIds.has(keyId);
        const row = document.createElement('div');
        row.className = 'grammar-item' + (isExpanded ? ' expanded' : '');
        row.dataset.grammarId = keyId;

        const summary = document.createElement('button');
        summary.type = 'button';
        summary.className = 'grammar-summary';
        const left = document.createElement('div');
        left.className = 'grammar-summary-left';
        const badge = document.createElement('span');
        badge.className = 'num-badge yellow';
        badge.textContent = `★${i + 1}`;
        const phrase = document.createElement('span');
        phrase.className = 'diff-new';
        phrase.textContent = hl.phrase;
        left.append(badge, phrase);
        const chev = document.createElement('span');
        chev.className = 'grammar-chevron';
        chev.textContent = isExpanded ? t.chevCollapse : t.chevStyle;
        summary.append(left, chev);
        summary.addEventListener('click', () => {
          if (state.expandedGrammarIds.has(keyId)) state.expandedGrammarIds.delete(keyId);
          else state.expandedGrammarIds.add(keyId);
          state.selectedKeyId = keyId;
          renderComparison(exam);
        });

        const detail = document.createElement('div');
        detail.className = 'grammar-detail';
        const note = document.createElement('div');
        note.style.cssText = 'font-size:0.86rem;color:var(--ink-primary);line-height:1.55;';
        note.appendChild(document.createTextNode(tr('✨ 加分與修辭解析：')));
        const noteVal = document.createElement('span');
        noteVal.textContent = hl.note;
        markOwnText(noteVal, exam, hl.note);
        note.appendChild(noteVal);
        detail.append(note);

        row.append(summary, detail);
        listEl.appendChild(row);
      });
    }

    // Selected 3-5 sentence upgrades (A1 ~ AN)
    upgrades.forEach((up, i) => {
      const keyId = `upg-${i}`;
      const isExpanded = state.expandedGrammarIds.has(keyId);
      const row = document.createElement('div');
      row.className = 'grammar-item' + (isExpanded ? ' expanded' : '');
      row.dataset.grammarId = keyId;

      const summary = document.createElement('button');
      summary.type = 'button';
      summary.className = 'grammar-summary';
      const left = document.createElement('div');
      left.className = 'grammar-summary-left';

      const num = document.createElement('span');
      num.className = 'num-badge teal';
      num.textContent = `A${i + 1}`;

      const okChip = document.createElement('span');
      okChip.className = 'short-tag teal';
      okChip.textContent = up.shortTag || '文法沒錯・可升級';
      markOwnText(okChip, exam, up.shortTag);

      const preview = document.createElement('span');
      preview.style.cssText = 'font-size:0.84rem;color:var(--ink-primary);font-weight:500;';
      preview.textContent = up.upgraded;

      left.append(num, okChip, preview);

      const chev = document.createElement('span');
      chev.className = 'grammar-chevron';
      chev.textContent = isExpanded ? t.chevCollapse : t.chevUpgrade;

      summary.append(left, chev);
      summary.addEventListener('click', () => {
        if (state.expandedGrammarIds.has(keyId)) state.expandedGrammarIds.delete(keyId);
        else state.expandedGrammarIds.add(keyId);
        state.selectedKeyId = keyId;
        renderComparison(exam);
      });

      const detail = document.createElement('div');
      detail.className = 'grammar-detail';

      const compare = document.createElement('div');
      compare.style.cssText = 'display:flex;flex-direction:column;gap:6px;font-size:0.86rem;';
      const origLine = document.createElement('div');
      const oLbl = document.createElement('span');
      oLbl.style.cssText = 'font-size:0.75rem;color:var(--ink-muted);margin-right:6px;';
      oLbl.textContent = '原句（文法沒錯）：';
      const oTxt = document.createElement('span');
      oTxt.className = 'diff-orig-ok';
      oTxt.textContent = up.original;
      origLine.append(oLbl, oTxt);

      const upgLine = document.createElement('div');
      const uLbl = document.createElement('span');
      uLbl.style.cssText = 'font-size:0.75rem;color:var(--accent-teal);font-weight:600;margin-right:6px;';
      uLbl.textContent = '更好的說法：';
      const uTxt = document.createElement('span');
      uTxt.className = 'diff-upgraded';
      uTxt.textContent = up.upgraded;
      upgLine.append(uLbl, uTxt);
      compare.append(origLine, upgLine);

      const reason = document.createElement('div');
      reason.style.cssText = 'font-size:0.85rem;color:var(--ink-primary);line-height:1.6;';
      reason.appendChild(document.createTextNode(tr('💡 為什麼更好：')));
      const reasonVal = document.createElement('span');
      reasonVal.textContent = up.reason;
      markOwnText(reasonVal, exam, up.reason);
      reason.appendChild(reasonVal);
      detail.append(compare, reason);

      if (up.tip) {
        const tipBox = document.createElement('div');
        tipBox.style.cssText = 'font-size:0.82rem;color:#0b534d;background:#e6f7f5;padding:6px 10px;border-radius:6px;';
        tipBox.appendChild(document.createTextNode(tr('🎯 下次直接套用：')));
        const tipVal = document.createElement('span');
        tipVal.textContent = up.tip;
        markOwnText(tipVal, exam, up.tip);
        tipBox.appendChild(tipVal);
        detail.appendChild(tipBox);
      }

      const bar = document.createElement('div');
      bar.style.cssText = 'display:flex;gap:8px;flex-wrap:wrap;';
      const askBtn = document.createElement('button');
      askBtn.type = 'button';
      askBtn.className = 'btn btn-action' + (state.activeInlineAskId === keyId ? ' active' : '');
      askBtn.textContent = state.activeInlineAskId === keyId ? '💬 收起追問框' : '💬 換一種改法 / 追問';
      askBtn.addEventListener('click', () => {
        state.activeInlineAskId = state.activeInlineAskId === keyId ? null : keyId;
        renderComparison(exam);
      });
      bar.append(askBtn);
      detail.appendChild(bar);

      if (state.activeInlineAskId === keyId) {
        detail.appendChild(
          buildInlineAskBox(
            exam,
            keyId,
            tr(`針對進階句 A${i + 1}（${up.original}），可以再給我兩個不同語氣的改寫版本嗎？`)
          )
        );
      }

      row.append(summary, detail);
      listEl.appendChild(row);
    });
  }

  // Sync Expand/Collapse button visual states & bottom quick-collapse bar
  const hasAnyExpanded = state.expandedGrammarIds.size > 0;
  const expBtn = $('expandAllGrammarBtn');
  const colBtn = $('collapseAllGrammarBtn');
  const botBar = $('grammarBottomBar');
  if (expBtn) expBtn.classList.toggle('active', hasAnyExpanded);
  if (colBtn) colBtn.classList.toggle('active', !hasAnyExpanded);
  if (botBar) botBar.style.display = hasAnyExpanded ? 'flex' : 'none';
}

function buildInlineAskBox(exam, keyId, defaultQuestion) {
  const askId = `${exam.id}|${keyId}`;
  const box = document.createElement('div');
  box.className = 'inline-ask-box';

  const row = document.createElement('div');
  row.className = 'inline-ask-row';

  const micBtn = document.createElement('button');
  micBtn.type = 'button';
  micBtn.className = 'btn btn-action';
  micBtn.textContent = '🎤 用講的';

  const input = document.createElement('input');
  input.type = 'text';
  input.className = 'inline-ask-input';
  input.value = state.inlineAskReplies[askId]?.q || defaultQuestion;

  const sendBtn = document.createElement('button');
  sendBtn.type = 'button';
  sendBtn.className = 'btn btn-accent';
  sendBtn.style.cssText = 'height:31px;padding:0 12px;font-size:0.79rem;';
  sendBtn.textContent = '送出追問';

  micBtn.addEventListener('click', () => startSpeechToInput(input, micBtn, '🎤 用講的'));

  const submitAsk = async () => {
    const q = input.value.trim();
    if (!q) return;
    const prompt = buildFollowUpPrompt(exam, q, state.lang);
    if (!state.extBridge.connected && (state.settings.provider === 'bridge' || !state.settings.apiKey)) {
      const ok = copyTextSyncFallback(prompt);
      state.inlineAskReplies[askId] = {
        q,
        a: ok
          ? '📋 已複製這條文法的追問指令！直接貼到你的免費 Gemini / ChatGPT / Claude 即可看白話解說。'
          : '請複製上方問題貼給你的免費 AI 繼續詢問。'
      };
      renderComparison(exam);
      showToast('📋 已複製文法追問指令！');
      return;
    }

    state.inlineAskReplies[askId] = { q, a: '⏳ 正在呼叫你的 AI 家教思考中…' };
    renderComparison(exam);
    try {
      const ans = await callUserAI({ promptText: prompt });
      state.inlineAskReplies[askId] = { q, a: ans.trim() };
      renderComparison(exam);
      if ($('autoSpeakToggle')?.checked) speakText(ans.trim(), 'zh-TW');
    } catch (err) {
      state.inlineAskReplies[askId] = { q, a: `⚠️ ${tr(err.message)}` };
      renderComparison(exam);
    }
  };

  sendBtn.addEventListener('click', submitAsk);
  input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') submitAsk();
  });

  row.append(micBtn, input, sendBtn);
  box.appendChild(row);

  if (state.inlineAskReplies[askId]?.a) {
    const replyEl = document.createElement('div');
    replyEl.className = 'inline-ask-reply';
    replyEl.textContent = state.inlineAskReplies[askId].a;
    box.appendChild(replyEl);
  }
  return box;
}

// --- Historical Record (All / Each Person + Recurring Weakness Tracker) ---
function renderHistory() {
  const countBadge = $('historyTabCount');
  if (countBadge) countBadge.textContent = `${state.exams.length}`;

  document.querySelectorAll('[data-hist]').forEach((b) => {
    b.classList.toggle('active', b.dataset.hist === state.historyTab);
  });

  const people = [...new Set(state.exams.map((e) => e.studentName || `#${e.number}`))];
  const personSelect = $('personFilterSelect');

  if (state.historyTab === 'person') {
    personSelect.style.display = 'block';
    if (!state.selectedPerson || !people.includes(state.selectedPerson)) {
      state.selectedPerson = people[0] || '';
    }
    personSelect.replaceChildren();
    people.forEach((p) => {
      const opt = document.createElement('option');
      opt.value = p;
      opt.textContent = `🧑 ${p}`;
      personSelect.appendChild(opt);
    });
    personSelect.value = state.selectedPerson;
  } else {
    personSelect.style.display = 'none';
  }

  const filtered =
    state.historyTab === 'person'
      ? state.exams.filter((e) => (e.studentName || `#${e.number}`) === state.selectedPerson)
      : state.exams;

  const counts = new Map();
  filtered.forEach((ex) => {
    const isSampleEx = Boolean(getBenchmarkSetForExam(ex));
    (ex.result.issues || []).forEach((iss) => {
      const cat = (isSampleEx ? tr(iss.category) : iss.category) || tr('其他');
      const prev = counts.get(cat) || { count: 0, own: false };
      prev.count += 1;
      if (!isSampleEx && iss.category) prev.own = true;
      counts.set(cat, prev);
    });
  });
  const topWeak = [...counts.entries()].sort((a, b) => b[1].count - a[1].count).slice(0, 4);

  const weakBox = $('weaknessBox');
  weakBox.replaceChildren();
  const title = document.createElement('div');
  title.className = 'section-kicker';
  title.style.color = 'var(--red-pen)';
  title.textContent =
    state.historyTab === 'person'
      ? `${state.selectedPerson} 的常錯題型統計`
      : '全部紀錄・高頻錯題統計';
  weakBox.appendChild(title);

  if (filtered.length >= 2) {
    const svgNS = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(svgNS, 'svg');
    svg.setAttribute('class', 'trend-svg');
    svg.setAttribute('viewBox', '0 0 260 54');
    const pts = filtered.map((ex, i) => {
      const x = 14 + (i / (filtered.length - 1)) * 232;
      const ratio = Number(ex.result.score) / Math.max(1, Number(ex.result.maxScore));
      const y = 46 - ratio * 36;
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    });
    const poly = document.createElementNS(svgNS, 'polyline');
    poly.setAttribute('fill', 'none');
    poly.setAttribute('stroke', '#0f766e');
    poly.setAttribute('stroke-width', '2.5');
    poly.setAttribute('points', pts.join(' '));
    svg.appendChild(poly);
    pts.forEach((pt) => {
      const [cx, cy] = pt.split(',');
      const c = document.createElementNS(svgNS, 'circle');
      c.setAttribute('cx', cx);
      c.setAttribute('cy', cy);
      c.setAttribute('r', '3.5');
      c.setAttribute('fill', '#d92d20');
      svg.appendChild(c);
    });
    weakBox.appendChild(svg);
  }

  if (topWeak.length === 0) {
    const empty = document.createElement('div');
    empty.style.fontSize = '0.78rem';
    empty.style.color = 'var(--ink-muted)';
    empty.textContent = '目前尚無累積錯題紀錄';
    weakBox.appendChild(empty);
  } else {
    topWeak.forEach(([cat, info]) => {
      const row = document.createElement('div');
      row.className = 'weakness-row';
      const a = document.createElement('span');
      a.textContent = cat;
      if (info.own) a.setAttribute('data-no-translate', '');
      const b = document.createElement('strong');
      b.style.fontFamily = 'var(--font-mono)';
      b.style.color = 'var(--red-pen)';
      b.textContent = `×${info.count}`;
      row.append(a, b);
      weakBox.appendChild(row);
    });
  }

  const list = $('historyList');
  list.replaceChildren();
  if (filtered.length === 0) {
    const emptyWrap = document.createElement('div');
    emptyWrap.style.cssText = 'padding:18px;text-align:center;border:1px dashed var(--border-strong);border-radius:10px;color:var(--ink-muted);font-size:0.84rem;';
    emptyWrap.textContent = '目前沒有歷史紀錄。';
    const restoreBtn = document.createElement('button');
    restoreBtn.type = 'button';
    restoreBtn.className = 'btn btn-sm';
    restoreBtn.style.marginLeft = '8px';
    restoreBtn.textContent = '恢復內建範例';
    restoreBtn.addEventListener('click', () => {
      resetSamples();
    });
    emptyWrap.appendChild(restoreBtn);
    list.appendChild(emptyWrap);
    return;
  }

  filtered.forEach((ex) => {
    const rowWrap = document.createElement('div');
    rowWrap.className = 'history-item-row';

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'history-item' + (ex.id === state.activeExamId ? ' active' : '');

    const isSampleEx = Boolean(getBenchmarkSetForExam(ex));
    const displayName = isSampleEx ? tr(ex.studentName || '未命名') : (ex.studentName || tr('未命名'));
    const top = document.createElement('div');
    top.className = 'history-item-top';
    const left = document.createElement('span');
    left.textContent = `#${ex.number} ${displayName}`;
    markOwnText(left, ex, ex.studentName);
    const right = document.createElement('span');
    right.style.fontFamily = 'var(--font-mono)';
    right.style.color = 'var(--red-pen)';
    right.textContent = `${ex.result.score}/${ex.result.maxScore}`;
    top.append(left, right);

    const sub = document.createElement('div');
    sub.className = 'history-item-sub';
    const pack = resolvePack(ex.packId);
    sub.textContent = `${getT().packShort?.[pack.id] || tr(pack.shortName)} · ${ex.createdAt}`;

    btn.append(top, sub);
    btn.addEventListener('click', () => {
      state.activeExamId = ex.id;
      state.autoSampleId = null;
      state.activePackId = ex.packId;
      state.selectedKeyId = null;
      state.activeDeskTab = 'analysis';
      renderAll();
      window.scrollTo({ top: 0, behavior: 'smooth' });
      const loadedName = isSampleEx ? tr(ex.studentName || '考卷') : (ex.studentName || tr('考卷'));
      showToast(trFmt('已載入 #{0} {1}', ex.number, loadedName));
    });

    const delBtn = document.createElement('button');
    delBtn.type = 'button';
    delBtn.className = 'history-del-btn';
    delBtn.title = '刪除這筆紀錄';
    delBtn.setAttribute('aria-label', `刪除 #${ex.number}`);
    delBtn.textContent = '🗑️';
    delBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const delName = isSampleEx ? tr(ex.studentName || '') : (ex.studentName || '');
      const label = `#${ex.number} ${delName}`.trim();
      if (!confirm(trFmt('確定要刪除「{0}」這筆紀錄嗎？', label))) return;
      state.exams = state.exams.filter((item) => item.id !== ex.id);
      discardDrafts(ex.id);
      discardSampleDrafts(ex);
      if (state.activeExamId === ex.id) {
        state.activeExamId = state.exams[0]?.id || null;
        if (state.exams[0]) state.activePackId = state.exams[0].packId;
        if (getBenchmarkSetForExam(state.exams[0])) openDefaultSample(false);
      }
      saveState();
      writeSyncBackupToFolder();
      if (state.exams.length > 0) renderAll();
      else renderHistory();
      showToast(`已刪除 ${label}`);
    });

    rowWrap.append(btn, delBtn);
    list.appendChild(rowWrap);
  });
}

// --- Apple Pencil / Canvas Drawing Layer ---
const canvas = $('pencilCanvas');
const ctx = canvas.getContext('2d');
let currentStroke = null;

function resizeAndRedrawCanvas() {
  const stage = $('compareStage');
  const rect = stage.getBoundingClientRect();
  const dpr = window.devicePixelRatio || 1;
  canvas.width = Math.max(1, Math.floor(rect.width * dpr));
  canvas.height = Math.max(1, Math.floor(rect.height * dpr));
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  const exam = getActiveExam();
  ctx.clearRect(0, 0, rect.width, rect.height);
  if (!exam || !Array.isArray(exam.strokes)) return;
  exam.strokes.forEach((stroke) => drawStroke(stroke, rect.width, rect.height));
}

function drawStroke(stroke, w, h) {
  if (!stroke.points || stroke.points.length < 2) return;
  ctx.save();
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  if (stroke.tool === 'eraser') {
    ctx.globalCompositeOperation = 'destination-out';
    ctx.lineWidth = 22;
    ctx.strokeStyle = 'rgba(0,0,0,1)';
  } else if (stroke.tool === 'yellow') {
    ctx.globalAlpha = 0.35;
    ctx.lineWidth = 16;
    ctx.strokeStyle = '#facc15';
  } else if (stroke.tool === 'blue') {
    ctx.lineWidth = 2.6;
    ctx.strokeStyle = '#1d4ed8';
  } else {
    ctx.lineWidth = 2.8;
    ctx.strokeStyle = '#d92d20';
  }
  ctx.beginPath();
  ctx.moveTo(stroke.points[0][0] * w, stroke.points[0][1] * h);
  for (let i = 1; i < stroke.points.length; i++) {
    ctx.lineTo(stroke.points[i][0] * w, stroke.points[i][1] * h);
  }
  ctx.stroke();
  ctx.restore();
}

canvas.addEventListener('pointerdown', (e) => {
  if (!state.pencilEnabled) return;
  if (state.penOnly && e.pointerType !== 'pen') return;
  e.preventDefault();
  canvas.setPointerCapture(e.pointerId);
  const rect = canvas.getBoundingClientRect();
  currentStroke = {
    tool: state.penTool,
    points: [[(e.clientX - rect.left) / rect.width, (e.clientY - rect.top) / rect.height]]
  };
});

canvas.addEventListener('pointermove', (e) => {
  if (!currentStroke) return;
  e.preventDefault();
  const rect = canvas.getBoundingClientRect();
  currentStroke.points.push([(e.clientX - rect.left) / rect.width, (e.clientY - rect.top) / rect.height]);
  drawStroke(currentStroke, rect.width, rect.height);
});

function finishStroke() {
  if (!currentStroke) return;
  const exam = getActiveExam();
  if (exam && currentStroke.points.length >= 2) {
    exam.strokes = exam.strokes || [];
    exam.strokes.push(currentStroke);
    saveState();
  }
  currentStroke = null;
}
canvas.addEventListener('pointerup', finishStroke);
canvas.addEventListener('pointercancel', finishStroke);
window.addEventListener('resize', resizeAndRedrawCanvas);

// TTS audio playback intentionally removed from Free Web Edition (zero robotic browser voices).
function populateVoiceList() {}
function stopSpeaking() {}
async function speakText() {}

let recognition = null;
function startSpeechToInput(targetInputEl, triggerBtn, idleLabel) {
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SR) {
    showToast('目前瀏覽器不支援語音辨識，建議使用 Chrome 或 Safari');
    return;
  }
  if (recognition) {
    recognition.stop();
    recognition = null;
    triggerBtn.classList.remove('recording');
    triggerBtn.textContent = idleLabel;
    return;
  }
  recognition = new SR();
  recognition.lang = { 'zh-TW': 'zh-TW', en: 'en-US', ja: 'ja-JP', ko: 'ko-KR' }[state.lang] || 'zh-TW';
  recognition.interimResults = true;
  triggerBtn.classList.add('recording');
  triggerBtn.textContent = '🔴 聆聽中…';

  recognition.onresult = (event) => {
    let transcript = '';
    for (let i = 0; i < event.results.length; i++) {
      transcript += event.results[i][0].transcript;
    }
    targetInputEl.value = transcript;
    if (targetInputEl.id === 'teacherNoteInput') {
      state.teacherNote = transcript;
    }
  };
  recognition.onend = () => {
    recognition = null;
    triggerBtn.classList.remove('recording');
    triggerBtn.textContent = idleLabel;
  };
  recognition.onerror = () => {
    recognition = null;
    triggerBtn.classList.remove('recording');
    triggerBtn.textContent = idleLabel;
    showToast('未偵測到麥克風權限或聲音');
  };
  recognition.start();
}

// --- Multi-AI Engine Adapters (ChatGPT / Gemini / Claude / Zero-Key Bridge) ---
function tryCleanJsonString(str) {
  // Remove trailing commas before } or ] and escape literal newlines inside JSON string values
  let out = '';
  let inStr = false;
  let esc = false;
  for (let i = 0; i < str.length; i++) {
    const ch = str[i];
    if (esc) {
      out += ch;
      esc = false;
      continue;
    }
    if (ch === '\\' && inStr) {
      out += ch;
      esc = true;
      continue;
    }
    if (ch === '"') {
      inStr = !inStr;
      out += ch;
      continue;
    }
    if (inStr && (ch === '\n' || ch === '\r')) {
      out += '\\n';
      continue;
    }
    out += ch;
  }
  return out.replace(/,\s*([}\]])/g, '$1');
}

function tryRepairTruncatedJson(fragment) {
  const start = fragment.indexOf('{');
  if (start === -1) return null;
  const cleaned = tryCleanJsonString(fragment.slice(start));
  // Try progressive rollback from the tail to the last clean comma / object boundary and close open brackets
  const cutPoints = [cleaned.length];
  for (let i = cleaned.length - 1; i > 20; i--) {
    if (cleaned[i] === '}' || cleaned[i] === ']' || cleaned[i] === ',') {
      cutPoints.push(i + (cleaned[i] === ',' ? 0 : 1));
      if (cutPoints.length >= 25) break;
    }
  }
  for (const pos of cutPoints) {
    let sub = cleaned.slice(0, pos).trim();
    sub = sub.replace(/,\s*$/, '');
    // Track open stack outside strings
    const stack = [];
    let inStr = false;
    let esc = false;
    for (let i = 0; i < sub.length; i++) {
      const ch = sub[i];
      if (esc) { esc = false; continue; }
      if (ch === '\\' && inStr) { esc = true; continue; }
      if (ch === '"') { inStr = !inStr; continue; }
      if (inStr) continue;
      if (ch === '{') stack.push('}');
      else if (ch === '[') stack.push(']');
      else if ((ch === '}' || ch === ']') && stack.length && stack[stack.length - 1] === ch) stack.pop();
    }
    if (inStr) sub += '"';
    sub = sub.replace(/,\s*$/, '') + stack.reverse().join('');
    try {
      const obj = JSON.parse(sub);
      if (obj && typeof obj === 'object' && (typeof obj.originalText === 'string' || typeof obj.minimalFixText === 'string')) {
        obj._rescuedTruncated = true;
        return obj;
      }
    } catch {}
  }
  return null;
}

function extractAnyJsonFromText(raw) {
  const cleaned = String(raw || '').trim();
  const fences = [...cleaned.matchAll(/```(?:json)?\s*([\s\S]*?)```/gi)];
  const candidates = fences.map((m) => m[1].trim()).reverse();
  const unclosed = cleaned.match(/```(?:json)?\s*(\{[\s\S]*)$/i);
  if (unclosed) candidates.unshift(unclosed[1].trim());
  candidates.push(cleaned);
  for (const cand of candidates) {
    const start = cand.indexOf('{');
    const end = cand.lastIndexOf('}');
    if (start !== -1 && end > start) {
      try {
        const obj = JSON.parse(tryCleanJsonString(cand.slice(start, end + 1)));
        if (obj && typeof obj === 'object') return obj;
      } catch {}
    }
  }
  for (const cand of candidates) {
    const start = cand.indexOf('{');
    if (start === -1) continue;
    const cleanedSub = tryCleanJsonString(cand.slice(start));
    const stack = [];
    let inStr = false, esc = false;
    for (let i = 0; i < cleanedSub.length; i++) {
      const ch = cleanedSub[i];
      if (esc) { esc = false; continue; }
      if (ch === '\\' && inStr) { esc = true; continue; }
      if (ch === '"') { inStr = !inStr; continue; }
      if (inStr) continue;
      if (ch === '{') stack.push('}');
      else if (ch === '[') stack.push(']');
      else if ((ch === '}' || ch === ']') && stack.length && stack[stack.length - 1] === ch) stack.pop();
    }
    try {
      const repaired = cleanedSub.replace(/,\s*$/, '') + (inStr ? '"' : '') + stack.reverse().join('');
      const obj = JSON.parse(repaired);
      if (obj && typeof obj === 'object') return obj;
    } catch {}
  }
  throw new Error('找不到合法的範文拆解 JSON，請確認貼入了 AI 回覆裡的 JSON 區塊。');
}

function extractJsonFromText(raw) {
  const cleaned = String(raw || '').trim();
  // Scan ALL fenced ```json ... ``` blocks from LAST to FIRST (including unclosed trailing fence!)
  const fences = [...cleaned.matchAll(/```(?:json)?\s*([\s\S]*?)```/gi)];
  const candidates = fences.map((m) => m[1].trim()).reverse();
  const unclosedFence = cleaned.match(/```(?:json)?\s*(\{[\s\S]*)$/i);
  if (unclosedFence) candidates.unshift(unclosedFence[1].trim());
  candidates.push(cleaned);

  let parsed = null;
  for (const cand of candidates) {
    const start = cand.indexOf('{');
    const end = cand.lastIndexOf('}');
    if (start !== -1 && end > start) {
      try {
        const obj = JSON.parse(tryCleanJsonString(cand.slice(start, end + 1)));
        if (obj && typeof obj === 'object' && (typeof obj.originalText === 'string' || typeof obj.minimalFixText === 'string')) {
          parsed = obj;
          break;
        }
      } catch {}
    }
  }
  // Stage 2: Rescue truncated free-AI JSON (e.g. cut off mid-sentence at the very end!)
  if (!parsed) {
    for (const cand of candidates) {
      const rescued = tryRepairTruncatedJson(cand);
      if (rescued) {
        parsed = rescued;
        break;
      }
    }
  }
  const result = parsed && normalizeResult(parsed);
  if (!result?.originalText) {
    throw new Error('找不到紅筆書桌 JSON 資料！請確認：① 複製提示詞時有勾選「尾端附紅筆書桌碼」；② 有複製到 AI 回覆最尾端以 {"originalText" 開頭的區塊。');
  }

  return result;
}

// Drops half-truncated items and fills in what is missing, for a pasted AI reply or an imported record.
function normalizeResult(parsed) {
  const validIssues = (Array.isArray(parsed.issues) ? parsed.issues : []).filter(
    (it) => it && typeof it.original === 'string' && it.original.trim() && typeof it.fix === 'string'
  );
  const validUpgrades = (Array.isArray(parsed.upgrades) ? parsed.upgrades : []).filter(
    (u) => u && typeof u.original === 'string' && u.original.trim() && typeof u.upgraded === 'string'
  );
  const validDims = (Array.isArray(parsed.dimensions) ? parsed.dimensions : [])
    .filter((d) => d && (typeof d.label === 'string' || typeof d.name === 'string') && Number.isFinite(Number(d.score)))
    .map((d) => ({
      ...d,
      label: String(d.label || d.name).trim(),
      name: String(d.name || d.label).trim(),
      score: Number(d.score),
      max: Number.isFinite(Number(d.max ?? d.maxScore)) ? Number(d.max ?? d.maxScore) : 5
    }));

  const orig = String(parsed.originalText || parsed.minimalFixText || '').trim();
  // If minimalFixText was truncated off the tail, auto-synthesize it by applying issues onto originalText!
  let minFix = String(parsed.minimalFixText || '').trim();
  if (!minFix && orig) {
    minFix = orig;
    validIssues.forEach((iss) => {
      if (iss.original && iss.fix && minFix.includes(iss.original)) {
        minFix = minFix.replace(iss.original, () => iss.fix);
      }
    });
  }
  const upText = String(parsed.upgradedText || minFix).trim();
  return {
    ...parsed,
    originalText: orig,
    minimalFixText: minFix,
    upgradedText: upText,
    score: Number.isFinite(Number(parsed.score)) ? Number(parsed.score) : 0,
    maxScore: Number.isFinite(Number(parsed.maxScore)) && Number(parsed.maxScore) > 0 ? Number(parsed.maxScore) : 20,
    scoreReason: String(parsed.scoreReason || ''),
    dimensions: validDims,
    howToImprove: (Array.isArray(parsed.howToImprove) ? parsed.howToImprove : []).filter((s) => typeof s === 'string' && s.trim()),
    issues: validIssues,
    upgrades: validUpgrades,
    highlights: (Array.isArray(parsed.highlights) ? parsed.highlights : []).filter((h) => h && typeof h.phrase === 'string')
  };
}

// Zero-key, zero-network static web showcase: copies prompt for the user's own free AI
async function callUserAI({ promptText }) {
  copyTextSyncFallback(promptText);
  throw new Error('已為你複製這段 AI 提示詞！直接貼去你的免費 Gemini / ChatGPT / Claude 即可（本官網 100% 靜態、不收 API Key）。');
}

function fileToDataUrl(file) {
  // Compress iPad/iPhone photos to <= 1400px JPEG (~140KB) so localStorage & Cloudflare 4MB caps never blow up!
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = reject;
    reader.onload = () => {
      const rawUrl = String(reader.result || '');
      if (!rawUrl.startsWith('data:image/')) {
        resolve(rawUrl);
        return;
      }
      const img = new Image();
      img.onerror = () => resolve(rawUrl);
      img.onload = () => {
        try {
          const MAX_EDGE = 1400;
          let w = img.naturalWidth || img.width;
          let h = img.naturalHeight || img.height;
          if (Math.max(w, h) > MAX_EDGE) {
            const sc = MAX_EDGE / Math.max(w, h);
            w = Math.round(w * sc);
            h = Math.round(h * sc);
          }
          const c = document.createElement('canvas');
          c.width = w;
          c.height = h;
          const ctx = c.getContext('2d');
          ctx.fillStyle = '#ffffff';
          ctx.fillRect(0, 0, w, h);
          ctx.drawImage(img, 0, 0, w, h);
          resolve(c.toDataURL('image/jpeg', 0.8));
        } catch {
          resolve(rawUrl);
        }
      };
      img.src = rawUrl;
    };
    reader.readAsDataURL(file);
  });
}

// --- Apply Style / Teacher Directive Update on Current Exam ---
function applyUpgradePayloadToExam(exam, parsed) {
  if (!parsed || typeof parsed !== 'object') {
    throw new Error('找不到合法的風格改寫 JSON');
  }
  const rewritten = [parsed.rewrittenText, parsed.upgradedText].find((t) => typeof t === 'string' && t.trim()) || '';
  const upgrades = onlyObjects(parsed.upgrades).filter((u) => typeof u.original === 'string' && u.original.trim() && typeof u.upgraded === 'string');
  const hasUpgrades = upgrades.length > 0;
  if (!rewritten && !hasUpgrades) {
    throw new Error('JSON 內缺少 rewrittenText 或 upgrades 欄位，請確認貼的是「風格重寫」回覆，不是舊批改結果。');
  }
  if (hasUpgrades) {
    exam.result.upgrades = upgrades;
  }
  if (rewritten) {
    exam.result.styleRewrites = exam.result.styleRewrites || {};
    const styleKey =
      state.rewriteStyleId === 'custom'
        ? `custom:${(state.customStyle || parsed.styleLabel || '').trim()}`
        : parsed.styleId || state.rewriteStyleId;
    exam.result.styleRewrites[styleKey] = {
      label: parsed.styleLabel || resolveStyleMeta(state.rewriteStyleId, state.customStyle).shortLabel,
      text: rewritten,
      highlights: onlyObjects(parsed.highlights)
    };
  }
  saveState();
  renderComparison(exam);
}

async function runStyleOrDirectiveUpdate(triggerBtn) {
  const exam = getActiveExam();
  if (!exam) return;
  const styleMeta = resolveStyleMeta(state.rewriteStyleId, state.customStyle);
  const prompt = buildStyleRewritePrompt(exam, styleMeta, [...state.teacherTags], state.teacherNote, [...state.essayIssueTags], state.lang);

  if (!state.extBridge.connected && (state.settings.provider === 'bridge' || !state.settings.apiKey)) {
    state.pendingStylePrompt = prompt;
    const promptBox = $('styleBridgePromptBox');
    const copyStatus = $('styleBridgeCopyStatus');
    const applyStatus = $('styleBridgeApplyStatus');
    if (promptBox) promptBox.value = prompt;
    if ($('styleBridgeJsonInput')) $('styleBridgeJsonInput').value = '';
    if (applyStatus) {
      applyStatus.style.display = 'none';
      applyStatus.textContent = '';
    }
    safeShowModal($('styleBridgeDialog'));
    const ok = copyTextSyncFallback(prompt, promptBox);
    if (copyStatus) {
      copyStatus.style.color = ok ? '#0f766e' : '#b45309';
      copyStatus.textContent = ok
        ? `✅ 已自動複製【${styleMeta.shortLabel}】風格重寫指令（${prompt.length} 字），請直接貼到你的 AI！`
        : '⚠️ 瀏覽器擋了自動複製，請點上方「📋 複製風格重寫指令」或全選下方文字框複製。';
    }
    showToast(`已準備好【${styleMeta.shortLabel}】風格重寫指令`);
    return;
  }

  const origLabel = triggerBtn.textContent;
  triggerBtn.disabled = true;
  triggerBtn.textContent = '⏳ 生成中…';
  try {
    const raw = await callUserAI({ promptText: prompt });
    const parsed = extractAnyJsonFromText(raw);
    applyUpgradePayloadToExam(exam, parsed);
    showToast(`✨ 已套用【${styleMeta.shortLabel}】與改善要求！`);
  } catch (err) {
    showToast(`⚠️ ${tr(err.message)}`);
  } finally {
    triggerBtn.disabled = false;
    triggerBtn.textContent = origLabel;
  }
}

// --- Voice Follow-Up Discussion ---
function renderChatLog(exam) {
  const log = $('chatLog');
  if (!log) return;
  log.replaceChildren();
  (exam.chatHistory || []).forEach((m) => {
    const b = document.createElement('div');
    b.className = `chat-bubble ${m.role}`;
    b.textContent = m.text;
    log.appendChild(b);
  });
  log.scrollTop = log.scrollHeight;
}

async function handleVoiceDiscuss() {
  const q = $('voiceInput').value.trim();
  const exam = getActiveExam();
  if (!q || !exam) return;

  exam.chatHistory = exam.chatHistory || [];
  exam.chatHistory.push({ role: 'user', text: `🎤 ${q}` });
  $('voiceInput').value = '';
  renderChatLog(exam);

  const prompt = buildFollowUpPrompt(exam, q, state.lang);
  if (!state.extBridge.connected && (state.settings.provider === 'bridge' || !state.settings.apiKey)) {
    const ok = copyTextSyncFallback(prompt);
    const reply = ok
      ? '📋 已複製這題的追問指令！直接貼到你的免費 Gemini / ChatGPT / Claude 就能繼續討論。'
      : '請複製上方問題貼給你的免費 AI 繼續討論。';
    exam.chatHistory.push({ role: 'ai', text: reply });
    saveState();
    renderChatLog(exam);
    showToast('📋 已複製追問指令！貼到你的 AI 就能繼續問');
    return;
  }

  const pending = { role: 'ai', text: '正在呼叫你的 AI 模型思考中…' };
  exam.chatHistory.push(pending);
  renderChatLog(exam);

  try {
    const answer = await callUserAI({ promptText: prompt });
    pending.text = answer.trim();
    saveState();
    renderChatLog(exam);
  } catch (err) {
    pending.text = `⚠️ ${tr(err.message)}`;
    renderChatLog(exam);
  }
}

// --- Populate UI Selectors & Teacher Chips ---
function populatePackAndStyleUI() {
  const t = getT();
  const intakeSel = $('intakePackSelect');
  const prevVal = intakeSel.value || state.activePackId;
  intakeSel.replaceChildren();
  Object.values(SKILL_PACKS).forEach((p) => {
    const opt = document.createElement('option');
    opt.value = p.id;
    opt.textContent = state.lang === 'zh-TW' ? `${p.name}（${p.shortName}）` : (t.packShort?.[p.id] || p.shortName);
    intakeSel.appendChild(opt);
  });
  intakeSel.value = SKILL_PACKS[prevVal] ? prevVal : state.activePackId;

  // Populate rewrite style dropdowns (main bar + intake modal)
  [$('rewriteStyleSelect'), $('intakeStyleSelect')].forEach((sel) => {
    sel.replaceChildren();
    REWRITE_STYLES.forEach((s) => {
      const opt = document.createElement('option');
      opt.value = s.id;
      opt.textContent = s.label;
      sel.appendChild(opt);
    });
    sel.value = state.rewriteStyleId;
  });

  // Populate Teacher Focus Preset Chips
  const chips = $('teacherFocusChips');
  chips.replaceChildren();
  TEACHER_FOCUS_PRESETS.forEach((preset) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'focus-chip' + (state.teacherTags.has(preset) ? ' active' : '');
    btn.textContent = preset;
    btn.addEventListener('click', () => {
      if (state.teacherTags.has(preset)) state.teacherTags.delete(preset);
      else state.teacherTags.add(preset);
      btn.classList.toggle('active', state.teacherTags.has(preset));
    });
    chips.appendChild(btn);
  });

  // Populate Goal Modal cards
  const cards = $('goalPackCards');
  cards.replaceChildren();
  Object.values(SKILL_PACKS).forEach((p) => {
    const card = document.createElement('button');
    card.type = 'button';
    card.style.cssText =
      'text-align:left;padding:12px 14px;border-radius:12px;border:1.5px solid ' +
      (p.id === state.activePackId ? 'var(--red-pen)' : 'var(--border-hair)') +
      ';background:' +
      (p.id === state.activePackId ? '#fff8f7' : 'var(--bg-subtle)') +
      ';cursor:pointer;display:flex;flex-direction:column;gap:4px;';

    const grp = document.createElement('span');
    grp.style.cssText = 'font-size:0.72rem;font-family:var(--font-mono);color:var(--accent-teal);font-weight:600;';
    grp.textContent = p.group;
    const nm = document.createElement('strong');
    nm.style.fontSize = '0.92rem';
    nm.textContent = p.name;
    const aud = document.createElement('span');
    aud.style.cssText = 'font-size:0.78rem;color:var(--ink-secondary);line-height:1.4;';
    aud.textContent = p.audience;

    card.append(grp, nm, aud);
    card.addEventListener('click', () => {
      // While a sample is open, show the sample for the new exam (or the note that there is none yet).
      const current = getActiveExam();
      const sampleSet = getBenchmarkSetForExam(current);
      const wantedSets = getBenchmarkSetsForPack(p.id);
      if (sampleSet && wantedSets.length > 0 && !wantedSets.includes(sampleSet)) {
        const opened = state.exams.find((e) => wantedSets.includes(getBenchmarkSetForExam(e)));
        if (opened) state.activeExamId = opened.id;
        else selectBenchmarkExam(wantedSets[0].groupId, 'mid', true);
      }
      state.activePackId = p.id;
      state.autoSampleId = null;
      state.lobbySelectedPack = p.id;
      renderLobbyAccordion();
      populatePackAndStyleUI();
      renderAll();
      showToast(trFmt('已切換目標：{0}', tr(p.name)));
    });
    cards.appendChild(card);
  });
}

function bindDialog(dialogEl) {
  // Never close intakeDialog or qrRelayDialog on accidental iPad edge/backdrop tap!
  const preventBackdropClose = dialogEl.id === 'intakeDialog' || dialogEl.id === 'qrRelayDialog';
  if (!preventBackdropClose) {
    dialogEl.addEventListener('click', (e) => {
      if (e.target === dialogEl) dialogEl.close();
    });
  }
  dialogEl.querySelectorAll('[data-close]').forEach((b) => {
    b.addEventListener('click', () => dialogEl.close());
  });
}

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

// Only the built-in templates follow the UI language. A template the user wrote is shown, exported and saved as it is.
function findPresetText(field, text) {
  return Object.values(TEMPLATE_PRESETS)
    .map((p) => p[field])
    .find((zh) => Object.keys(I18N).some((lang) => tr(zh, lang) === text));
}
function showTemplateText(field, text) {
  const preset = findPresetText(field, text);
  return preset ? tr(preset) : text;
}

function renderCustomTemplateText(rawExam, tplBody) {
  const exam = localizeExam(rawExam);
  const pack = resolvePack(exam.packId);
  const r = exam.result || {};
  const dimsText = (r.dimensions || []).map((d) => (state.lang === 'zh-TW' ? `- ${d.label}：${d.score}/${d.max}（${d.note || ''}）` : `- ${d.label}: ${d.score}/${d.max} (${d.note || ''})`)).join('\n');
  const improveText = (r.howToImprove || []).map((t, i) => `${i + 1}. ${t}`).join('\n');
  const issuesText = (r.issues || [])
    .map((iss, i) => trFmt('{0}. [{1}] {2} → {3}\n   說明：{4}', i + 1, iss.shortTag || iss.category, iss.original, iss.fix, iss.reason))
    .join('\n');
  const upgradesText = (r.upgrades || [])
    .map((up, i) => trFmt('A{0}. [{1}] 原句：{2}\n    更好的說法：{3}\n    原因：{4}', i + 1, up.shortTag || up.category, up.original, up.upgraded, up.reason))
    .join('\n');
  const leftPreviewText = $('modifiedProse')?.textContent || r.minimalFixText || '';

  const map = {
    studentName: exam.studentName || tr(`編號 #${exam.number}`),
    examNum: String(exam.number || 1),
    packName: tr(pack.name),
    date: exam.createdAt || '',
    examPrompt: exam.examPrompt || tr('（自由短文練習）'),
    score: String(r.score ?? '--'),
    maxScore: `${r.maxScore ?? pack.maxScore} ${tr(pack.unit)}`,
    scoreReason: r.scoreReason || '',
    dimensions: dimsText,
    howToImprove: improveText,
    originalText: r.originalText || '',
    modifiedText: leftPreviewText,
    issuesList: issuesText || tr('（無基本語法錯誤）'),
    upgradesList: upgradesText || tr('（無進階升級建議）')
  };

  let out = showTemplateText('body', tplBody || TEMPLATE_PRESETS.school.body);
  Object.entries(map).forEach(([k, v]) => {
    out = out.replaceAll(`{{${k}}}`, () => v);
  });
  return out;
}

function buildPrintableHtmlDocument(rawExam) {
  const exam = localizeExam(rawExam);
  const mode = $('exportFormatSelect').value;
  const pack = resolvePack(exam.packId);
  const r = exam.result || {};
  // Text from the user's own essay goes into the file exactly as saved; only the fixed wording around it is translated.
  const keep = getBenchmarkSetForExam(exam) ? '' : ' data-no-translate';
  const own = (value, fallback = '') => (value ? `<span${keep}>${escapeHtml(value)}</span>` : escapeHtml(fallback));
  const titleText = `EssayDot_${exam.studentName || 'Exam'}_#${exam.number}`;

  if (mode === 'custom-template') {
    const filled = renderCustomTemplateText(exam, state.customTemplate.body);
    return `<!DOCTYPE html><html lang="zh-Hant"><head><meta charset="UTF-8"><title>${escapeHtml(titleText)}</title>
<style>
  @page { size: A4; margin: 16mm; }
  body { font-family: ${exportFont()}, -apple-system, sans-serif; color: #18181b; line-height: 1.7; max-width: 780px; margin: 0 auto; padding: 12px; }
  pre { white-space: pre-wrap; word-break: break-word; font-family: ${exportFont()}, -apple-system, sans-serif; font-size: 13.5px; line-height: 1.75; margin: 0; }
  .head-note { font-size: 11px; color: #71717a; border-bottom: 1px solid #e4e4e0; padding-bottom: 6px; margin-bottom: 14px; display:flex; justify-content:space-between; }
</style></head><body>
<div class="head-note"><span>EssayDot 依自訂格式輸出：${escapeHtml(state.customTemplate.name)}</span><span>#${escapeHtml(exam.number)} ${own(exam.studentName)}</span></div>
<pre data-no-translate>${escapeHtml(filled)}</pre>
</body></html>`;
  }

  const incReport = $('expIncludeReport').checked;
  const incCompare = $('expIncludeCompare').checked;
  const incBasic = $('expIncludeBasic').checked;
  const incAdv = $('expIncludeAdv').checked;
  const incInk = $('expIncludeInk').checked;
  const inkDataUrl = incInk && exam.strokes && exam.strokes.length > 0 ? canvas.toDataURL('image/png') : '';

  const reportHtml = incReport
    ? `<section class="box">
        <div class="top-row">
          <div>
            <div class="meta">#${escapeHtml(exam.number)} · ${own(exam.studentName, tr('未命名學生'))} · <span>${escapeHtml(pack.name)}</span> · ${escapeHtml(exam.createdAt)}</div>
            <div class="prompt"><span>題目：</span>${state.lang === 'en' || state.lang === 'ko' ? ' ' : ''}${own(exam.examPrompt, '自由短文練習')}</div>
          </div>
          <div class="score">${escapeHtml(r.score)} <span>/ ${escapeHtml(r.maxScore)} ${escapeHtml(tr(pack.unit))}</span></div>
        </div>
        <p class="reason">${own(r.scoreReason)}</p>
        <div class="dims">${(r.dimensions || []).map((d) => `<div class="dim"><b>${own(d.label)} ${escapeHtml(d.score)}/${escapeHtml(d.max)}</b><div>${own(d.note)}</div></div>`).join('')}</div>
        <div class="tips"><strong>這次最優先改善：</strong><ol>${(r.howToImprove || []).map((t) => `<li>${own(t)}</li>`).join('')}</ol></div>
      </section>`
    : '';

  const compareHtml = incCompare
    ? `<section class="box compare-wrap">
        <div class="cols">
          <div>
            <h3>Comparison（原文紅筆與進階標記）</h3>
            <div class="prose" data-no-translate>${$('originalProse').innerHTML}</div>
          </div>
          <div>
            <h3>${escapeHtml($('leftPaneTitle').textContent)}</h3>
            <div class="prose" data-no-translate>${$('modifiedProse').innerHTML}</div>
          </div>
        </div>
        ${inkDataUrl ? `<img src="${inkDataUrl}" class="ink-overlay" alt="Apple Pencil 筆跡" />` : ''}
      </section>`
    : '';

  const basicHtml =
    incBasic && (r.issues || []).length > 0
      ? `<section class="box">
          <h3 style="color:#d92d20;">🔴 第一段｜基本・語法必改（共 ${r.issues.length} 項）</h3>
          ${r.issues
            .map(
              (iss, i) => `<div class="item">
                <div><span class="b-red">${i + 1}</span> <b>${own(iss.category, '文法必改')}</b> ${iss.shortTag ? `<span class="tag-r">${own(iss.shortTag)}</span>` : ''}</div>
                <div class="diff"><span class="old">${escapeHtml(iss.original)}</span> → <span class="new">${escapeHtml(iss.fix)}</span></div>
                <div class="note">${own(iss.reason)}${iss.example ? `<br/><span>例句：</span>${own(iss.example)}` : ''}</div>
              </div>`
            )
            .join('')}
        </section>`
      : '';

  const advHtml =
    incAdv && (r.upgrades || []).length > 0
      ? `<section class="box">
          <h3 style="color:#0f766e;">🟢 第二段｜進階・更好的說法（文法沒錯，但可升級）</h3>
          ${r.upgrades
            .map(
              (up, i) => `<div class="item">
                <div><span class="b-teal">A${i + 1}</span> <b>${own(up.shortTag || up.category, '表達升級')}</b></div>
                <div class="diff"><span>原句：</span>${own(up.original)}<br/>升級：<span class="upg">${own(up.upgraded)}</span></div>
                <div class="note">${own(up.reason)}${up.tip ? `<br/><span>套用：</span>${own(up.tip)}` : ''}</div>
              </div>`
            )
            .join('')}
        </section>`
      : '';

  const activeComment = getComment(rawExam);
  const commentHtml =
    incReport && activeComment
      ? `<section class="box">
          <h3 style="color:#0f766e;">💬 Improvement Comment（教師／自學改善回饋評語）</h3>
          <div data-no-translate style="white-space:pre-wrap;font-size:12px;line-height:1.7;">${escapeHtml(activeComment)}</div>
        </section>`
      : '';

  return `<!DOCTYPE html><html lang="zh-Hant"><head><meta charset="UTF-8"><title>${escapeHtml(titleText)}</title>
<style>
  @page { size: A4; margin: 13mm; }
  * { box-sizing: border-box; -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }
  body { font-family: ${exportFont()}, "Inter", -apple-system, sans-serif; color: #18181b; margin: 0; font-size: 12.5px; line-height: 1.65; }
  .box { border: 1px solid #d4d4ce; border-radius: 10px; padding: 13px 15px; margin-bottom: 12px; page-break-inside: avoid; }
  .top-row { display: flex; justify-content: space-between; align-items: flex-start; gap: 12px; border-bottom: 1px solid #e4e4e0; padding-bottom: 8px; margin-bottom: 8px; }
  .meta { font-weight: 700; font-size: 13px; }
  .prompt { font-size: 11.5px; color: #52525b; margin-top: 3px; }
  .score { font-size: 24px; font-weight: 700; color: #d92d20; background: #fff1f2; border: 1px solid #fda4af; border-radius: 8px; padding: 4px 12px; white-space: nowrap; }
  .score span { font-size: 12px; }
  .dims { display: grid; grid-template-columns: repeat(2, 1fr); gap: 6px; margin: 8px 0; }
  .dim { background: #f8f8f5; border: 1px solid #e4e4e0; padding: 6px 8px; border-radius: 6px; font-size: 11.5px; }
  .tips ol { margin: 4px 0 0; padding-left: 18px; }
  .compare-wrap { position: relative; }
  .cols { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; }
  .cols > div + div { border-left: 1px solid #e4e4e0; padding-left: 14px; }
  h3 { margin: 0 0 8px; font-size: 13px; }
  .prose { white-space: pre-wrap; line-height: 1.9; font-size: 12.5px; }
  .ink-overlay { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: contain; pointer-events: none; }
  .num-badge { display: inline-block; padding: 0 5px; border-radius: 99px; font-size: 10px; font-weight: 700; color: #fff; margin-right: 2px; }
  .num-badge.red { background: #d92d20; }
  .num-badge.yellow { background: #ca8a04; }
  .num-badge.teal { background: #0f766e; border-radius: 4px; }
  .pen-gloss { font-size: 9.5px; font-weight: 700; color: #d92d20; background: #fff1f2; border: 1px solid #fca5a5; border-radius: 3px; padding: 0 3px; margin-right: 2px; vertical-align: super; }
  .err-word { background: rgba(217,45,32,0.13); text-decoration: line-through; text-decoration-color: #1d4ed8; padding: 0 2px; }
  .fix-word, .hl-yellow { background: #fef08a; padding: 0 2px; font-weight: 600; }
  .upg-orig { background: rgba(15,118,110,0.12); border-bottom: 1.5px dashed #0f766e; padding: 0 2px; }
  .upg-new { background: #ccfbf1; border-bottom: 1.5px solid #0f766e; padding: 0 2px; font-weight: 600; }
  .item { border-top: 1px solid #eee; padding: 7px 0; }
  .item:first-of-type { border-top: none; }
  .b-red { display:inline-block; background:#d92d20; color:#fff; border-radius:99px; padding:0 6px; font-size:10.5px; font-weight:700; }
  .b-teal { display:inline-block; background:#0f766e; color:#fff; border-radius:4px; padding:0 5px; font-size:10.5px; font-weight:700; }
  .tag-r { background:#fee2e2; color:#b91c1c; font-size:10.5px; padding:1px 6px; border-radius:4px; margin-left:4px; }
  .diff { margin: 3px 0; }
  .old { background:rgba(217,45,32,0.13); text-decoration:line-through; text-decoration-color:#1d4ed8; padding:0 4px; }
  .new { background:#fef08a; padding:0 4px; font-weight:600; }
  .upg { background:#ccfbf1; color:#0b534d; padding:0 4px; font-weight:600; }
  .note { font-size: 11.5px; color: #3f3f46; }
</style></head><body>${reportHtml}${compareHtml}${basicHtml}${advHtml}${commentHtml}</body></html>`;
}

function syncAiSettingsModalUI() {
  if ($('advProviderSelect')) $('advProviderSelect').value = state.settings.advProvider || 'gemini';
  if ($('geminiKeyInput')) $('geminiKeyInput').value = state.settings.geminiKey || '';
  if ($('openaiKeyInput')) $('openaiKeyInput').value = state.settings.openaiKey || '';
  if ($('claudeKeyInput')) $('claudeKeyInput').value = state.settings.claudeKey || '';
  if ($('customBaseUrlInput')) $('customBaseUrlInput').value = state.settings.customBaseUrl || 'http://localhost:11434/v1';
  if ($('customModelInput')) $('customModelInput').value = state.settings.customModel || 'gemma3:12b';
  if ($('customApiKeyInput')) $('customApiKeyInput').value = state.settings.customApiKey || '';
  if ($('customEndpointBox') && $('advProviderSelect')) {
    $('customEndpointBox').style.display = $('advProviderSelect').value === 'custom' ? 'flex' : 'none';
  }
  if ($('sessionOnlyKeysToggle')) $('sessionOnlyKeysToggle').checked = Boolean(state.settings.sessionOnlyKeys);
  if ($('teachKeyFallbackBox')) $('teachKeyFallbackBox').style.display = 'none';
}

function refreshTemplatePreviews() {
  const exam = getActiveExam();
  if (!exam) return;
  const body = $('customTemplateBody').value || state.customTemplate.body;
  const filled = renderCustomTemplateText(exam, body);
  $('templateLivePreview').textContent = filled;
  $('exportTemplatePreview').textContent = renderCustomTemplateText(exam, state.customTemplate.body);
  $('activeTemplateNameHint').textContent = `目前範本：${state.customTemplate.name || '未命名自訂範本'}`;
}

// --- Event Bindings ---
function initEvents() {
  document.querySelectorAll('dialog.muse-dialog').forEach(bindDialog);

  $('openGoalBtn').addEventListener('click', () => {
    populatePackAndStyleUI();
    $('goalDialog').showModal();
  });

  // Choose your AI (Basic vs Adv.) Modal
  $('openSettingsBtn').addEventListener('click', () => {
    state.aiModalTab = state.settings.provider === 'bridge' ? 'basic' : 'adv';
    syncAiSettingsModalUI();
    $('settingsDialog').showModal();
  });

  document.querySelectorAll('[data-ai-tab]').forEach((b) => {
    b.addEventListener('click', () => {
      state.aiModalTab = b.dataset.aiTab;
      syncAiSettingsModalUI();
    });
  });

  document.querySelectorAll('[data-basic-web]').forEach((card) => {
    card.addEventListener('click', () => {
      state.settings.basicWebAi = card.dataset.basicWeb;
      syncAiSettingsModalUI();
      updateAiBadge();
    });
  });

  $('settingsDialog').addEventListener('close', () => {
    if (state.returnToIntake) {
      state.returnToIntake = false;
      syncIntakeBridgeLabels();
      updateIntakePhotoPreview();
      safeShowModal($('intakeDialog'));
    }
  });

  if ($('lobbyInstallBigBtn')) {
    $('lobbyInstallBigBtn').addEventListener('click', () => {
      renderSkillGuideSteps(state.activeGuideTab || 'geminiWeb');
      safeShowModal($('settingsDialog'));
    });
  }
  if ($('copySkillInstructionsBtn')) {
    $('copySkillInstructionsBtn').addEventListener('click', () => {
      const langRule = getAiLanguageInstruction(state.lang);
      const activePack = resolvePack(state.activePackId);
      const instructions = `# EssayDot (v9.9): Open Two-Tier Red-Pen English Essay Coach

Use the uploaded 'essaydot-all-rubrics.txt' knowledge file (9 public 2026 exam scoring criteria: IELTS Task 1/2, TOEFL 2026, GRE Issue, Taiwan GSAT CEEC, GEPT, Eiken 2024, and Self-Study) whenever the user sends an English essay or handwritten exam photo.
Disclaimer: Independent open-source synthesis of publicly available exam criteria; not affiliated with any exam board.

## Core Rules
1. Confirm the exam standard cleanly:
   - The user's preferred default exam is: **${activePack.name} (${activePack.id})**.
   - If the user names another exam in their message (such as IELTS, TOEFL 2026, GRE, GEPT, Eiken, or Self-Study), switch to that rubric immediately.
   - If the essay's length or style clearly does not match ${activePack.name} and no exam was named, briefly confirm whether to use ${activePack.name} or Self-Study Natural English (daily-en) before applying strict exam penalties.
2. For handwritten photos: transcribe verbatim first (preserve spelling, tense, and grammar errors without silently fixing them). ALWAYS finish the full grading and render the interactive Red-Pen Desk immediately from the uploaded photo(s); never pause waiting for another page (if it ends mid-sentence, grade what is visible and add one short line at the end inviting page 2).
3. Run word-count and paragraph checks before scoring (apply penalties only when stated in that rubric's hardChecks). For each score dimension, quote a few words from the essay as evidence and say what is missing for the next higher band.
4. Strictly separate two tiers:
   - Tier 1 (Must-Fix Errors): objective grammar, spelling, tense, plural, and article errors, plus literal translations that are wrong in English. Every flagged 'original' substring MUST appear verbatim in the student's originalText.
   - Tier 2 (Advanced Upgrades): 3 to 5 grammatically correct sentences upgraded to sound more natural or score higher.
   - Give every Tier 1 item a hint that points to the rule without giving the corrected words.
   - Avoid false corrections: before flagging a Tier 1 error, name the rule it breaks and confirm that a native speaker would call it wrong in this context. If you are not sure, or it is only a matter of style, tone, simple wording, or US vs UK usage, it is not an error. List every real error, but never invent one: if there are none, say so and leave Tier 1 empty. Change only the wrong words in each fix, keep the score, comments, and Tier 1 list consistent, and recheck every Tier 1 item before you answer. Include one short line in the report, in the user's language: AI can get corrections wrong, so ask a teacher or check a dictionary when one looks odd.
5. Write natural, human high-scoring English. Never use em dashes or AI-cliche phrases (delve, tapestry, beacon, testament, in today's fast-paced world).
6. Teach this student: let them try before they see answers (see the try-first step in rule 7). If this chat or project holds earlier essays by the same student, say which weaknesses came back or are gone, and put the recurring ones first; never guess at a history you cannot see. Automatically include: (a) Before/After comparison, (b) one original same-topic high-scoring model essay + 3 paragraph-structure notes + 3 bespoke topic-matched sentence patterns, and (c) 4 fresh 4-option multiple-choice questions targeting this essay's errors, or its upgrades when there are no errors (for gsat-en or argument essays with weak content/organization such as 3/5 or lower, reserve 1 of the 4 questions for choosing the best topic or paragraph-2 transition sentence with 4 options: too general, off topic, too detailed, and just right; strictly 1 correct answer).
7. Standalone Visual Red-Pen Desk Web App (NO external website needed, NO plain-text Document Canvas, NO generated image, NO wall of plain Markdown): Keep chat text ultra-short (max 5 lines: score summary + top 3 fixes + 1-line reminder of the other 8 built-in exams: GSAT, IELTS Task 1/2, TOEFL 2026, GRE Issue, GEPT Int./High-Int., GEPT Elementary, Eiken 2024, Self-Study). NEVER dump the full OCR, Tier 1/2 lists, model essay, or quiz as plain chat Markdown, and NEVER open a plain-text Document editor or generate an image instead of HTML. ALWAYS immediately build ONE runnable, self-contained interactive <!DOCTYPE html>...</html> web app (in Gemini Canvas HTML/Code Preview, Claude Artifacts, or ChatGPT Canvas; in Gemini Web, if Canvas is not toggled on yet, put a 1-line reminder at the top and still emit the complete single-file HTML inside a \`\`\`html block) featuring:
   - Warm archival paper style (#FCFBF8 background, #FFFFFF cards, #C8372D red pen, #1B6B61 teal upgrades, #FEF9C3 amber fixes).
   - A compact 9-Exam Switcher Strip right below the header highlighting the active exam and listing the other 8 supported exams so the user can always see what else they can grade (clicking another exam copies or displays a 1-line switch prompt).
   - Score header with dimension pills and top 3 actionable fixes.
   - A try-first step before any answers: up to 3 sentences with the wrong part marked, each with its hint and an input box, then a button that shows the answers and a button that skips. Until then, hide the tips, corrections, rewrite, model essay, and quiz, and do not give corrected words in the chat or score comments. Leave this step out if the user wants the answers right away or is grading someone else's essay.
   - Side-by-side 2-column Before vs After Desk: Left column = verbatim originalText with numbered red strikethrough tags (#1, #2); Right column lets the user toggle between Grammar-Fixed Only and Upgraded Rewrite.
   - Tier 1 (Must-Fix) and Tier 2 (Upgrades) breakdown cards.
   - Same-Topic High-Scoring Model Essay + 3 structure notes + 3 topic-matched sentence patterns.
   - Interactive 4-Choice Targeted Practice Quiz with clickable options and a working Check Answers button.
   - Both a "Save Standalone HTML" button (downloads the complete HTML file so users can print/save PDF outside sandboxed preview iframes) and a Print button.

The last section of 'essaydot-all-rubrics.txt' has optional helper packs for current AI limits. Read a pack only when its "Skip when" test fails.

## Output Language
${langRule}`;
      const ok = copyTextSyncFallback(instructions);
      const st = $('skillCopyStatus');
      if (st) {
        st.style.display = 'block';
        st.textContent = ok
          ? '✅ 已複製 AI 老師指令！直接貼進 Gemini「自訂 → 技能 → 手動建立」、Claude「專案」或 ChatGPT「專案」的指令欄，再點右邊下載「② 9 考試知識檔 (.txt)」上傳即可。'
          : '⚠️ 瀏覽器擋了自動複製，請改用單科 .md 下載或 HTTPS 正式站再試。';
      }
      showToast(ok ? '✅ 已複製 AI 老師設定指令！' : '請改用下載 .md');
    });
  }
  document.querySelectorAll('[data-guide-tab]').forEach((b) => {
    b.addEventListener('click', () => renderSkillGuideSteps(b.dataset.guideTab));
  });

  // Build & Download Bespoke Single-Exam Skill (.md) for Gemini Skills / Claude Projects / ChatGPT Projects / Claude Code
  if ($('downloadCustomSkillBtn')) {
    $('downloadCustomSkillBtn').addEventListener('click', () => {
      const packId = $('intakePackSelect')?.value || state.activePackId || 'gsat-en';
      const pack = resolvePack(packId);
      const customNote = ($('intakeTeacherNote')?.value || state.teacherNote || '').trim();
      const basePrompt = buildQuickHumanPrompt(pack.id, '', '', true, {
        lang: state.lang,
        teacherNote: customNote,
        includeWorkbenchJson: true
      });
      const skillMd = `---\nname: essaydot-${pack.id}\nversion: "9.9"\ndescription: Custom EssayDot red-pen grading skill for ${pack.name} (${RUBRIC_FRAMEWORK_VERSION}).\n---\n\n# EssayDot Custom Skill: ${pack.name}\n\nWhenever the user uploads an exam photo or pastes an English essay, follow the public 2026 scoring criteria below (independent open-source synthesis; not affiliated with any exam board):\n\n${basePrompt}\n\n## Standalone Same-Topic Model Essay & Visual Desk\nAlways include one natural same-topic high-scoring model essay (no em dashes, no AI cliches), 3 structure notes, 3 topic-matched sentence patterns, and 4 targeted 4-choice quiz questions, rendered as a self-contained HTML Artifact/Canvas with a Save Standalone HTML button for PDF printing.\n`;
      const blob = new Blob([skillMd], { type: 'text/markdown;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `essaydot-${pack.id}-skill.md`;
      a.click();
      setTimeout(() => URL.revokeObjectURL(url), 2500);
      showToast(`📝 已打包「${pack.shortName}」專屬 Skill (.md)！可直接上傳 Claude Projects / Custom GPT`);
    });
  }

  if ($('intakeOpenSkillHubBtn')) {
    $('intakeOpenSkillHubBtn').addEventListener('click', () => {
      state.returnToIntake = Boolean($('intakeDialog')?.open);
      safeShowModal($('settingsDialog'));
    });
  }

  // Lobby & Desk View Navigation + 4-Language Switcher
  const handleLangChange = (newLang) => {
    state.lang = newLang;
    state.essayIssueTags.clear();
    state.pendingStylePrompt = '';
    ['modelPromptPreviewWrap', 'practicePromptPreviewWrap'].forEach((id) => { if ($(id)) $(id).style.display = 'none'; });
    localStorage.setItem('essaydot_lang', newLang);
    const order = LOCALE_CARD_ORDER[newLang] || LOCALE_CARD_ORDER['zh-TW'];
    state.lobbySelectedPack = order[0];
    // A sample we opened ourselves follows the language; one the user picked stays.
    if (state.autoSampleId && state.activeExamId === state.autoSampleId) openDefaultSample();
    applyLanguageUI();
    renderAll();
    translateTree(document.body);
    showToast(getT().langChangedToast);
  };
  $('lobbyLangSelect').addEventListener('change', (e) => handleLangChange(e.target.value));
  $('deskLangSelect').addEventListener('change', (e) => handleLangChange(e.target.value));
  if ($('lobbyAiBtn')) {
    $('lobbyAiBtn').addEventListener('click', () => {
      state.aiModalTab = state.settings.provider === 'bridge' ? 'basic' : 'adv';
      syncAiSettingsModalUI();
      $('settingsDialog').showModal();
    });
  }
  if ($('lobbySkipBtn')) $('lobbySkipBtn').addEventListener('click', () => enterDesk());
  $('lobbyAllPacksBtn').addEventListener('click', () => {
    populatePackAndStyleUI();
    $('goalDialog').showModal();
  });
  $('lobbySampleBigBtn').addEventListener('click', () => enterDesk(state.lobbySelectedPack, false, true));
  $('lobbyGradeBigBtn').addEventListener('click', () => {
    if (typeof window.openIntakeDialogForPack === 'function') window.openIntakeDialogForPack(state.lobbySelectedPack);
  });
  $('lobbyAboutBtn').addEventListener('click', () => $('aboutPrivacyDialog').showModal());
  // Visual Illustrated Beginner Guide ("不會用請教我")
  ['lobbyHowToBtn', 'deskHowToBtn'].forEach((id) => {
    if ($(id)) $(id).addEventListener('click', () => safeShowModal($('howToGuideDialog')));
  });
  if ($('howToGoSampleBtn')) {
    $('howToGoSampleBtn').addEventListener('click', () => {
      $('howToGuideDialog').close();
      enterDesk(state.lobbySelectedPack || state.activePackId || 'gsat-en', false, true);
    });
  }
  if ($('howToGoTryBtn')) {
    $('howToGoTryBtn').addEventListener('click', () => {
      $('howToGuideDialog').close();
      if (typeof window.openIntakeDialogForPack === 'function') {
        window.openIntakeDialogForPack(state.lobbySelectedPack || state.activePackId || 'gsat-en');
      }
    });
  }
  if ($('howToGoInstallBtn')) {
    $('howToGoInstallBtn').addEventListener('click', () => {
      $('howToGuideDialog').close();
      renderSkillGuideSteps(state.activeGuideTab || 'geminiWeb');
      safeShowModal($('settingsDialog'));
    });
  }
  $('toggleReportDetailsBtn').addEventListener('click', () => {
    const box = $('reportDetailsDrawer');
    const opening = box.style.display === 'none';
    box.style.display = opening ? 'block' : 'none';
    const t = getT();
    $('toggleReportDetailsBtn').textContent = opening ? t.btnReportDetailsOpen : t.btnReportDetails;
  });
  $('backToLobbyBtn').addEventListener('click', () => showLobby());
  $('menuBackLobbyBtn').addEventListener('click', () => {
    $('moreMenuPop').style.display = 'none';
    showLobby();
  });
  window.addEventListener('popstate', () => {
    if (location.hash === '#desk') {
      if (state.view !== 'desk') enterDesk(null, true);
    } else if (state.view !== 'lobby') {
      showLobby(true);
    }
  });
  window.addEventListener('hashchange', () => {
    if (location.hash === '#desk') {
      if (state.view !== 'desk') enterDesk(null, true);
    } else if (state.view !== 'lobby') {
      showLobby(true);
    }
  });

  // ③ Import Format Template Modal
  $('openTemplateBtn').addEventListener('click', () => {
    $('customTemplateName').value = showTemplateText('name', state.customTemplate.name || '');
    $('customTemplateBody').value = showTemplateText('body', state.customTemplate.body || '');
    refreshTemplatePreviews();
    $('templateDialog').showModal();
  });

  document.querySelectorAll('[data-tpl-preset]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const p = TEMPLATE_PRESETS[btn.dataset.tplPreset];
      if (!p) return;
      $('customTemplateName').value = tr(p.name);
      $('customTemplateBody').value = tr(p.body);
      refreshTemplatePreviews();
      showToast(`已載入內建格式：${p.name}`);
    });
  });

  $('uploadTemplateFileBtn').addEventListener('click', () => $('templateFileInput').click());
  $('templateFileInput').addEventListener('change', async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const text = await file.text();
    $('customTemplateName').value = file.name.replace(/\.[^.]+$/, '');
    $('customTemplateBody').value = text;
    refreshTemplatePreviews();
    showToast(`已匯入格式檔：${file.name}`);
  });

  $('customTemplateBody').addEventListener('input', refreshTemplatePreviews);

  $('saveTemplateBtn').addEventListener('click', () => {
    const name = $('customTemplateName').value.trim();
    const body = $('customTemplateBody').value;
    state.customTemplate.name = findPresetText('name', name) || name || '自訂匯入格式';
    state.customTemplate.body = findPresetText('body', body) || body;
    saveState();
    $('templateDialog').close();
    $('exportFormatSelect').value = 'custom-template';
    $('visualExportOptions').style.display = 'none';
    $('customExportPreviewBox').style.display = 'flex';
    refreshTemplatePreviews();
    $('exportDialog').showModal();
    showToast('已儲存自訂輸出格式！');
  });

  $('copyFormatAiPromptBtn').addEventListener('click', () => {
    const exam = getActiveExam();
    if (!exam) return;
    const rawFmt = $('customTemplateBody').value.trim();
    const shown = localizeExam(exam);
    const prompt = localizePrompt(tr(`請幫我把以下英文作文批改資料，嚴格依照我提供的「指定輸出格式範本」排版輸出（保留範本的標題、欄位與順序，缺漏資訊可留白供簽名）：

【指定輸出格式範本】
${rawFmt}

【本次批改資料 JSON】
${JSON.stringify({ examNum: shown.number, studentName: shown.studentName, examPrompt: shown.examPrompt, ...shown.result }, null, 2)}`), state.lang, [rawFmt]);
    const ok = copyTextSyncFallback(prompt);
    showToast(ok ? '已複製「AI 照此格式排版」指令，貼到你的 AI 即可！' : '無法自動複製，請改用 HTTPS 正式站再試');
  });

  // ② PDF Export & Format Output Modal
  $('openExportBtn').addEventListener('click', () => {
    const isCustom = $('exportFormatSelect').value === 'custom-template';
    $('visualExportOptions').style.display = isCustom ? 'none' : 'flex';
    $('customExportPreviewBox').style.display = isCustom ? 'flex' : 'none';
    refreshTemplatePreviews();
    $('exportDialog').showModal();
  });

  $('exportFormatSelect').addEventListener('change', (e) => {
    const isCustom = e.target.value === 'custom-template';
    $('visualExportOptions').style.display = isCustom ? 'none' : 'flex';
    $('customExportPreviewBox').style.display = isCustom ? 'flex' : 'none';
    refreshTemplatePreviews();
  });

  $('jumpEditTemplateBtn').addEventListener('click', () => {
    $('exportDialog').close();
    $('openTemplateBtn').click();
  });

  $('doPdfExportBtn').addEventListener('click', () => {
    const exam = getActiveExam();
    if (!exam) return;
    // All user strings in buildPrintableHtmlDocument are escaped via escapeHtml().
    // Avoid inline <script> inside the blob (blocked by CSP script-src 'self'); trigger print from parent load event instead.
    const rawHtml = buildPrintableHtmlDocument(exam);
    const hintBar = '<div class="no-print" style="margin-bottom:14px;padding:8px 12px;border-radius:8px;background:#fef9c3;border:1px solid #d97706;color:#92400e;font-size:12px;">🖨️ 若列印視窗未自動彈出，請直接按 <strong>Cmd+P / Ctrl+P</strong>（iPad 請點分享 → 列印）儲存為 PDF。</div>';
    const printableHtml = trHtml(rawHtml.replace('<body>', `<body>${hintBar}`));
    const blob = new Blob([printableHtml], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const printWin = window.open(url, '_blank');
    if (printWin) {
      printWin.addEventListener('load', () => {
        setTimeout(() => {
          try { printWin.print(); } catch {}
        }, 250);
      });
    } else {
      showToast('⚠️ 瀏覽器攔截了列印分頁，請允許彈出視窗或改用 Word / 複製文字匯出');
    }
    setTimeout(() => URL.revokeObjectURL(url), 60000);
  });

  $('doWordExportBtn').addEventListener('click', () => {
    const exam = getActiveExam();
    if (!exam) return;
    const html = trHtml(buildPrintableHtmlDocument(exam));
    const blob = new Blob(['\ufeff', html], { type: 'application/msword;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `EssayDot-#${exam.number}-${exam.studentName || 'essay'}.doc`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 2500);
    showToast('📘 已下載 Word 可編輯檔 (.doc)');
  });

  $('doCopyTextExportBtn').addEventListener('click', () => {
    const exam = getActiveExam();
    if (!exam) return;
    const out = renderCustomTemplateText(exam, state.customTemplate.body);
    const ok = copyTextSyncFallback(out);
    showToast(ok ? '📋 已依照格式複製完整文字！' : '請先切到預覽框手動拷貝');
  });

  $('resetDemoBtn').addEventListener('click', () => {
    if (!confirm(tr('要把內建範例恢復成原本的樣子嗎？你在範例上改過的內容會不見，自己的作文會保留。'))) return;
    $('settingsDialog').close();
    resetSamples();
  });

  const syncIntakeBridgeLabels = () => {
    const hasDirectConfigured =
      state.settings.provider === 'custom' ||
      (state.settings.provider === 'gemini' && Boolean(state.settings.geminiKey)) ||
      (state.settings.provider === 'openai' && Boolean(state.settings.openaiKey)) ||
      (state.settings.provider === 'claude' && Boolean(state.settings.claudeKey));

    // Clean 2-route selector: 'copy' (100% Free Prompt Copy + Optional Paste-Back) OR 'direct' (Own API Key / Local Ollama)
    const activeRoute = state.intakeRoute || (hasDirectConfigured ? 'direct' : 'copy');
    state.intakeRoute = activeRoute;
    state.trial.activeMode = false;
    const isDirect = activeRoute === 'direct';

    document.querySelectorAll('[data-flow-ai]').forEach((b) => {
      b.classList.toggle('active', b.dataset.flowAi === activeRoute);
    });
    if ($('directInputSection')) $('directInputSection').style.display = isDirect ? 'flex' : 'none';
    if ($('flowCopyPanel')) $('flowCopyPanel').style.display = isDirect ? 'none' : 'flex';
    if ($('flowDirectPanel')) $('flowDirectPanel').style.display = isDirect ? 'flex' : 'none';
    if ($('plainSelfAiBox')) $('plainSelfAiBox').style.display = 'none';

    const directSt = $('intakeDirectStatus');
    if (directSt) {
      if (state.settings.provider === 'custom') {
        directSt.textContent = `🟢 本機 / 自訂端點：${state.settings.customModel || 'Ollama'}`;
      } else if (hasDirectConfigured) {
        directSt.textContent = `🟢 已連線 ${state.settings.provider.toUpperCase()} API（直接一鍵批改）`;
      } else {
        directSt.textContent = '尚未填入 API Key 或本機 Ollama（30 秒可免費領 Gemini Key）';
      }
    }
    const runBtn = $('runGradingBtn');
    if (runBtn) {
      runBtn.style.display = isDirect ? 'inline-flex' : 'none';
      runBtn.textContent = '✨ 直接開始紅筆批改';
    }
  };
  window.syncIntakeBridgeLabelsGlobal = syncIntakeBridgeLabels;

  async function refreshTrialStatus() {
    // Pure static 3-route architecture: no server trial quota required
    state.trial.checked = true;
    state.trial.enabled = false;
    state.trial.activeMode = false;
    syncIntakeBridgeLabels();
  }

  document.querySelectorAll('[data-flow-ai]').forEach((b) => {
    b.addEventListener('click', () => {
      const mode = b.dataset.flowAi === 'direct' ? 'direct' : 'copy';
      state.intakeRoute = mode;
      state.trial.activeMode = false;
      if (mode === 'direct') {
        state.settings.mode = 'adv';
        if (state.settings.provider === 'bridge') {
          state.settings.provider = state.settings.advProvider || 'gemini';
        }
      }
      saveState();
      updateAiBadge();
      syncIntakeBridgeLabels();
    });
  });

  const buildCurrentCopyPrompt = () => {
    const packId = $('intakePackSelect').value;
    const includeWorkbenchJson = Boolean($('includeWorkbenchJsonChk')?.checked ?? true);
    const rewriteStyleId = $('intakeStyleSelect')?.value || 'exam';
    const customStyle = ($('intakeCustomStyleInput')?.value || '').trim();
    // In Free AI route, user attaches exam photo or pastes essay directly inside their own AI app
    return buildQuickHumanPrompt(packId, '', $('intakePrompt').value.trim(), false, {
      lang: state.lang,
      teacherNote: $('intakeTeacherNote').value.trim() || state.teacherNote,
      rewriteStyleId,
      customStyle,
      includeWorkbenchJson
    });
  };

  if ($('intakeStyleSelect')) {
    const syncIntakeCustomStyle = () => {
      const isCustom = $('intakeStyleSelect').value === 'custom';
      if ($('intakeCustomStyleField')) $('intakeCustomStyleField').style.display = isCustom ? 'flex' : 'none';
    };
    $('intakeStyleSelect').addEventListener('change', () => {
      syncIntakeCustomStyle();
      if ($('intakeStyleSelect').value === 'custom') $('intakeCustomStyleInput')?.focus();
    });
    syncIntakeCustomStyle();
  }

  if ($('copyPlainSelfAiBtn')) {
    $('copyPlainSelfAiBtn').addEventListener('click', () => {
      const prompt = buildCurrentCopyPrompt();
      const box = $('plainSelfAiBox');
      const ta = $('plainSelfAiTextarea');
      const st = $('plainSelfAiStatus');
      if (box) box.style.display = 'block';
      const ok = copyTextSyncFallback(prompt, ta);
      if (st) {
        st.textContent = window.isSecureContext
          ? `✅ 已複製好標準提示詞（${prompt.length} 字），直接貼去免費 Gemini / ChatGPT / Claude 即可（有照片順便附圖）！`
          : ok
            ? `📋 已選取並複製（${prompt.length} 字）。直接貼給你的 AI 即可（內網 HTTP 下若沒貼出文字，請點藍底框「拷貝」）。`
            : `⚠️ 已全選下方提示詞（${prompt.length} 字），請點「拷貝」再貼給你的 AI！`;
      }
      showToast(ok ? `📋 已複製提示詞（${prompt.length} 字），貼給你的 AI 即可！` : '已全選提示詞，請點「拷貝」');
    });
  }

  if ($('downloadPromptTxtBtn')) {
    $('downloadPromptTxtBtn').addEventListener('click', () => {
      const packId = $('intakePackSelect').value;
      const prompt = buildCurrentCopyPrompt();
      const blob = new Blob([prompt], { type: 'text/plain;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `EssayDot-${packId}-prompt.txt`;
      a.click();
      setTimeout(() => URL.revokeObjectURL(url), 2500);
      showToast('⬇️ 已下載批改提示詞 (.txt)！');
    });
  }

  if ($('applyPasteBackBtn')) {
    $('applyPasteBackBtn').addEventListener('click', async () => {
      const statusEl = $('pasteBackStatus');
      const setInlineStatus = (msg, isError = false) => {
        if (!statusEl) return;
        statusEl.style.display = 'block';
        statusEl.style.background = isError ? '#fef2f2' : '#f0fdfa';
        statusEl.style.border = isError ? '1px solid #fecaca' : '1px solid #99f6e4';
        statusEl.style.color = isError ? '#b91c1c' : '#0f766e';
        statusEl.textContent = msg;
      };
      const raw = ($('pasteBackInput')?.value || '').trim();
      if (!raw) {
        setInlineStatus('⚠️ 請先把 Gemini / ChatGPT / Claude 的回覆貼到上方文字框，再點這顆按鈕。', true);
        return;
      }
      try {
        const parsed = extractJsonFromText(raw);
        const rescued = Boolean(parsed._rescuedTruncated);
        delete parsed._rescuedTruncated;
        const packId = $('intakePackSelect').value || state.activePackId;
        const promptNote = $('intakePrompt').value.trim();
        const names = ($('intakeStudentNames')?.value || '').split(/[,，、\n]/).map((s) => s.trim()).filter(Boolean);
        let photoUrl = null;
        if (state.relayedPhotos.length > 0) {
          photoUrl = state.relayedPhotos[0].dataUrl;
        } else if (state.selectedPhotoFiles.length > 0) {
          photoUrl = await fileToDataUrl(state.selectedPhotoFiles[0]);
        }
        addNewExam(packId, names[0] || '', promptNote, photoUrl, parsed);
        state.selectedPhotoFiles = [];
        state.relayedPhotos = [];
        if ($('pasteBackInput')) $('pasteBackInput').value = '';
        if ($('intakeEssayText')) $('intakeEssayText').value = '';
        if (statusEl) statusEl.style.display = 'none';
        $('intakeDialog').close();
        if (state.view !== 'desk') enterDesk(packId);
        showToast(
          rescued
            ? '✨ 偵測到 AI 尾端些微截斷，已自動搶救並展開左右 Before / After 紅筆書桌！'
            : '✨ 已展開左右 Before / After 紅筆書桌，並存進累計歷史紀錄！'
        );
      } catch (err) {
        setInlineStatus(`⚠️ ${tr(err.message)}`, true);
      }
    });
  }

  if ($('trialJumpKeyBtn')) {
    $('trialJumpKeyBtn').addEventListener('click', () => {
      state.returnToIntake = Boolean($('intakeDialog')?.open);
      state.trial.activeMode = false;
      state.aiModalTab = 'adv';
      state.settings.mode = 'adv';
      state.settings.provider = 'gemini';
      syncAiSettingsModalUI();
      safeShowModal($('settingsDialog'));
    });
  }
  if ($('trialJumpFreeWebBtn')) {
    $('trialJumpFreeWebBtn').addEventListener('click', () => {
      state.trial.activeMode = false;
      state.settings.mode = 'basic';
      state.settings.provider = 'bridge';
      syncIntakeBridgeLabels();
    });
  }

  document.querySelectorAll('[data-intake-web-ai]').forEach((b) => {
    b.addEventListener('click', () => {
      state.settings.mode = 'basic';
      state.settings.provider = 'bridge';
      state.settings.basicWebAi = b.dataset.intakeWebAi;
      saveState();
      updateAiBadge();
      syncIntakeBridgeLabels();
    });
  });

  if ($('intakeOpenSettingsBtn')) {
    $('intakeOpenSettingsBtn').addEventListener('click', () => {
      state.returnToIntake = Boolean($('intakeDialog')?.open);
      safeShowModal($('settingsDialog'));
    });
  }

  const switchIntakeTab = (mode) => {
    document.querySelectorAll('[data-intake-tab]').forEach((b) => {
      b.classList.toggle('active', b.dataset.intakeTab === mode);
    });
    if ($('intakePhotoPanel')) $('intakePhotoPanel').style.display = mode === 'photo' ? 'flex' : 'none';
    if ($('intakeTextPanel')) $('intakeTextPanel').style.display = mode === 'text' ? 'flex' : 'none';
  };
  document.querySelectorAll('[data-intake-tab]').forEach((b) => {
    b.addEventListener('click', () => switchIntakeTab(b.dataset.intakeTab));
  });

  window.openIntakeDialogForPack = (packId = null, prefillPrompt = '') => {
    if (packId) state.activePackId = packId;
    populatePackAndStyleUI();
    if (packId && $('intakePackSelect')) $('intakePackSelect').value = resolvePack(packId).id;
    // Keep any already-uploaded or QR-relayed photos intact until grading finishes!
    updateIntakePhotoPreview();
    $('intakeTeacherNote').value = state.teacherNote;
    if (prefillPrompt && $('intakePrompt')) $('intakePrompt').value = prefillPrompt;
    const optDet = $('intakeOptionalDetails');
    if (optDet) optDet.open = Boolean(prefillPrompt);
    const deskDet = $('deskBridgeDetails');
    if (deskDet) deskDet.open = false;
    const hasStagedPhotos = state.selectedPhotoFiles.length > 0 || state.relayedPhotos.length > 0;
    switchIntakeTab(prefillPrompt && !hasStagedPhotos ? 'text' : 'photo');
    syncIntakeBridgeLabels();
    refreshTrialStatus();
    safeShowModal($('intakeDialog'));
  };

  $('openIntakeBtn').addEventListener('click', () => window.openIntakeDialogForPack());

  if ($('photoDropzone')) $('photoDropzone').addEventListener('click', () => $('photoInput')?.click());
  if ($('photoInput')) {
    $('photoInput').addEventListener('change', (e) => {
      state.selectedPhotoFiles = Array.from(e.target.files || []).slice(0, 10);
      state.relayedPhotos = [];
      updateIntakePhotoPreview();
    });
  }

  if ($('intakeEssayText')) {
    $('intakeEssayText').addEventListener('input', (e) => {
      const wc = countWords(e.target.value);
      const hint = $('wordCountHint');
      if (hint) {
        hint.textContent = `${wc} / ${MAX_SHORT_ESSAY_WORDS} words` + (wc > MAX_SHORT_ESSAY_WORDS ? '（超過短文建議上限）' : '');
        hint.style.color = wc > MAX_SHORT_ESSAY_WORDS ? 'var(--red-pen)' : 'var(--ink-muted)';
      }
    });
  }

  // Web AI Launch Fallback Modal Buttons
  $('webAiReCopyBtn').addEventListener('click', () => {
    const box = $('webAiLaunchPromptBox');
    const ok = copyTextSyncFallback(box.value, box);
    showToast(ok ? `✅ 複製成功（${box.value.length} 字）！` : '請長按上方文字框點「拷貝」');
  });
  $('webAiChangeBtn').addEventListener('click', () => {
    $('webAiLaunchDialog').close();
    renderSkillGuideSteps(state.activeGuideTab || 'geminiWeb');
    safeShowModal($('settingsDialog'));
  });

  // Inline student name mapping
  $('studentNameInput').addEventListener('change', (e) => {
    const exam = getActiveExam();
    if (!exam) return;
    exam.studentName = e.target.value.trim();
    saveState();
    renderBatchPills();
    renderHistory();
  });

  // Independent Tier Switches (Basic 🔴 & Advanced 🟢)
  $('toggleBasic').addEventListener('change', (e) => {
    state.showBasic = e.target.checked;
    renderComparison(getActiveExam());
    resizeAndRedrawCanvas();
  });
  $('toggleAdvanced').addEventListener('change', (e) => {
    state.showAdvanced = e.target.checked;
    renderComparison(getActiveExam());
    resizeAndRedrawCanvas();
  });

  // Advanced Mode Switch (a. 3-5 sentences vs b. full essay style rewrite)
  document.querySelectorAll('[data-upgrade-mode]').forEach((b) => {
    b.addEventListener('click', () => {
      state.upgradeMode = b.dataset.upgradeMode;
      renderComparison(getActiveExam());
      resizeAndRedrawCanvas();
    });
  });

  // Rewrite Style Selector
  $('rewriteStyleSelect').addEventListener('change', (e) => {
    state.rewriteStyleId = e.target.value;
    renderComparison(getActiveExam());
    resizeAndRedrawCanvas();
  });
  $('customStyleInput').addEventListener('input', (e) => {
    state.customStyle = e.target.value;
  });
  $('generateStyleBtn').addEventListener('click', (e) => {
    runStyleOrDirectiveUpdate(e.currentTarget);
  });

  // Teacher Directives Drawer
  $('teacherDrawerBtn').addEventListener('click', () => {
    $('teacherDrawer').classList.toggle('open');
  });
  $('closeTeacherDrawerBtn').addEventListener('click', () => {
    $('teacherDrawer').classList.remove('open');
  });
  $('teacherNoteInput').addEventListener('input', (e) => {
    state.teacherNote = e.target.value;
  });
  $('teacherMicBtn').addEventListener('click', (e) => {
    startSpeechToInput($('teacherNoteInput'), e.currentTarget, '🎤 用講的');
  });
  $('applyDirectiveBtn').addEventListener('click', (e) => {
    runStyleOrDirectiveUpdate(e.currentTarget);
  });

  // Zero-Cost Bridge Paste-Back Modal for Style / Teacher Update
  $('reCopyStylePromptBtn').addEventListener('click', () => {
    if (!state.pendingStylePrompt) return;
    const promptBox = $('styleBridgePromptBox');
    const copyStatus = $('styleBridgeCopyStatus');
    if (promptBox && promptBox.value !== state.pendingStylePrompt) {
      promptBox.value = state.pendingStylePrompt;
    }
    const ok = copyTextSyncFallback(state.pendingStylePrompt, promptBox);
    if (copyStatus) {
      copyStatus.style.color = ok ? '#0f766e' : '#b45309';
      copyStatus.textContent = ok
        ? `✅ 已重新複製風格重寫指令（${state.pendingStylePrompt.length} 字）！`
        : '⚠️ 無法自動複製，請長按下方文字框「全選 → 複製」。';
    }
    showToast(ok ? '已重新複製風格重寫指令' : '請從下方文字框手動複製');
  });
  $('applyStyleBridgeBtn').addEventListener('click', () => {
    const exam = getActiveExam();
    if (!exam) return;
    const applyStatus = $('styleBridgeApplyStatus');
    const raw = ($('styleBridgeJsonInput')?.value || '').trim();
    if (!raw) {
      if (applyStatus) {
        applyStatus.style.display = 'block';
        applyStatus.style.background = '#fef2f2';
        applyStatus.style.color = '#991b1b';
        applyStatus.style.border = '1px solid #fecaca';
        applyStatus.textContent = '⚠️ 請先把 AI 回覆的風格重寫結果（含 JSON）貼到上方輸入框，再按套用。';
      }
      return;
    }
    try {
      const parsed = extractAnyJsonFromText(raw);
      applyUpgradePayloadToExam(exam, parsed);
      if (applyStatus) {
        applyStatus.style.display = 'none';
        applyStatus.textContent = '';
      }
      $('styleBridgeDialog').close();
      showToast('✨ 已更新進階改寫與指定風格！');
    } catch (err) {
      if (applyStatus) {
        applyStatus.style.display = 'block';
        applyStatus.style.background = '#fef2f2';
        applyStatus.style.color = '#991b1b';
        applyStatus.style.border = '1px solid #fecaca';
        applyStatus.textContent = `⚠️ 解析失敗：${tr(err.message)}`;
      }
      showToast(`⚠️ JSON 解析失敗：${tr(err.message)}`);
    }
  });

  $('selfQuizToggle').addEventListener('change', (e) => {
    state.selfQuizMode = e.target.checked;
    state.revealedQuizIds.clear();
    renderComparison(getActiveExam());
  });

  const collapseAllGrammar = (scrollBack = false) => {
    const exam = getActiveExam();
    if (!exam) return;
    state.expandedGrammarIds.clear();
    state.activeInlineAskId = null;
    state.selectedKeyId = null;
    renderComparison(exam);
    document.querySelectorAll('#grammarList .grammar-item.expanded').forEach((el) => el.classList.remove('expanded'));
    if (scrollBack) {
      const sec = $('grammarSection');
      if (sec) sec.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    showToast('已全部收合');
  };

  $('expandAllGrammarBtn').addEventListener('click', () => {
    const exam = getActiveExam();
    if (!exam) return;
    (exam.result.issues || []).forEach((_, i) => state.expandedGrammarIds.add(`iss-${i}`));
    (exam.result.upgrades || []).forEach((_, i) => state.expandedGrammarIds.add(`upg-${i}`));
    const activeStyle = getActiveStyleObj(exam);
    (activeStyle.entry?.highlights || []).forEach((_, i) => state.expandedGrammarIds.add(`hl-${i}`));
    renderComparison(exam);
    showToast(`已全部展開（共 ${state.expandedGrammarIds.size} 項）`);
  });

  $('collapseAllGrammarBtn').addEventListener('click', () => collapseAllGrammar(false));
  $('collapseAllBottomBtn').addEventListener('click', () => collapseAllGrammar(true));

  // 5 Fixed Main Desk Folder Tabs (Exam Analysis / Model & Patterns / Grammar Practice / Improvement Comment / Historical Record)
  document.querySelectorAll('[data-desk-tab]').forEach((b) => {
    b.addEventListener('click', () => {
      state.activeDeskTab = b.dataset.deskTab;
      applyDeskTabUI();
      const exam = getActiveExam();
      if (state.activeDeskTab === 'history') {
        renderHistory();
        return;
      }
      if (!exam) return;
      if (state.activeDeskTab === 'analysis') resizeAndRedrawCanvas();
      if (state.activeDeskTab === 'models') renderModelsTab(exam);
      if (state.activeDeskTab === 'practice') renderPracticeTab(exam);
      if (state.activeDeskTab === 'comment') renderCommentTab(exam);
    });
  });

  // Tab 2: Same-Topic Model Essay & AI-Suggested Sentence Patterns
  if ($('reopenModelFlowBtn')) {
    $('reopenModelFlowBtn').addEventListener('click', () => {
      const d = $('modelImportDrawer');
      if (d) d.style.display = d.style.display === 'none' ? 'flex' : 'none';
    });
  }
  if ($('closeModelImportBtn')) {
    $('closeModelImportBtn').addEventListener('click', () => {
      if ($('modelImportDrawer')) $('modelImportDrawer').style.display = 'none';
    });
  }
  $('toggleSavedPatternsBtn').addEventListener('click', () => {
    const d = $('savedPatternsDrawer');
    d.style.display = d.style.display === 'none' ? 'flex' : 'none';
    renderSavedPatternsDrawer();
  });
  if ($('speakModelBtn')) {
    $('speakModelBtn').addEventListener('click', () => {
      const exam = getActiveExam();
      if (!exam) return;
      const mp = getExamModelPack(exam);
      speakText(mp.modelText || '', 'en-US');
    });
  }
  $('modelLibrarySelect').addEventListener('change', (e) => {
    const exam = getActiveExam();
    if (!exam) return;
    const picked = state.modelLibrary.find((m) => m.id === e.target.value);
    if (!picked) return;
    if (DEMO_MODEL_PACKS[exam.id] && DEMO_MODEL_PACKS[exam.id].modelId === picked.id) {
      exam.modelPack = null;
    } else {
      exam.modelPack = {
        ...getExamModelPack(exam),
        modelId: picked.id,
        modelTitle: picked.title,
        modelText: picked.text
      };
    }
    saveState();
    renderModelsTab(exam);
    showToast(`已切換範文：${picked.title}`);
  });
  if ($('pickModelPhotoBtn')) $('pickModelPhotoBtn').addEventListener('click', () => $('modelPhotoInput')?.click());
  $('modelPhotoInput').addEventListener('change', (e) => {
    const f = e.target.files && e.target.files[0];
    if (!f) return;
    const reader = new FileReader();
    reader.onload = () => {
      state.modelPhotoDataUrl = reader.result;
      $('modelPhotoStatus').style.display = 'block';
      $('modelPhotoStatus').textContent = `📷 已附範文照片：${f.name}（點「✨ 開始 X 光拆解與抽句型」交給你的 AI 自動 OCR 辨識）`;
    };
    reader.readAsDataURL(f);
    e.target.value = '';
  });
  $('pickModelFileBtn').addEventListener('click', () => $('modelFileInput').click());
  $('modelFileInput').addEventListener('change', (e) => {
    const f = e.target.files && e.target.files[0];
    if (!f) return;
    const reader = new FileReader();
    reader.onload = () => {
      $('modelTextInput').value = String(reader.result || '');
      if (!$('modelTitleInput').value.trim()) $('modelTitleInput').value = f.name.replace(/\.[^.]+$/, '');
      showToast(`已讀入範文檔：${f.name}`);
    };
    reader.readAsText(f);
    e.target.value = '';
  });
  if ($('pasteModelJsonToggleBtn')) {
    $('pasteModelJsonToggleBtn').addEventListener('click', () => {
      const box = $('modelJsonPasteBox');
      if (box) box.style.display = box.style.display === 'none' ? 'block' : 'none';
    });
  }

  const applyParsedModelPack = (exam, parsed) => {
    // New patterns reuse the same ids, so the old practice no longer fits.
    delete exam.patternReviews;
    delete state.patternDrafts[exam.id];
    const title = parsed.modelTitle || $('modelTitleInput').value.trim() || '自訂匯入範文';
    const text = parsed.modelText || $('modelTextInput').value.trim() || getExamModelPack(exam).modelText;
    let modelId = `model-user-${Date.now()}`;
    if ($('saveToModelLibraryToggle').checked && text) {
      const existing = state.modelLibrary.find((m) => m.text.trim() === text.trim());
      if (existing) {
        modelId = existing.id;
      } else {
        state.modelLibrary.unshift({ id: modelId, title, packId: resolvePack(exam.packId).id, source: '使用者匯入', text });
        saveModelLibrary();
      }
    }
    exam.modelPack = tidyModelPack({
      modelId,
      modelTitle: title,
      modelText: text,
      structureMap: parsed.structureMap || [],
      highlights: parsed.highlights || [],
      gapChecks: parsed.gapChecks || [],
      patterns: Array.isArray(parsed.patterns) && parsed.patterns.length > 0 ? parsed.patterns : getLevelUpgradePatterns(exam)
    });
    state.modelPhotoDataUrl = null;
    if ($('modelPhotoStatus')) $('modelPhotoStatus').style.display = 'none';
    if ($('modelImportDrawer')) $('modelImportDrawer').style.display = 'none';
    if ($('modelPromptPreviewWrap')) $('modelPromptPreviewWrap').style.display = 'none';
    saveState();
    renderModelsTab(exam);
    showToast('✅ 已展開同主題高分範文與專屬句型！');
  };

  $('applyModelJsonBtn').addEventListener('click', () => {
    const exam = getActiveExam();
    if (!exam) return;
    const st = $('modelJsonStatus');
    const showErr = (msg) => {
      if (!st) return;
      st.style.display = 'block';
      st.style.background = '#fef2f2';
      st.style.color = '#b91c1c';
      st.textContent = msg;
    };
    let raw = ($('modelJsonInput')?.value || '').trim();
    const topRaw = ($('modelTextInput')?.value || '').trim();
    const looksLikePrompt = (txt) =>
      txt.includes('"參考填空答案"') || txt.includes('你是「EssayDot') || txt.includes('你是專業的「EssayDot');

    // Smart rescue: if user pasted AI JSON into the top box instead of bottom box, rescue it automatically!
    if ((!raw || looksLikePrompt(raw)) && topRaw.includes('{') && !looksLikePrompt(topRaw)) {
      raw = topRaw;
    }
    if (!raw) {
      showErr('⚠️ 請先把 Gemini / ChatGPT 回覆的結果貼進下方框，再按套用。');
      return;
    }
    if (looksLikePrompt(raw)) {
      showErr('⚠️ 這裡貼到的是「提示詞範本」本身，不是 Gemini 的回覆喔！請先到 Gemini 貼上指令送出，再把 Gemini 的回覆貼回來。');
      return;
    }
    try {
      const parsed = extractAnyJsonFromText(raw);
      if (!parsed.modelText && !Array.isArray(parsed.patterns)) {
        throw new Error('找不到範文內容（modelText），請確認貼的是 AI 回覆的同主題範文 JSON。');
      }
      applyParsedModelPack(exam, parsed);
      $('modelJsonInput').value = '';
      if (topRaw === raw) $('modelTextInput').value = '';
      if (st) st.style.display = 'none';
    } catch (err) {
      showErr(`⚠️ ${tr(err.message)}`);
    }
  });

  const triggerModelAiAnalysis = () => {
    const exam = getActiveExam();
    if (!exam) return;
    const rawInput = $('modelTextInput').value.trim();
    const mp = getExamModelPack(exam);
    const targetText = rawInput || (mp.hasModel ? mp.modelText : '');
    const hasImg = !targetText;
    const prompt = buildModelAnalysisPrompt(exam, targetText, hasImg, state.lang);
    state.pendingModelPrompt = prompt;
    if ($('modelImportDrawer')) $('modelImportDrawer').style.display = 'flex';
    if ($('modelPromptPreviewWrap')) $('modelPromptPreviewWrap').style.display = 'flex';
    if ($('modelPromptPreviewBox')) $('modelPromptPreviewBox').value = prompt;
    const ok = copyTextSyncFallback(prompt, $('modelPromptPreviewBox'));
    if ($('modelCopyStatus')) {
      $('modelCopyStatus').textContent = ok
        ? `✅ 已複製「拆解你貼入的範文」指令（${prompt.length} 字），請貼到你的 AI 並把回覆貼進下方步驟 2！`
        : '⚠️ 無法自動複製，請從下方預覽框全選複製。';
    }
    showToast('📋 已複製範文拆解指令！');
  };

  const triggerSameTopicModelGen = () => {
    const exam = getActiveExam();
    if (!exam) return;
    const prompt = buildSameTopicModelPrompt(exam, state.lang);
    state.pendingModelPrompt = prompt;
    if ($('modelImportDrawer')) $('modelImportDrawer').style.display = 'flex';
    if ($('modelPromptPreviewWrap')) $('modelPromptPreviewWrap').style.display = 'flex';
    if ($('modelPromptPreviewBox')) $('modelPromptPreviewBox').value = prompt;
    const ok = copyTextSyncFallback(prompt, $('modelPromptPreviewBox'));
    if ($('modelCopyStatus')) {
      $('modelCopyStatus').textContent = ok
        ? `✅ 已複製「同主題高分範文＋3 個專屬句型」指令（${prompt.length} 字），請貼給你的 AI 並把回覆貼進下方步驟 2！`
        : '⚠️ 無法自動複製，請從下方預覽框全選複製。';
    }
    showToast('📋 已複製同主題範文與句型指令！');
  };

  if ($('genTopicModelBtn')) $('genTopicModelBtn').addEventListener('click', triggerSameTopicModelGen);
  if ($('runModelImportBtn')) $('runModelImportBtn').addEventListener('click', triggerModelAiAnalysis);

  // Keep sticky tab bar cleanly aligned right underneath .topbar even if .topbar wraps on iPad
  window.addEventListener('resize', syncStickyOffset);
  if (typeof ResizeObserver !== 'undefined') {
    const topbarEl = document.querySelector('.topbar');
    if (topbarEl) new ResizeObserver(syncStickyOffset).observe(topbarEl);
  }

  // Tab 2: Grammar Practice Controls
  $('checkPracticeBtn').addEventListener('click', () => {
    const exam = getActiveExam();
    if (!exam) return;
    state.practiceChecked[exam.id] = true;
    renderPracticeTab(exam);
    showToast('✅ 已完成核對！看看每題的白話解析吧');
  });
  $('resetPracticeBtn').addEventListener('click', () => {
    const exam = getActiveExam();
    if (!exam) return;
    state.practiceAnswers[exam.id] = {};
    state.practiceChecked[exam.id] = false;
    renderPracticeTab(exam);
    showToast('已重置作答');
  });
  if ($('reopenPracticeFlowBtn')) {
    $('reopenPracticeFlowBtn').addEventListener('click', () => {
      const d = $('practiceAiDrawer');
      if (d) d.style.display = d.style.display === 'none' ? 'flex' : 'none';
    });
  }
  $('genMorePracticeBtn').addEventListener('click', async (e) => {
    const exam = getActiveExam();
    if (!exam) return;
    const prompt = buildGrammarPracticePrompt(exam, state.lang);
    if (!state.extBridge.connected && (state.settings.provider === 'bridge' || !state.settings.apiKey)) {
      if ($('practiceAiDrawer')) $('practiceAiDrawer').style.display = 'flex';
      if ($('practicePromptPreviewWrap')) $('practicePromptPreviewWrap').style.display = 'flex';
      if ($('practicePromptPreviewBox')) $('practicePromptPreviewBox').value = prompt;
      const ok = copyTextSyncFallback(prompt, $('practicePromptPreviewBox'));
      if ($('practiceCopyStatus')) {
        $('practiceCopyStatus').textContent = ok
          ? `✅ 已複製「4 題全新四選一」出題指令（${prompt.length} 字）！貼給你的 AI，再把回覆貼回下方步驟 2 按展開即可。`
          : '⚠️ 無法自動複製，請從下方預覽框全選複製。';
      }
      showToast('📋 已複製對症出題指令！');
      return;
    }
    const btn = e.currentTarget;
    btn.disabled = true;
    btn.textContent = '⏳ AI 出題中…';
    try {
      const raw = await callUserAI({ promptText: prompt });
      const parsed = extractAnyJsonFromText(raw);
      const questions = tidyQuestions(parsed.questions).filter((q) => q.options.length > 1 && isText(q.prompt));
      if (questions.length === 0) throw new Error('題目格式不完整');
      exam.practiceQuestions = questions;
      state.practiceAnswers[exam.id] = {};
      state.practiceChecked[exam.id] = false;
      saveState();
      renderPracticeTab(exam);
      showToast('✨ 已用你的 AI 出好全新 4 題對症練習！');
    } catch (err) {
      showToast(`⚠️ ${tr(err.message)}`);
    } finally {
      btn.disabled = false;
      btn.textContent = '✨ 請 AI 出 4 題全新四選一';
    }
  });
  if ($('closePracticeAiDrawerBtn')) {
    $('closePracticeAiDrawerBtn').addEventListener('click', () => {
      if ($('practiceAiDrawer')) $('practiceAiDrawer').style.display = 'none';
    });
  }
  if ($('applyPracticeJsonBtn')) {
    $('applyPracticeJsonBtn').addEventListener('click', () => {
      const exam = getActiveExam();
      if (!exam) return;
      const st = $('practiceJsonStatus');
      const raw = ($('practiceJsonInput')?.value || '').trim();
      const showErr = (msg) => {
        if (!st) return;
        st.style.display = 'block';
        st.style.background = '#fef2f2';
        st.style.color = '#b91c1c';
        st.textContent = msg;
      };
      if (!raw) {
        showErr('⚠️ 請先把 AI 回覆的 4 題四選一 JSON 貼到上方框。');
        return;
      }
      if (raw.includes('你是「EssayDot 英文對症練習出題老師」')) {
        showErr('⚠️ 這裡貼到的是出題指令本身，請先把指令貼給 Gemini / ChatGPT，再把 AI 回覆貼回來。');
        return;
      }
      try {
        const parsed = extractAnyJsonFromText(raw);
        const questions = tidyQuestions(parsed.questions).filter((q) => q.options.length > 1 && isText(q.prompt));
        if (questions.length === 0 && onlyObjects(parsed.questions).length > 0) throw new Error('題目格式不完整');
        if (questions.length === 0) {
          throw new Error('JSON 內找不到 questions 陣列，請確認貼的是出題回覆。');
        }
        exam.practiceQuestions = questions;
        state.practiceAnswers[exam.id] = {};
        state.practiceChecked[exam.id] = false;
        $('practiceJsonInput').value = '';
        if (st) st.style.display = 'none';
        if ($('practiceAiDrawer')) $('practiceAiDrawer').style.display = 'none';
        saveState();
        renderPracticeTab(exam);
        showToast(`✅ 已載入你的 AI 出的 ${questions.length} 題全新四選一！`);
      } catch (err) {
        showErr(`⚠️ ${tr(err.message)}`);
      }
    });
  }

  // Tab 3: Improvement Comment Controls
  document.querySelectorAll('[data-comment-tone]').forEach((b) => {
    b.addEventListener('click', () => {
      state.commentTone = b.dataset.commentTone;
      const exam = getActiveExam();
      if (exam) renderCommentTab(exam);
    });
  });
  $('commentEditor').addEventListener('input', (e) => {
    const exam = getActiveExam();
    if (!exam) return;
    exam.commentsByTone = exam.commentsByTone || {};
    exam.commentsByTone[state.commentTone] = e.target.value;
    saveState();
  });
  $('commentMicBtn').addEventListener('click', (e) => {
    startSpeechToInput($('commentEditor'), e.currentTarget, '🎤 用講的補充評語');
  });
  if ($('speakCommentBtn')) {
    $('speakCommentBtn').addEventListener('click', () => {
      speakText($('commentEditor').value, 'zh-TW');
    });
  }
  $('copyCommentBtn').addEventListener('click', () => {
    const ok = copyTextSyncFallback($('commentEditor').value);
    showToast(ok ? '📋 已複製總評！' : '請長按評語框手動拷貝');
  });
  $('regenCommentBtn').addEventListener('click', async (e) => {
    const exam = getActiveExam();
    if (!exam) return;
    const prompt = buildImprovementCommentPrompt(exam, state.commentTone, state.lang);
    if (!state.extBridge.connected && (state.settings.provider === 'bridge' || !state.settings.apiKey)) {
      const ok = copyTextSyncFallback(prompt);
      if ($('commentCopyStatus')) {
        $('commentCopyStatus').style.display = 'block';
        $('commentCopyStatus').textContent = ok
          ? `✅ 已複製「依目前語氣重寫總評」指令（${prompt.length} 字）！直接貼給你的免費 Gemini / ChatGPT / Claude 即可。`
          : '⚠️ 無法自動複製，請改用 HTTPS 正式站再試。';
      }
      showToast('📋 已複製總評重寫指令！');
      return;
    }
    const btn = e.currentTarget;
    btn.disabled = true;
    btn.textContent = '⏳ 撰寫中…';
    try {
      const text = await callUserAI({ promptText: prompt });
      exam.commentsByTone = exam.commentsByTone || {};
      exam.commentsByTone[state.commentTone] = text.trim();
      saveState();
      renderCommentTab(exam);
      showToast('✨ 已用你的 AI 重寫評語！');
    } catch (err) {
      showToast(`⚠️ ${tr(err.message)}`);
    } finally {
      btn.disabled = false;
      btn.textContent = '✨ 用你的 AI 依語氣重寫';
    }
  });

  // Topbar Overflow "⋯ 更多" Menu + Hidden Teacher Beta Mode + Open Rubric Framework Modal
  const closeMoreMenu = () => {
    $('moreMenuPop').style.display = 'none';
    $('moreMenuBtn').setAttribute('aria-expanded', 'false');
  };
  $('moreMenuBtn').addEventListener('click', (e) => {
    e.stopPropagation();
    const pop = $('moreMenuPop');
    const willOpen = pop.style.display === 'none';
    pop.style.display = willOpen ? 'flex' : 'none';
    $('moreMenuBtn').setAttribute('aria-expanded', String(willOpen));
  });
  document.addEventListener('click', (e) => {
    if (!$('moreMenuWrap').contains(e.target)) closeMoreMenu();
  });
  ['openRubricBtn', 'openExportBtn', 'openAboutBtn', 'openTemplateBtn'].forEach((id) => {
    if ($(id)) $(id).addEventListener('click', closeMoreMenu);
  });
  $('openAboutBtn').addEventListener('click', () => $('aboutPrivacyDialog').showModal());
  $('openRubricBtn').addEventListener('click', () => {
    const exam = getActiveExam();
    openRubricFrameworkModal(exam ? exam.packId : state.activePackId);
  });
  $('copyFrameworkSpecBtn').addEventListener('click', () => {
    const pid = $('rubricFrameworkDialog').dataset.packId || state.activePackId;
    const text = buildStandaloneFrameworkPrompt(pid, state.lang);
    const box = $('rubricFrameworkBox');
    const ta = $('rubricFrameworkTextarea');
    const status = $('rubricCopyStatus');
    if (box) box.style.display = 'block';
    const ok = copyTextSyncFallback(text, ta);
    if (ta) {
      ta.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
    if (status) {
      status.textContent = window.isSecureContext
        ? `✅ 已複製完整框架（共 ${text.length} 字），可直接到 Gemini 網頁版貼上！`
        : ok
          ? `📋 已選取並複製（共 ${text.length} 字）。提醒：目前是內網 HTTP 測試網址，若 iPad 沒貼出文字，直接點下方藍底選取區的「拷貝」即可（正式上線 HTTPS 會自動一鍵複製）。`
          : `⚠️ 內網 HTTP 下 Safari 封鎖自動複製，已幫你全選下方框架文字（共 ${text.length} 字），直接點「拷貝」再去 Gemini 貼上！`;
    }
    showToast(ok ? `📋 已複製框架（${text.length} 字）` : '已全選下方框架，請點「拷貝」');
  });
  $('toggleTeacherBetaBtn').addEventListener('click', () => {
    state.roleMode = state.roleMode === 'teacher' ? 'personal' : 'teacher';
    saveState();
    applyRoleModeUI();
    renderHistory();
    closeMoreMenu();
    showToast(
      state.roleMode === 'teacher'
        ? '🧪 已開啟老師批次測試模式（顯示 #1–#10 批次列、學生對應與匯入學校格式）'
        : '已切回極簡個人模式（隱藏老師批次工具）'
    );
  });

  // OCR Quick Proofread / Edit Original Text
  $('editOcrBtn').addEventListener('click', () => {
    const exam = getActiveExam();
    if (!exam) return;
    if (ocrEdit.examId === exam.id) {
      discardOcrDraft(exam.id);
      return;
    }
    ocrEdit.startText = exam.result.originalText || '';
    showOcrEditor(exam.id, ocrEdit.startText);
    if (exam.imageDataUrl) showExamPhoto();
  });
  $('cancelOcrEditBtn').addEventListener('click', () => discardOcrDraft(ocrEdit.examId));
  $('saveOcrEditBtn').addEventListener('click', () => {
    const exam = state.exams.find((e) => e.id === ocrEdit.examId);
    if (!exam) return;
    if (!$('ocrEditorTextarea').value.trim()) {
      showToast('⚠️ 原文不能是空白，這次沒有儲存。要刪除整篇，請到歷史紀錄。');
      return;
    }
    exam.result.originalText = $('ocrEditorTextarea').value;
    discardOcrDraft(exam.id);
    saveState();
    renderAll();
    showToast('✅ 已更新校正後的 OCR 原文！');
  });

  $('togglePhotoBtn').addEventListener('click', () => {
    const img = $('examPhotoPreview');
    const opening = img.style.display === 'none';
    img.style.display = opening ? 'block' : 'none';
    $('togglePhotoBtn').classList.toggle('active', opening);
  });

  // Apple Pencil Controls (Colors stay hidden until ✏️ 畫筆 is turned ON!)
  $('pencilToggleBtn').addEventListener('click', () => {
    state.pencilEnabled = !state.pencilEnabled;
    canvas.classList.toggle('drawing-active', state.pencilEnabled);
    $('pencilToggleBtn').textContent = state.pencilEnabled ? getT().btnPencilOn : getT().btnPencil;
    $('pencilToggleBtn').classList.toggle('active', state.pencilEnabled);
    $('pencilToolsGroup').style.display = state.pencilEnabled ? 'flex' : 'none';
    if (state.pencilEnabled) resizeAndRedrawCanvas();
  });

  document.querySelectorAll('[data-pen]').forEach((b) => {
    b.addEventListener('click', () => {
      state.penTool = b.dataset.pen;
      document.querySelectorAll('[data-pen]').forEach((x) => x.classList.remove('active'));
      b.classList.add('active');
    });
  });

  $('penOnlyToggle').addEventListener('change', (e) => {
    state.penOnly = e.target.checked;
  });

  $('clearInkBtn').addEventListener('click', () => {
    const exam = getActiveExam();
    if (!exam) return;
    exam.strokes = [];
    saveState();
    resizeAndRedrawCanvas();
    showToast('已清除本篇筆跡');
  });

  // Follow-up Mic & Chat Input (No robotic TTS output on Free Web Edition)
  if ($('micBtn')) {
    $('micBtn').addEventListener('click', (e) => {
      startSpeechToInput($('voiceInput'), e.currentTarget, '🎤 用講的輸入');
    });
  }
  if ($('sendChatBtn')) $('sendChatBtn').addEventListener('click', handleVoiceDiscuss);
  if ($('voiceInput')) {
    $('voiceInput').addEventListener('keydown', (e) => {
      if (e.key === 'Enter') handleVoiceDiscuss();
    });
  }

  // History Tabs
  document.querySelectorAll('[data-hist]').forEach((b) => {
    b.addEventListener('click', () => {
      state.historyTab = b.dataset.hist;
      renderHistory();
    });
  });

  $('personFilterSelect').addEventListener('change', (e) => {
    state.selectedPerson = e.target.value;
    renderHistory();
  });

  $('exportDataBtn').addEventListener('click', () => {
    const bundle = {
      app: 'EssayDot',
      version: '2.0',
      exportedAt: new Date().toISOString(),
      exams: state.exams,
      modelLibrary: state.modelLibrary,
      savedPatterns: state.savedPatterns
    };
    const blob = new Blob([JSON.stringify(bundle, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `essaydot-backup-${new Date().toISOString().slice(0, 10)}.essaydot.json`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 2500);
    showToast('💾 已下載紀錄檔！iPad 可直接存到 iCloud / Google Drive');
  });

  $('importDataBtn').addEventListener('click', () => $('importDataInput').click());
  $('importDataInput').addEventListener('change', (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    if (file.size > 20 * 1024 * 1024) {
      showToast('⚠️ 檔案超過 20 MB 上限，已拒絕匯入以保護瀏覽器');
      e.target.value = '';
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      const before = { exams: [...state.exams], modelLibrary: [...state.modelLibrary], savedPatterns: [...state.savedPatterns], activeExamId: state.activeExamId };
      try {
        const data = JSON.parse(String(reader.result || '{}'), (k, v) =>
          k === '__proto__' || k === 'constructor' || k === 'prototype' ? undefined : v
        );
        const incomingExams = Array.isArray(data) ? data : Array.isArray(data.exams) ? data.exams : [];
        const added = incomingExams.map(cleanImportedExam).filter((ex) => ex && mergeImportedExam(ex)).length;
        if (Array.isArray(data.modelLibrary)) {
          data.modelLibrary.forEach((m) => {
            if (
              m &&
              typeof m === 'object' &&
              typeof m.id === 'string' &&
              typeof m.text === 'string' &&
              !state.modelLibrary.some((cur) => cur.id === m.id)
            ) {
              state.modelLibrary.push({
                id: m.id.slice(0, 80),
                packId: resolvePack(m.packId).id,
                title: String(m.title || '匯入範文').slice(0, 120),
                source: String(m.source || '').slice(0, 120),
                text: m.text.slice(0, 12000),
                structureMap: Array.isArray(m.structureMap) ? m.structureMap : [],
                patterns: Array.isArray(m.patterns) ? m.patterns : []
              });
            }
          });
        }
        if (Array.isArray(data.savedPatterns)) {
          data.savedPatterns.forEach((p) => {
            if (
              p &&
              typeof p === 'object' &&
              typeof p.sentence === 'string' &&
              p.sentence.trim() &&
              !state.savedPatterns.some((cur) => cur.sentence === p.sentence)
            ) {
              state.savedPatterns.push({
                id: String(p.id || `pat-${Date.now()}`).slice(0, 80),
                name: String(p.name || '實用句型').slice(0, 120),
                sentence: p.sentence.slice(0, 1000),
                note: String(p.note || '').slice(0, 500)
              });
            }
          });
        }
        // Only photos that came with the file may be given up for space.
        const { saved, photosRemoved } = storeExams((ex) => !before.exams.some((cur) => cur.id === ex.id));
        if (!saved || !saveModelLibrary() || !savePatternsStore()) {
          Object.assign(state, before);
          storeExams(() => false);
          saveModelLibrary();
          savePatternsStore();
          renderAll();
          alert(tr('⚠️ 儲存空間不夠，這次沒有匯入任何東西，原本的紀錄都還在。請先另存紀錄檔、刪掉舊紀錄，再匯入一次。'));
          e.target.value = '';
          return;
        }
        renderAll();
        if (photosRemoved > 0) alert(trFmt('⚠️ 匯入完成，但儲存空間不夠，有 {0} 張匯入的照片沒有存進來。批改文字都在。', photosRemoved));
        showToast(`📂 智慧合併完成！新增 ${added} 篇歷史紀錄（原有紀錄安全保留）`);
      } catch (err) {
        Object.assign(state, before);
        showToast(`⚠️ 紀錄檔格式無法讀取：${tr(err.message)}`);
      }
      e.target.value = '';
    };
    reader.readAsText(file);
  });

  if ($('linkSyncFolderBtn')) {
    // Progressive enhancement: hide Folder Sync button on Safari/iPad/Firefox where File System Access API is unsupported
    if (typeof window.showDirectoryPicker !== 'function') {
      $('linkSyncFolderBtn').style.display = 'none';
    }
    $('linkSyncFolderBtn').addEventListener('click', async () => {
    if (typeof window.showDirectoryPicker !== 'function') {
      showToast('💡 iPad / Safari 請用左側「💾 另存紀錄檔」存進 iCloud / Google Drive；電腦 Chrome / Edge 支援自動同步資料夾！');
      return;
    }
    try {
      state.syncDirHandle = await window.showDirectoryPicker({ mode: 'readwrite' });
      applyLanguageUI();
      await writeSyncBackupToFolder();
      showToast(`🟢 已綁定「${state.syncDirHandle.name}」！未來每次批改都會自動存進此資料夾`);
    } catch (err) {
      if (err.name !== 'AbortError') showToast(`⚠️ 無法綁定資料夾：${tr(err.message)}`);
    }
    });
  }
}

// --- Importing a record file ---
function cleanImportedValue(v, depth = 0) {
  if (typeof v === 'string') return v.slice(0, 20000);
  if (v === null || typeof v === 'boolean' || Number.isFinite(v)) return v;
  if (typeof v !== 'object' || depth > 8) return undefined;
  if (Array.isArray(v)) return v.slice(0, 500).map((x) => cleanImportedValue(x, depth + 1)).filter((x) => x !== undefined);
  return Object.fromEntries(Object.entries(v).slice(0, 200).map(([k, x]) => [k, cleanImportedValue(x, depth + 1)]).filter(([, x]) => x !== undefined));
}

function cleanImportedExam(ex) {
  if (!isPlainObject(ex) || typeof ex.id !== 'string' || !isPlainObject(ex.result) || LEGACY_DEMO_IDS.has(ex.id)) return null;
  if (typeof ex.result.originalText !== 'string' || !ex.result.originalText.trim()) return null;
  const { imageDataUrl, strokes, sampleLevels, sampleComments, ...rest } = ex;
  const next = cleanImportedValue(rest);
  // Older files use other names for a few fields.
  const raw = next.result;
  raw.issues = onlyObjects(raw.issues).map((it) => ({ ...it, fix: it.fix ?? it.suggestion, category: it.category ?? it.type }));
  raw.upgrades = onlyObjects(raw.upgrades).map((u) => ({ ...u, category: u.category ?? u.technique, reason: u.reason ?? u.whyBetter }));
  raw.dimensions = onlyObjects(raw.dimensions).map((d) => ({ ...d, note: d.note ?? d.comment }));
  next.result = normalizeResult(raw);
  next.id = next.id.slice(0, 80);
  next.number = Number.isFinite(Number(ex.number)) ? Number(ex.number) : state.exams.length + 1;
  next.studentName = String(ex.studentName || '').slice(0, 80);
  next.packId = resolvePack(ex.packId).id;
  next.examPrompt = String(ex.examPrompt || '').slice(0, 1000);
  next.createdAt = String(ex.createdAt || '').slice(0, 40);
  next.imageDataUrl = typeof imageDataUrl === 'string' && /^(data:image\/|\.\/demo-photos\/)/.test(imageDataUrl) ? imageDataUrl : null;
  next.strokes = onlyObjects(strokes).slice(0, 500);
  next.chatHistory = onlyObjects(next.chatHistory).slice(0, 100);
  tidyExam(next);

  if (!getBenchmarkSetForExam(ex)) {
    delete next.benchmarkGroupId;
    return next;
  }
  if (!Object.values(getBenchmarkSetForExam(ex).tiers).some((t) => t.id === ex.id)) return null;
  next.packId = ex.packId;
  if (isPlainObject(sampleComments)) next.sampleComments = Object.fromEntries(Object.entries(sampleComments).map(([id, c]) => [id, onlyStrings(c)]));
  if (isPlainObject(sampleLevels)) {
    const levels = Object.values(sampleLevels).map(cleanImportedExam).filter(Boolean);
    next.sampleLevels = Object.fromEntries(levels.map((level) => [level.id, level]));
  }
  return upgradeStoredSample(next);
}

// Adds an imported record to the history. What is already here is never overwritten. Returns whether anything was added.
function mergeImportedExam(ex) {
  const set = getBenchmarkSetForExam(ex);
  if (set) {
    const idx = state.exams.findIndex((e) => getBenchmarkSetForExam(e) === set);
    const theirs = collectSampleEdits(ex);
    if (idx < 0) {
      state.exams.push(ex);
      return true;
    }
    const mine = collectSampleEdits(state.exams[idx]);
    const levels = { ...theirs.levels, ...mine.levels };
    const comments = { ...theirs.comments, ...mine.comments };
    const isNew = Object.keys(levels).length > Object.keys(mine.levels).length || Object.keys(comments).length > Object.keys(mine.comments).length;
    if (!isNew) return false;
    const untouched = Object.keys(mine.levels).length === 0 && Object.keys(mine.comments).length === 0;
    const wasActive = state.activeExamId === state.exams[idx].id;
    const shownId = untouched ? ex.id : state.exams[idx].id;
    state.exams[idx] = buildSample(Object.values(set.tiers).find((t) => t.id === shownId), { levels, comments });
    if (wasActive) state.activeExamId = shownId;
    return true;
  }
  const idx = state.exams.findIndex((e) => e.id === ex.id);
  if (idx < 0) {
    state.exams.push(ex);
    return true;
  }
  // Before v9.7.3 an import lost the corrections. Importing the same file again brings them back.
  const cur = state.exams[idx];
  const lost = {
    issues: onlyObjects(cur.result.issues).some((x) => 'suggestion' in x && !('fix' in x)),
    upgrades: onlyObjects(cur.result.upgrades).some((x) => 'whyBetter' in x && !('reason' in x)),
    dimensions: onlyObjects(cur.result.dimensions).some((x) => 'comment' in x && !('note' in x))
  };
  const damaged = Object.keys(lost).filter((k) => lost[k]);
  if (damaged.length === 0) return false;
  const filled = (obj) => Object.fromEntries(Object.entries(obj).filter(([, v]) => v && (!Array.isArray(v) || v.length > 0)));
  const result = { ...ex.result, ...filled(cur.result), styleRewrites: { ...ex.result.styleRewrites, ...cur.result.styleRewrites } };
  damaged.forEach((k) => { result[k] = ex.result[k]; });
  state.exams[idx] = { ...ex, ...filled(cur), result };
  return true;
}

function addNewExam(packId, studentName, examPrompt, imageDataUrl, result) {
  const nextNum = state.exams.reduce((m, x) => Math.max(m, x.number || 0), 0) + 1;
  const now = new Date();
  const stamp = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')} ${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
  const entry = {
    id: `exam-${Date.now()}-${nextNum}`,
    number: nextNum,
    studentName,
    packId,
    examPrompt,
    createdAt: stamp,
    imageDataUrl,
    strokes: [],
    chatHistory: [],
    result
  };
  if (result && result.modelPack && result.modelPack.modelText) {
    entry.modelPack = {
      modelId: `model-skill-${Date.now()}`,
      modelTitle: result.modelPack.modelTitle || '同主題高分範文（Skill 自動產出）',
      modelText: result.modelPack.modelText,
      structureMap: Array.isArray(result.modelPack.structureMap) ? result.modelPack.structureMap : [],
      highlights: Array.isArray(result.modelPack.highlights) ? result.modelPack.highlights : [],
      gapChecks: Array.isArray(result.modelPack.gapChecks) ? result.modelPack.gapChecks : [],
      patterns: Array.isArray(result.modelPack.patterns) ? result.modelPack.patterns : []
    };
  }
  if (result && Array.isArray(result.practiceQuestions) && result.practiceQuestions.length > 0) {
    entry.practiceQuestions = tidyQuestions(result.practiceQuestions).filter((q) => q.options.length > 1);
  }
  state.exams.unshift(tidyExam(entry));
  state.activeExamId = entry.id;
  state.activePackId = packId;
  saveState();
  writeSyncBackupToFolder();
  renderAll();
}

// --- Boot ---
loadState();
loadModelAndPatternStores();
const savedLang = localStorage.getItem('essaydot_lang');
if (savedLang && I18N[savedLang]) state.lang = savedLang;
state.lobbySelectedPack = (LOCALE_CARD_ORDER[state.lang] || LOCALE_CARD_ORDER['zh-TW'])[0];
if (getBenchmarkSetForExam(getActiveExam())) openDefaultSample();
state.view = location.hash === '#desk' ? 'desk' : 'lobby';
populatePackAndStyleUI();
populateVoiceList();
setTranslateLang(state.lang);
watchTranslations();
initEvents();
try {
  renderAll();
} catch {
  // The open essay cannot be shown: open a sample, so the site and the history still work.
  openDefaultSample();
  renderAll();
}
applyLanguageUI();
translateTree(document.body);
applyViewUI();
syncStickyOffset();
