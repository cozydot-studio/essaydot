# Security Policy

## What this repository contains

EssayDot is a static web showcase (`index.html`, CSS, client-side JavaScript), a set of Markdown and JSON exam scoring guides, and one local Python helper (`skill-package/essaydot-skill/scripts/render_report.py`).

- **Zero API keys and zero backend servers**: The web app never asks for API keys and enforces `Content-Security-Policy: connect-src 'none'`.
- **Stdlib-only local script**: `scripts/render_report.py` runs on Python 3.8+ standard library modules only. It makes no network calls, installs no packages, and escapes embedded JSON (`<` to `\u003c`) before writing HTML.
- **Isolated local output**: Generated reports and metadata-only stats are written to `~/EssayDot/reports/` by default, outside your workspace or git repository. With `--output-file`, the report goes only to the file you name, and no stats are written.
- **No hooks or MCP servers**: The skill package contains no background daemons, shell hooks, or remote endpoints.

## Reporting a problem

If you spot a security bug, an unsafe instruction, or a broken/suspicious link, email `essaydot@cozydot.app` instead of opening a public issue. Include the file path and steps to reproduce.

We patch confirmed issues in the next release and credit reporters in the release notes if requested.

## Supported versions

Only the latest release on `main` receives fixes.
