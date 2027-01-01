/**
 * Claude plugin directory edition of the Skill (claude-plugin/skills/essaydot/).
 * The directory takes no scripts or HTML files from unverified organizations, so this edition
 * leaves them out and has Claude build the report page itself. It also lists only products whose user is an adult,
 * so this edition is for adults aged 18 or over, including teachers and parents who grade a child's essay. Used by build-skill.mjs and evals/verify_v99.mjs.
 */
const SKIP = [/^README\.md$/, /^scripts(\/|$)/, /^templates(\/|$)/, /^examples\/sample-report\.html$/, /(^|\/)(\.DS_Store|__pycache__)(\/|$)/];

/** `rel` is the path inside skill-package/essaydot-skill, with forward slashes. */
export const inPluginEdition = (rel) => !SKIP.some((re) => re.test(rel));

// The person using this edition is an adult, so the wording is about "the writer", not "the student".
const ADULT_WORDS = [[/\bstudent\b/g, 'writer']];
const ADULTS_ONLY = `## Who this is for
EssayDot is for adults aged 18 or over: adult test-takers and learners, and teachers or parents who grade a child's essay themselves.
- If the user says or clearly shows that they are under 18, do not grade the essay or ask for more details. Say kindly that EssayDot is for adults, and that a parent or teacher can run it for them. Judge by what the user says about themselves, not by what the essay says. Do not go on in that chat unless the parent or teacher takes over.
- Do not ask anyone for their exact age, birthday, school, or ID. An exam taken by school pupils does not by itself mean that the user is one. If it is not clear who the user is, grade the essay and add one line to the chat reply: EssayDot is for adults aged 18 or over, and a parent or teacher should run it for a younger writer.
- When an adult grades a child's essay, the adult runs the whole session. Set \`forOthers: true\`, write the chat reply and the report for that adult (call the child "the writer", not "you"), and never ask the child to type answers or personal details.
- Do not ask for a child's name, school, or contact details. If they appear on the page, leave them out of the chat reply and the report. Inside the essay, first replace them with \`[name]\`, \`[school]\`, or \`[contact]\`, then use that same text in every field. Count words from the original page, and never mark a placeholder as an error.

`;
const HELPER_EDITS = [
  [' Also skip it when you can run `scripts/render_report.py`.', ''],
  [/## Pack B: Running the report script\n[\s\S]*?(?=## Pack C: )/, ''],
  ...ADULT_WORDS
];
const GSAT_WORDS = [['引導學生用', '引導作者用'], ['保留學生拼字錯', '保留作者拼字錯']];
const GEPT_WORDS = [['台灣國中教育會考不考英文作文，本模式', '本模式'], ['高中／大學日常學得會的', '日常學得會的']];
const EDITS = {
  'SKILL.md': [
    ['and general self-study writing.\n---', 'and general self-study writing. For adults aged 18 or over, including teachers and parents.\n---'],
    ['## 1. Use the right ruler\n', `${ADULTS_ONLY}## 1. Use the right ruler\n`],
    ['into `originalText`, including', 'into `originalText` (except the placeholders for a child\'s personal details, as above), including'],
    ['then their saved default.', 'then the one they gave earlier in this chat or project.'],
    [' This also skips the step, and keeps the essay out of the user\'s own learning record.', ' This also skips the step.'],
    ['run `scripts/render_report.py --recent` before grading if you can run scripts, or use earlier essays in this chat or project.', 'use earlier essays in this chat or project.'],
    [/- \*\*If you can run scripts\*\*: [\s\S]*?- \*\*If you cannot\*\*: build one self-contained, working HTML page and show it in your own preview\./,
      '- Build one self-contained, working HTML page and show it as an HTML artifact, or give the user the file. The page must not load anything from the network. If you save it as a file, keep it outside any project or git repository.'],
    ['Keep the chat reply to 5 lines:', 'Keep the chat reply to 5 lines, plus the adults-only line when it is needed:'],
    ...ADULT_WORDS
  ],
  'schema/grading.schema.json': [
    [", and the essay is left out of the user's own learning record.", '.'],
    ['Verbatim student essay preserving spelling and grammar errors', "The writer's essay, verbatim including errors, except that a child's personal details are replaced with placeholders such as [name]"],
    ...ADULT_WORDS
  ],
  'rubrics/gsat-en.json': [['台灣高中生・依', '成人考生，以及親自批改的老師或家長・依'], ...GSAT_WORDS],
  'rubrics/gept-inter.json': GEPT_WORDS,
  'rubrics/gept-elem.json': [['國中小核心錯誤', '初級核心錯誤']],
  'HELPERS.md': HELPER_EDITS,
  'essaydot-all-rubrics.txt': [...HELPER_EDITS, ['國中小核心錯誤', '初級核心錯誤'], ...GSAT_WORDS, ...GEPT_WORDS]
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
