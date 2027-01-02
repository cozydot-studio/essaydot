#!/usr/bin/env node
/**
 * EssayDot v9.9 Automated Verification (zero external dependencies, Node 18+)
 * Verifies:
 *   1. gsat-en calibrationRules (2 principle-driven rules, zero rigid template formulas) + full 4-lang content-i18n coverage
 *   2. SKILL.md, rubrics/gsat-en.json, essaydot-all-rubrics.txt, and .well-known SHA-256 sync
 *   3. buildGrammarPracticePrompt flexible structure/expression question guidance (weak vs strong dimensions)
 *   4. I18N.gsatMap completeness across zh-TW / en / ja / ko + anti-formula checks + zero em dashes in English
 *   5. index.html collapsible <details> GSAT map hooks (hidden by default, data-no-translate)
 *   6. claude-plugin/ Skill edition is up to date with skill-package/essaydot-skill and keeps to the plugin directory file rules
 */
import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { SKILL_PACKS, buildGradingPrompt, buildGrammarPracticePrompt, buildQuickHumanPrompt, runDeterministicChecks } from '../skill-packs.js';
import { I18N } from '../i18n.js';
import { inPluginEdition, toPluginEdition } from '../plugin-edition.js';
import { CONTENT } from '../content-i18n.js';

const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const HAN_RE = /\p{Script=Han}/u;
const RIGID_FORMULA_PHRASES = [
  'Too Detailed',
  'Too General',
  'Off Topic',
  '至少兩項',
  '其中兩項',
  'at least two of'
];

// 1. gsat-en calibrationRules (2 principle-driven rules) & 4-language translation completeness
const gsatRules = SKILL_PACKS['gsat-en'].calibrationRules;
assert.equal(gsatRules.length, 7, `Expected 7 gsat-en calibrationRules (5 base + 2 principles), got ${gsatRules.length}`);
assert(gsatRules.some((r) => r.includes('切題與脈絡一致') && r.includes('萬用背誦模板')), 'Missing on-topic/coherence principle in gsat-en');
assert(gsatRules.some((r) => r.includes('展開深度不空泛') && r.includes('不硬套單一八股公式')), 'Missing depth-beyond-grammar principle in gsat-en');

for (const rule of gsatRules) {
  for (const banned of RIGID_FORMULA_PHRASES) {
    assert(!rule.includes(banned), `Rigid formula phrase "${banned}" found in gsat-en rule: ${rule}`);
  }
  const row = CONTENT[rule];
  assert(Array.isArray(row) && row.length === 3, `Missing [en, ja, ko] translation in content-i18n.js for: ${rule.slice(0, 32)}`);
  assert(row[0].trim().length > 10 && !HAN_RE.test(row[0]) && !row[0].includes('—'), `Invalid EN translation for: ${rule.slice(0, 32)}`);
  assert(row[1].trim().length > 10, `Empty JA translation for: ${rule.slice(0, 32)}`);
  assert(row[2].trim().length > 10 && !HAN_RE.test(row[2]), `Invalid KO translation for: ${rule.slice(0, 32)}`);
  for (const banned of RIGID_FORMULA_PHRASES) {
    assert(!row.join(' ').includes(banned), `Rigid formula phrase "${banned}" leaked in content-i18n.js`);
  }
}

// 1b. Eiken and TOEFL have no single word minimum: short Grade 3 emails and TOEFL emails must not be flagged as too short
for (const id of ['eiken-jp', 'toefl-en']) {
  const pack = SKILL_PACKS[id];
  assert.equal(pack.hardChecks.minWords, undefined, `${id} must not set one minWords for every task`);
  for (const text of [pack.audience, pack.officialScaleNote, pack.hardChecks.wordPenaltyNote, ...pack.calibrationRules]) {
    const row = CONTENT[text];
    assert(row?.length === 3 && row.every((v) => v.trim()), `Missing translation in ${id}: ${text.slice(0, 40)}`);
    assert(!HAN_RE.test(row[0]) && !HAN_RE.test(row[2]), `Chinese left in EN/KO translation in ${id}: ${text.slice(0, 40)}`);
  }
  const low = JSON.stringify(runDeterministicChecks(id, 'word '.repeat(20), 'en'));
  assert(!low.includes('Under word limit'), `${id} flags a 20-word answer as under length`);
}
const eikenGuide = SKILL_PACKS['eiken-jp'].calibrationRules.find((r) => r.includes('建議字數'));
for (const range of ['15–25', '25–35', '40–50', '50–60', '45–55', '80–100', '60–70', '120–150', '90–110', '200–240']) {
  assert([eikenGuide, ...CONTENT[eikenGuide]].every((t) => t.includes(range)), `Eiken word guide ${range} missing in a language`);
}

// Eiken full marks depend on the grade and task; the rule must reach both prompts and every language
const eikenScale = SKILL_PACKS['eiken-jp'].taskScaleRule;
assert(SKILL_PACKS['eiken-jp'].calibrationRules.includes(eikenScale), 'Eiken task scores missing from calibrationRules');
for (const t of [eikenScale, ...CONTENT[eikenScale]]) {
  for (const n of ['9', '12', '32', '16', '0–3', '0–4', '0–8', 'maxScore']) assert(t.includes(n), `Eiken task score ${n} missing in a language`);
}
assert(buildQuickHumanPrompt('eiken-jp', 'Dear Tom, thank you.').includes(eikenScale) && buildGradingPrompt('eiken-jp', 'Dear Tom, thank you.').includes(eikenScale), 'Eiken task scores missing from a prompt');
assert(buildGradingPrompt('eiken-jp', 'Dear Tom, thank you.').includes('以上是 16 分題型的預設值'), 'Grading prompt ends with fixed Eiken dimensions');
assert(!buildQuickHumanPrompt('gsat-en', 'I like dogs.').includes('滿分依'), 'Eiken task scores leaked into another exam');

assert(eikenGuide.includes('明顯少於建議字數') && SKILL_PACKS['toefl-en'].calibrationRules.some((r) => r.includes('明顯不足')), 'Rules must still say what to do with clearly short answers');

// 2. Single-source Skill artifacts & SHA-256 sync
const skillMdRoot = fs.readFileSync(path.join(rootDir, 'SKILL.md'));
const skillMdPkg = fs.readFileSync(path.join(rootDir, 'skill-package', 'essaydot-skill', 'SKILL.md'));
assert(skillMdRoot.equals(skillMdPkg), 'Root SKILL.md and skill-package SKILL.md diverged');
const skillStr = skillMdRoot.toString('utf8');
assert(skillStr.includes('version: "9.9"'), 'SKILL.md missing version 9.9');
assert(skillStr.includes('structure or paragraph-choice question tailored to this draft'), 'SKILL.md missing flexible structure question principle');
assert(!skillStr.includes('—'), 'SKILL.md must not contain em dashes');
for (const banned of ['too detailed', 'Too Detailed', 'too general', 'off topic']) {
  assert(!skillStr.includes(banned), `Rigid MCQ formula phrase "${banned}" found in SKILL.md`);
}

const digest = `sha256:${crypto.createHash('sha256').update(skillMdRoot).digest('hex')}`;
const wellKnown = JSON.parse(fs.readFileSync(path.join(rootDir, '.well-known', 'agent-skills', 'index.json'), 'utf8'));
assert.equal(wellKnown.skills[0].digest, digest, '.well-known/agent-skills/index.json digest mismatch');

const gsatRubricJson = JSON.parse(fs.readFileSync(path.join(rootDir, 'skill-package', 'essaydot-skill', 'rubrics', 'gsat-en.json'), 'utf8'));
assert.deepEqual(gsatRubricJson.calibrationRules, gsatRules, 'rubrics/gsat-en.json calibrationRules out of sync');

const allRubricsTxt = fs.readFileSync(path.join(rootDir, 'essaydot-all-rubrics.txt'), 'utf8');
assert(allRubricsTxt.includes('v9.9') && allRubricsTxt.includes('切題與脈絡一致') && allRubricsTxt.includes('展開深度不空泛'), 'essaydot-all-rubrics.txt out of sync');

// 3. Conditional flexible structure question guidance in buildGrammarPracticePrompt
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
assert(weakGsatPrompt.includes('結構與表達題彈性配額') && weakGsatPrompt.includes('不局限於文法題'), 'Weak GSAT prompt should include flexible structure question guidance');
for (const banned of RIGID_FORMULA_PHRASES) {
  assert(!weakGsatPrompt.includes(banned), `Rigid formula phrase "${banned}" found in weakGsatPrompt`);
}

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
assert(!strongGsatPrompt.includes('結構與表達題彈性配額'), 'Strong GSAT prompt should not add structure question guidance');

const weakDailyPrompt = buildGrammarPracticePrompt({
  packId: 'daily-en',
  result: {
    issues: [],
    dimensions: [{ key: 'content', label: '內容', score: 2, max: 5 }]
  }
}, 'zh-TW');
assert(!weakDailyPrompt.includes('結構與表達題彈性配額'), 'daily-en prompt should not add argument structure guidance');

// 4. 4-language GSAT 30-second thinking framework (zero rigid formulas)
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
      for (const banned of RIGID_FORMULA_PHRASES) {
        assert(!card[k].includes(banned), `Rigid formula phrase "${banned}" found in ${lang} gsatMap card: ${card[k]}`);
      }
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
assert(indexHtml.includes('id="lobbyGsatMap" class="gsat-map-disclosure" data-no-translate hidden'), 'lobbyGsatMap must start hidden with data-no-translate');
assert(indexHtml.includes('id="deskGsatMap" class="gsat-map-disclosure" data-no-translate hidden'), 'deskGsatMap must start hidden with data-no-translate');

// 6. Claude plugin directory edition is generated from the Skill source (run `node build-skill.mjs`) and keeps to the directory's file rules
const listFiles = (dir) => fs.readdirSync(dir, { recursive: true, withFileTypes: true }).filter((e) => e.isFile())
  .map((e) => path.relative(dir, path.join(e.parentPath, e.name)).split(path.sep).join('/'));
const skillSrcDir = path.join(rootDir, 'skill-package', 'essaydot-skill');
const pluginDir = path.join(rootDir, 'claude-plugin');
const pluginSkillDir = path.join(pluginDir, 'skills', 'essaydot');
const expectedFiles = listFiles(skillSrcDir).filter(inPluginEdition).sort();
assert.deepEqual(listFiles(pluginSkillDir).filter((f) => !f.endsWith('.DS_Store')).sort(), expectedFiles, 'claude-plugin Skill file list is out of date; run node build-skill.mjs');
for (const f of expectedFiles) {
  const expected = toPluginEdition(f, fs.readFileSync(path.join(skillSrcDir, f)));
  assert(expected.equals(fs.readFileSync(path.join(pluginSkillDir, f))), `claude-plugin copy of ${f} is out of date; run node build-skill.mjs`);
}
let pluginTextBytes = 0;
for (const f of listFiles(pluginDir).filter((f) => !f.endsWith('.DS_Store'))) {
  assert(/\.(md|txt|json|ya?ml|png|jpe?g|gif|webp|ico)$/i.test(f) || path.basename(f) === 'LICENSE', `File type not accepted by the plugin directory: ${f}`);
  if (/\.(png|jpe?g|gif|webp|ico)$/i.test(f)) continue;
  const text = fs.readFileSync(path.join(pluginDir, f), 'utf8');
  pluginTextBytes += Buffer.byteLength(text);
  assert(!text.startsWith('#!') && !/render_report|report-template|sample-report|python/i.test(text), `claude-plugin/${f} still refers to a script the directory edition does not have`);
}
// The directory lists only products whose user is an adult.
for (const f of ['README.md', 'PRIVACY.md', '.claude-plugin/plugin.json', 'skills/essaydot/SKILL.md']) {
  const text = fs.readFileSync(path.join(pluginDir, f), 'utf8');
  assert(/adults aged 18 or over/.test(text), `claude-plugin/${f} must say that it is for adults aged 18 or over`);
}
assert(!/\bstudents?\b/i.test(fs.readFileSync(path.join(pluginSkillDir, 'SKILL.md'), 'utf8')), 'claude-plugin SKILL.md must address an adult writer, not a student');
assert(pluginTextBytes <= 500 * 1024, 'claude-plugin text files exceed 500 KiB');
const readVersion = (...p) => JSON.parse(fs.readFileSync(path.join(rootDir, ...p), 'utf8')).version;
assert.equal(readVersion('claude-plugin', '.claude-plugin', 'plugin.json'), readVersion('gemini-extension.json'), 'claude-plugin version differs; run node build-skill.mjs');

console.log('PASS evals/verify_v99.mjs (plugin edition in sync, 2 principle rules, zero rigid formulas, 4-lang i18n, SHA-256 sync, flexible MCQ, HTML hooks)');
