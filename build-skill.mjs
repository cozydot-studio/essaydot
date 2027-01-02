#!/usr/bin/env node
/**
 * EssayDot Single-Source-of-Truth Build Script (v9.9)
 * Regenerates all 9 rubrics/*.json, essaydot-all-rubrics.txt (skill + root),
 * root SKILL.md (for Gemini Skills Upload), examples/sample-report.html, essaydot-skill.zip,
 * and the script-free Skill edition inside claude-plugin/. Edit skill-package/essaydot-skill/ only; that edition is overwritten.
 * Pass `--install` to also sync into ~/.claude/skills/essaydot/.
 */
import fs from 'fs';
import path from 'path';
import os from 'os';
import crypto from 'crypto';
import { fileURLToPath } from 'url';
import { execFileSync } from 'child_process';
import { SKILL_PACKS, ACCURACY_RULES, getOfficialMeta, RUBRIC_FRAMEWORK_VERSION } from './skill-packs.js';
import { inPluginEdition, toPluginEdition } from './plugin-edition.js';

const VERSION = '9.9';
const SEMVER = '9.9.2';
const rootDir = path.dirname(fileURLToPath(import.meta.url));
const skillDir = path.join(rootDir, 'skill-package', 'essaydot-skill');
const rubricsDir = path.join(skillDir, 'rubrics');
fs.mkdirSync(rubricsDir, { recursive: true });

const DISCLAIMER =
  'Independent open-source scoring guide synthesized from publicly available exam criteria. Not affiliated with or endorsed by CEEC, IELTS (British Council/IDP/Cambridge), ETS, LTTC, or the Eiken Foundation. See referenceUrl for official source documents.';

const txtLines = [
  `# EssayDot Public Exam Scoring Reference (${RUBRIC_FRAMEWORK_VERSION} · v${VERSION})`,
  `Disclaimer: ${DISCLAIMER}`,
  `Upload this single file alongside SKILL.md in Gemini Skills (Customize -> Skills), Claude Projects, or ChatGPT Projects.`,
  ''
];

txtLines.push('Accuracy Rules for every exam (check before marking anything as an error):');
for (const [i, r] of ACCURACY_RULES.entries()) txtLines.push(`  ${i + 1}. ${r}`);
txtLines.push('');

for (const [id, pack] of Object.entries(SKILL_PACKS)) {
  const meta = getOfficialMeta(id);
  const rubricObj = {
    id,
    frameworkVersion: RUBRIC_FRAMEWORK_VERSION,
    name: pack.name,
    shortName: pack.shortName,
    maxScore: pack.maxScore,
    unit: pack.unit,
    audience: pack.audience,
    referenceOrg: meta.org,
    referenceUrl: meta.url,
    verifiedYear: meta.verifiedYear,
    disclaimer: DISCLAIMER,
    scaleSummary: pack.officialScaleNote,
    hardChecks: pack.hardChecks || {},
    dimensions: pack.dimensions || [],
    bandAnchors: meta.anchors || [],
    calibrationRules: pack.calibrationRules || [],
    accuracyRules: ACCURACY_RULES
  };
  fs.writeFileSync(path.join(rubricsDir, `${id}.json`), JSON.stringify(rubricObj, null, 2) + '\n', 'utf8');

  txtLines.push('============================================================');
  txtLines.push(`EXAM ID: ${id} | ${pack.name} (${pack.shortName})`);
  txtLines.push(`Reference: ${meta.org} (${meta.url}) | Checked: ${meta.verifiedYear}`);
  txtLines.push(`Scale: ${pack.taskScaleRule ? 'depends on grade and task' : `0-${pack.maxScore} ${pack.unit}`} | ${pack.officialScaleNote}`);
  if (pack.hardChecks?.minWords || pack.hardChecks?.minParagraphs) {
    txtLines.push(`Hard Checks: minWords=${pack.hardChecks.minWords || 'none'}, minParagraphs=${pack.hardChecks.minParagraphs || 'none'}`);
  }
  for (const note of [pack.hardChecks?.wordPenaltyNote, pack.hardChecks?.paraPenaltyNote]) if (note) txtLines.push(`Length Note: ${note}`);
  txtLines.push(`Dimensions: ${(pack.dimensions || []).map((d) => `${d.label} (max ${d.max})`).join(', ')}`);
  txtLines.push('Band Anchors:');
  for (const a of meta.anchors || []) txtLines.push(`  - ${a.band}: ${a.desc}`);
  txtLines.push('Calibration Rules:');
  for (const [i, r] of (pack.calibrationRules || []).entries()) txtLines.push(`  ${i + 1}. ${r}`);
  txtLines.push('');
}

// People who can only upload SKILL.md plus one text file still get the optional helper packs.
txtLines.push('============================================================');
txtLines.push(fs.readFileSync(path.join(skillDir, 'HELPERS.md'), 'utf8').trim(), '');

const txtContent = txtLines.join('\n');
fs.writeFileSync(path.join(skillDir, 'essaydot-all-rubrics.txt'), txtContent, 'utf8');
fs.writeFileSync(path.join(rootDir, 'essaydot-all-rubrics.txt'), txtContent, 'utf8');
const skillMdPath = path.join(skillDir, 'SKILL.md');
const skillMdRaw = fs.readFileSync(skillMdPath);
fs.writeFileSync(path.join(rootDir, 'SKILL.md'), skillMdRaw);

// Extract description from SKILL.md frontmatter for multi-platform discovery manifests
const skillMdStr = skillMdRaw.toString('utf8');
const descMatch = skillMdStr.match(/^description:\s*(.+)$/m);
const SKILL_DESC = descMatch
  ? descMatch[1].trim()
  : 'Open two-tier red-pen English essay coaching skill for 9 public 2026 exam rubrics with standalone visual Red-Pen Desk.';
const SKILL_SHA256 = crypto.createHash('sha256').update(skillMdRaw).digest('hex');

const REPO_URL = 'https://github.com/cozydot-studio/essaydot';
const SITE_URL = 'https://essaydot.cozydot.app';
const OWNER = { name: 'CozyDot Studio', email: 'essaydot@cozydot.app' };
const AUTHOR = { name: 'CozyDot Studio', url: SITE_URL };
const KEYWORDS = [
  'english-writing',
  'essay-grading',
  'ielts',
  'toefl',
  'gre',
  'gsat',
  'gept',
  'eiken',
  'education',
  'red-pen'
];

// 1. Claude Code marketplace manifest (.claude-plugin/marketplace.json)
fs.mkdirSync(path.join(rootDir, '.claude-plugin'), { recursive: true });
fs.writeFileSync(
  path.join(rootDir, '.claude-plugin', 'marketplace.json'),
  JSON.stringify(
    {
      $schema: 'https://anthropic.com/claude-code/marketplace.schema.json',
      name: 'cozydot-essaydot',
      description: SKILL_DESC,
      owner: OWNER,
      metadata: {
        description: SKILL_DESC,
        version: SEMVER
      },
      plugins: [
        {
          name: 'essaydot',
          description: SKILL_DESC,
          version: SEMVER,
          author: AUTHOR,
          homepage: SITE_URL,
          repository: REPO_URL,
          license: 'MIT',
          category: 'education',
          keywords: KEYWORDS,
          source: './',
          strict: false,
          skills: ['./skill-package/essaydot-skill']
        }
      ]
    },
    null,
    2
  ) + '\n',
  'utf8'
);

// 2. Cursor plugin marketplace manifest (.cursor-plugin/marketplace.json)
fs.mkdirSync(path.join(rootDir, '.cursor-plugin'), { recursive: true });
fs.writeFileSync(
  path.join(rootDir, '.cursor-plugin', 'marketplace.json'),
  JSON.stringify(
    {
      name: 'cozydot-essaydot',
      owner: OWNER,
      metadata: {
        description: SKILL_DESC,
        version: SEMVER
      },
      plugins: [
        {
          name: 'essaydot',
          source: './skill-package/essaydot-skill',
          description: SKILL_DESC,
          version: SEMVER,
          author: AUTHOR,
          homepage: SITE_URL,
          repository: REPO_URL,
          license: 'MIT',
          keywords: KEYWORDS
        }
      ]
    },
    null,
    2
  ) + '\n',
  'utf8'
);

// 3. Gemini CLI extension manifest (gemini-extension.json)
fs.writeFileSync(
  path.join(rootDir, 'gemini-extension.json'),
  JSON.stringify(
    {
      name: 'essaydot',
      version: SEMVER,
      description: SKILL_DESC,
      contextFileName: 'SKILL.md'
    },
    null,
    2
  ) + '\n',
  'utf8'
);

// 4. agentskills.io discovery 0.2.0 index (.well-known/agent-skills/index.json)
fs.mkdirSync(path.join(rootDir, '.well-known', 'agent-skills'), { recursive: true });
fs.writeFileSync(
  path.join(rootDir, '.well-known', 'agent-skills', 'index.json'),
  JSON.stringify(
    {
      $schema: 'https://schemas.agentskills.io/discovery/0.2.0/schema.json',
      skills: [
        {
          name: 'essaydot',
          type: 'skill-md',
          description: SKILL_DESC,
          url: `${SITE_URL}/SKILL.md`,
          digest: `sha256:${SKILL_SHA256}`
        }
      ]
    },
    null,
    2
  ) + '\n',
  'utf8'
);

// Re-render examples/sample-report.html via render_report.py
execFileSync('python3', [
  path.join(skillDir, 'scripts', 'render_report.py'),
  path.join(skillDir, 'examples', 'sample-grading.json'),
  '--output-file',
  path.join(skillDir, 'examples', 'sample-report.html'),
  '--no-open'
], { stdio: 'inherit' });

// Rebuild essaydot-skill.zip (excluding macOS metadata files)
const zipPath = path.join(rootDir, 'essaydot-skill.zip');
if (fs.existsSync(zipPath)) fs.unlinkSync(zipPath);
execFileSync('zip', ['-rq', zipPath, 'essaydot-skill', '-x', '*.DS_Store', '*/__MACOSX/*', '*/__pycache__/*'], { cwd: path.join(rootDir, 'skill-package'), stdio: 'inherit' });

// Generate the Claude plugin directory edition of the Skill (see plugin-edition.js for what differs)
const pluginDir = path.join(rootDir, 'claude-plugin');
const pluginSkillDir = path.join(pluginDir, 'skills', 'essaydot');
fs.rmSync(pluginSkillDir, { recursive: true, force: true });
for (const entry of fs.readdirSync(skillDir, { recursive: true, withFileTypes: true })) {
  const src = path.join(entry.parentPath, entry.name);
  const rel = path.relative(skillDir, src).split(path.sep).join('/');
  if (!entry.isFile() || !inPluginEdition(rel)) continue;
  const dest = path.join(pluginSkillDir, rel);
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  fs.writeFileSync(dest, toPluginEdition(rel, fs.readFileSync(src)));
}
const pluginJsonPath = path.join(pluginDir, '.claude-plugin', 'plugin.json');
const pluginJson = JSON.parse(fs.readFileSync(pluginJsonPath, 'utf8'));
pluginJson.version = SEMVER;
fs.writeFileSync(pluginJsonPath, JSON.stringify(pluginJson, null, 2) + '\n', 'utf8');

// Opt-in sync into local Antigravity & Claude Code global skills only when --install is passed
if (process.argv.includes('--install')) {
  for (const targetDir of [
    path.join(os.homedir(), '.gemini', 'config', 'skills', 'essaydot'),
    path.join(os.homedir(), '.claude', 'skills', 'essaydot')
  ]) {
    fs.mkdirSync(path.dirname(targetDir), { recursive: true });
    fs.rmSync(targetDir, { recursive: true, force: true });
    fs.cpSync(skillDir, targetDir, { recursive: true });
    console.log(`Synced to ${targetDir}`);
  }
}

console.log(`Built single-source v${VERSION} skill package -> ${zipPath}`);
