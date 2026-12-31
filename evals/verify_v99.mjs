#!/usr/bin/env node
/**
 * EssayDot v9.9 Automated Verification (zero external dependencies, Node 18+)
 * Verifies:
 *   1. gsat-en calibrationRules (3 new structure/task rules) + full 4-language content-i18n coverage
 *   2. SKILL.md, rubrics/gsat-en.json, essaydot-all-rubrics.txt, and .well-known SHA-256 sync
 *   3. buildGrammarPracticePrompt conditional structure MCQ trigger (weak vs strong dimensions)
 *   4. I18N.gsatMap completeness across zh-TW / en / ja / ko + zero em dashes in English
 *   5. index.html collapsible <details> GSAT map hooks (hidden by default, data-no-translate)
 */
import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { SKILL_PACKS, buildGrammarPracticePrompt } from '../skill-packs.js';
import { I18N } from '../i18n.js';
import { CONTENT } from '../content-i18n.js';

const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const HAN_RE = /\p{Script=Han}/u;

// 1. gsat-en calibrationRules & 4-language translation completeness
const gsatRules = SKILL_PACKS['gsat-en'].calibrationRules;
assert(gsatRules.some((r) => r.includes('子任務完整度') && r.includes('立場一致性')), 'Missing subtask/stance rule in gsat-en');
assert(gsatRules.some((r) => r.includes('Too General') && r.includes('Off Topic') && r.includes('Too Detailed') && r.includes('第二段')), 'Missing topic-sentence/transition rule in gsat-en');
assert(gsatRules.some((r) => r.includes('howToImprove') && r.includes('萬用背誦模板')), 'Missing argument-development/template rule in gsat-en');

for (const rule of gsatRules) {
  const row = CONTENT[rule];
  assert(Array.isArray(row) && row.length === 3, `Missing [en, ja, ko] translation in content-i18n.js for: ${rule.slice(0, 32)}`);
  assert(row[0].trim().length > 10 && !HAN_RE.test(row[0]) && !row[0].includes('—'), `Invalid EN translation for: ${rule.slice(0, 32)}`);
  assert(row[1].trim().length > 10, `Empty JA translation for: ${rule.slice(0, 32)}`);
  assert(row[2].trim().length > 10 && !HAN_RE.test(row[2]), `Invalid KO translation for: ${rule.slice(0, 32)}`);
}

// 2. Single-source Skill artifacts & SHA-256 sync
const skillMdRoot = fs.readFileSync(path.join(rootDir, 'SKILL.md'));
const skillMdPkg = fs.readFileSync(path.join(rootDir, 'skill-package', 'essaydot-skill', 'SKILL.md'));
assert(skillMdRoot.equals(skillMdPkg), 'Root SKILL.md and skill-package SKILL.md diverged');
const skillStr = skillMdRoot.toString('utf8');
assert(skillStr.includes('version: "9.9"'), 'SKILL.md missing version 9.9');
assert(skillStr.includes('gsat-en') && skillStr.includes('too general, off topic, too detailed, and just right'), 'SKILL.md missing structure MCQ rule');

const digest = `sha256:${crypto.createHash('sha256').update(skillMdRoot).digest('hex')}`;
const wellKnown = JSON.parse(fs.readFileSync(path.join(rootDir, '.well-known', 'agent-skills', 'index.json'), 'utf8'));
assert.equal(wellKnown.skills[0].digest, digest, '.well-known/agent-skills/index.json digest mismatch');

const gsatRubricJson = JSON.parse(fs.readFileSync(path.join(rootDir, 'skill-package', 'essaydot-skill', 'rubrics', 'gsat-en.json'), 'utf8'));
assert.deepEqual(gsatRubricJson.calibrationRules, gsatRules, 'rubrics/gsat-en.json calibrationRules out of sync');

const allRubricsTxt = fs.readFileSync(path.join(rootDir, 'essaydot-all-rubrics.txt'), 'utf8');
assert(allRubricsTxt.includes('v9.9') && allRubricsTxt.includes('子任務完整度與立場一致性'), 'essaydot-all-rubrics.txt out of sync');

// 3. Conditional structure MCQ rule in buildGrammarPracticePrompt
const weakGsatPrompt = buildGrammarPracticePrompt({
  packId: 'gsat-en',
  result: {
    issues: [{ category: '時態', original: 'go', fix: 'went' }],
    dimensions: [
      { key: 'content', label: '內容', score: 3, max: 5 },
      { key: 'organization', label: '組織', score: 2.5, max: 5 }
    ]
  }
}, 'zh-TW');
assert(weakGsatPrompt.includes('結構題配額') && weakGsatPrompt.includes('Too General'), 'Weak GSAT prompt should include structure MCQ rule');

const strongGsatPrompt = buildGrammarPracticePrompt({
  packId: 'gsat-en',
  result: {
    issues: [{ category: '拼字', original: 'scenerio', fix: 'scenario' }],
    dimensions: [
      { key: 'content', label: '內容', score: 4.5, max: 5 },
      { key: 'organization', label: '組織', score: 4.5, max: 5 }
    ]
  }
}, 'zh-TW');
assert(!strongGsatPrompt.includes('結構題配額'), 'Strong GSAT prompt should not force structure MCQ rule');

const weakDailyPrompt = buildGrammarPracticePrompt({
  packId: 'daily-en',
  result: {
    issues: [],
    dimensions: [{ key: 'content', label: '內容', score: 2, max: 5 }]
  }
}, 'zh-TW');
assert(!weakDailyPrompt.includes('結構題配額'), 'daily-en prompt should not force argument structure MCQ rule');

// 4. 4-language GSAT 30-second starter map
for (const lang of ['zh-TW', 'en', 'ja', 'ko']) {
  const m = I18N[lang]?.gsatMap;
  assert(m, `Missing I18N[${lang}].gsatMap`);
  for (const field of ['badge', 'summary', 'sub', 'p1Label', 'p2Label', 'openLabel', 'ctaNote', 'ctaBtn']) {
    assert(typeof m[field] === 'string' && m[field].trim().length > 0, `Missing gsatMap.${field} for ${lang}`);
  }
  assert.equal(m.cards.length, 4, `Expected 4 GSAT starter map cards for ${lang}`);
  for (const card of m.cards) {
    for (const k of ['num', 'title', 'p1', 'p2', 'open']) {
      assert(typeof card[k] === 'string' && card[k].trim().length > 0, `Missing card.${k} in ${lang}`);
      if (lang === 'en') {
        assert(!card[k].includes('—'), `Em dash found in EN gsatMap card: ${card[k]}`);
        assert(!HAN_RE.test(card[k]), `Chinese character leaked in EN gsatMap card: ${card[k]}`);
      }
      if (lang === 'ko') {
        assert(!HAN_RE.test(card[k]), `Chinese character leaked in KO gsatMap card: ${card[k]}`);
      }
    }
  }
  if (lang === 'en') {
    assert(!m.summary.includes('—') && !m.sub.includes('—') && !m.ctaNote.includes('—'), 'Em dash found in EN gsatMap chrome');
  }
}

// 5. HTML hooks
const indexHtml = fs.readFileSync(path.join(rootDir, 'index.html'), 'utf8');
assert(indexHtml.includes('id="lobbyGsatMap"') && indexHtml.includes('id="deskGsatMap"'), 'index.html missing GSAT map <details> containers');
assert(indexHtml.includes('id="lobbyGsatMap" class="gsat-map-disclosure" data-no-translate hidden'), 'lobbyGsatMap must start hidden with data-no-translate');
assert(indexHtml.includes('id="deskGsatMap" class="gsat-map-disclosure" data-no-translate hidden'), 'deskGsatMap must start hidden with data-no-translate');

console.log('PASS evals/verify_v99.mjs (gsat-en 3 rules, 4-lang i18n, SHA-256 sync, conditional MCQ, HTML hooks)');
