# EssayDot

EssayDot is a red-pen English essay coach for Claude. Give it a typed essay or a photo of a handwritten one. It scores the essay with a rubric, shows the evidence for each score, and builds an interactive report page.

## What it does

- Separates objective errors (grammar, spelling, usage) from sentences that are correct but could be stronger.
- Lets the student try to fix up to three sentences before the corrections appear.
- Writes a model essay on the same topic, three reusable sentence patterns, and four practice questions based on the student's own weak points.
- Explains everything in Traditional Chinese, English, Japanese, or Korean.

It includes nine scoring guides: IELTS Writing Task 1 and Task 2, TOEFL iBT, GRE Issue, Taiwan GSAT, GEPT Elementary and Intermediate, Eiken, and a general self-study guide.

## Example prompts

1. `Grade this IELTS Task 2 essay and show me what to fix first:` followed by your essay
2. `幫我批改這篇學測英文作文，先不要給我答案` with a photo of your handwritten essay
3. `I'm a teacher. Grade this student's GEPT Intermediate essay and show the answers right away.`
4. `この英検の英作文を添削してください` followed by your essay

## What it stores and sends

EssayDot is one skill made of instructions, scoring guides, and an example. It contains no scripts, hooks, or servers.

- **Report:** Claude builds the report page in the conversation, as an artifact or an HTML file. **The report contains the full essay text.**
- **History:** EssayDot keeps no record of past essays. Claude can point out a mistake that keeps coming back only when earlier essays are in the same chat or project.
- **Sends:** EssayDot has no server, account, analytics, or ads, and the skill tells Claude to build a page that loads nothing from the network. Claude itself processes your essay under Anthropic's terms.
- **Delete:** delete the conversation, the artifact, and any report file you saved.

[Privacy Policy](https://github.com/cozydot-studio/essaydot/blob/main/claude-plugin/PRIVACY.md)

## Limits

Scores are practice estimates, not official results. AI can get corrections wrong, so ask a teacher or check a dictionary when one looks odd.

The scoring guides are independent summaries of publicly available criteria. EssayDot is not affiliated with or endorsed by IELTS, ETS, CEEC, LTTC, or the Eiken Foundation. Exam names belong to their owners and are used only to say which criteria a guide covers.

## Support

Questions, bugs, and security reports: essaydot@cozydot.app

## License

MIT. See [LICENSE](LICENSE).
