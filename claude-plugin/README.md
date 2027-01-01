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

## What it runs and stores

EssayDot has one skill and one Python script, `skills/essaydot/scripts/render_report.py`. The script uses only the Python standard library (3.8 or later).

- **Runs:** when Claude can run scripts, it runs this script to turn the grading result into an HTML report, then opens the report in your browser.
- **Saves:** reports go to `~/EssayDot/reports/`. **Each report contains the full essay text.** The same folder holds `history.json`, which has the date, exam, score, report file name, error types, and a short fingerprint of the essay, but not its text. It is used to point out mistakes that keep coming back, and keeps the latest 200 entries. Essays marked as someone else's are not added to it.
- **Saves in the browser:** notes, answers, and pen marks you add to a report stay in that browser's local storage.
- **Sends:** the script and the report page make no network requests. EssayDot has no server, account, analytics, or ads. Claude itself processes your essay under Anthropic's terms.
- **In a cloud workspace:** the report is saved as a file in that workspace and given to you in the conversation. It does not open by itself, and no history is kept.
- **Delete:** remove the `~/EssayDot/reports/` folder and any report files you received from a cloud workspace, and clear the browser's site data for the notes.

If Claude cannot run scripts, it builds the report page directly in the conversation.

See [PRIVACY.md](PRIVACY.md) for the privacy policy.

## Limits

Scores are practice estimates, not official results. AI can get corrections wrong, so ask a teacher or check a dictionary when one looks odd.

The scoring guides are independent summaries of publicly available criteria. EssayDot is not affiliated with or endorsed by IELTS, ETS, CEEC, LTTC, or the Eiken Foundation. Exam names belong to their owners and are used only to say which criteria a guide covers.

## Support

Questions, bugs, and security reports: essaydot@cozydot.app

## License

MIT. See [LICENSE](LICENSE).
