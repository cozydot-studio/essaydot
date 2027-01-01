# EssayDot Helper Packs (optional)

These packs work around limits of current AI tools. They are **not** grading rules: the core in `SKILL.md` is complete without them.

How to use them:
- Check each pack's "Skip when" test by what you can really do here, not by your model name or version. Test packs one by one: you may skip some and need others.
- If the test fails, or you are not sure, load the pack.
- If a pack ever disagrees with `SKILL.md`, follow `SKILL.md`.
- Users can say "skip the helper packs", or delete this file. The grading works without it.

## Pack A: Showing a web page inside a chat app
**Skip when:** the page you build already opens as a live preview in this app, with working buttons, without the user changing any setting. Also skip it when you can run `scripts/render_report.py`.

- Output ONE runnable `<!DOCTYPE html>` file with inline `<style>` and `<script>`, and no external files.
- **Gemini Canvas**: do not open the plain-text document editor, and do not generate an image. Use the HTML/code preview. If Canvas is off, make the first line of your reply, in the user's language: "Please turn on Canvas under the prompt box, then reply: open the red-pen desk as an interactive HTML page." Still output the full page in an `html` code block.
- **Claude**: use an HTML Artifact. **ChatGPT**: use Canvas, and tell the user to click Preview if they see code.
- Do not paste the full transcription, both tiers, the model essay, or the quiz as chat text.
- Printing is often blocked inside a preview. Include a button that downloads the HTML file, so the user can open it and print from there.
- For the try-first step, show the sentence with the wrong part marked, the hint, an input box, and a button that reveals the answers. Hide the parts with answers until the student finishes or chooses to skip.

## Pack B: Running the report script
**Skip when:** you already know how to pass JSON to a Python script safely in this shell.

- `<SKILL_DIR>` is the folder that contains `SKILL.md`, for example `~/.claude/skills/essaydot`.
- macOS or Linux: use a quoted heredoc, so the shell does not change the essay.
  ```bash
  python3 "<SKILL_DIR>/scripts/render_report.py" <<'ESSAYDOT_JSON'
  { ...valid JSON... }
  ESSAYDOT_JSON
  ```
- Windows PowerShell or cmd: write the JSON to a temporary UTF-8 file, then run `python "<SKILL_DIR>\scripts\render_report.py" grading.json`.
- If the script reports a validation error, fix the JSON and run it again. Do not save reports inside the user's project folder.

## Pack C: English that does not sound like AI
**Skip when:** you can reread your `upgradedText` and model essay and find no phrase that a teacher would call typical AI writing.

- Avoid: delve, tapestry, beacon, testament, "in today's fast-paced world", "plays a pivotal role", "it is important to note that".
- Avoid three-item lists in every sentence, a summary line at the end of every paragraph, and the same sentence length throughout.
- Prefer concrete people, places, and details that fit the prompt over general claims. Never invent statistics or studies.
