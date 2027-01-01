/**
 * Claude plugin directory edition of the Skill (claude-plugin/skills/essaydot/).
 * The directory takes no scripts or HTML files from unverified organizations, so this edition
 * leaves them out and has Claude build the report page itself. Used by build-skill.mjs and evals/verify_v99.mjs.
 */
const SKIP = [/^README\.md$/, /^scripts(\/|$)/, /^templates(\/|$)/, /^examples\/sample-report\.html$/, /(^|\/)(\.DS_Store|__pycache__)(\/|$)/];

/** `rel` is the path inside skill-package/essaydot-skill, with forward slashes. */
export const inPluginEdition = (rel) => !SKIP.some((re) => re.test(rel));

const HELPER_EDITS = [
  [' Also skip it when you can run `scripts/render_report.py`.', ''],
  [/## Pack B: Running the report script\n[\s\S]*?(?=## Pack C: )/, '']
];
const EDITS = {
  'SKILL.md': [
    ['then their saved default.', 'then the one they gave earlier in this chat or project.'],
    [' This also skips the step, and keeps the essay out of the user\'s own learning record.', ' This also skips the step.'],
    ['run `scripts/render_report.py --recent` before grading if you can run scripts, or use earlier essays in this chat or project.', 'use earlier essays in this chat or project.'],
    [/- \*\*If you can run scripts\*\*: [\s\S]*?- \*\*If you cannot\*\*: build one self-contained, working HTML page and show it in your own preview\./,
      '- Build one self-contained, working HTML page and show it as an HTML artifact, or give the user the file. The page must not load anything from the network. If you save it as a file, keep it outside any project or git repository.']
  ],
  'schema/grading.schema.json': [
    [", and the essay is left out of the user's own learning record.", '.']
  ],
  'HELPERS.md': HELPER_EDITS,
  'essaydot-all-rubrics.txt': HELPER_EDITS
};

/** Returns the directory edition of a file. Throws when the source wording moved, so an edit is never skipped silently. */
export function toPluginEdition(rel, buf) {
  if (!EDITS[rel]) return buf;
  let text = buf.toString('utf8');
  for (const [from, to] of EDITS[rel]) {
    const next = text.replace(from, () => to);
    if (next === text) throw new Error(`plugin-edition.js: text to replace not found in ${rel}: ${String(from).slice(0, 80)}`);
    text = next;
  }
  return Buffer.from(text, 'utf8');
}
