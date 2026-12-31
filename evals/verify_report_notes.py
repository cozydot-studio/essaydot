#!/usr/bin/env python3
"""Playwright verification for EssayDot standalone HTML report self-saving notes & answers."""
import http.server
import pathlib
import tempfile
import threading
from playwright.sync_api import sync_playwright

ROOT = pathlib.Path(__file__).resolve().parent.parent
SAMPLE_PATH = ROOT / 'skill-package' / 'essaydot-skill' / 'examples' / 'sample-report.html'
SAMPLE_HTML = SAMPLE_PATH.read_text(encoding='utf-8')

FILES = {'/sample.html': SAMPLE_HTML}
for lang in ('zh-TW', 'en', 'ja', 'ko'):
    FILES[f'/sample-{lang}.html'] = SAMPLE_HTML.replace('"lang": "en"', f'"lang": "{lang}"', 1)


class Handler(http.server.BaseHTTPRequestHandler):
    def do_GET(self):
        path = self.path.split('?')[0]
        if path in FILES:
            body = FILES[path].encode('utf-8')
            self.send_response(200)
            self.send_header('Content-Type', 'text/html; charset=utf-8')
            self.send_header('Content-Length', str(len(body)))
            self.end_headers()
            self.wfile.write(body)
        else:
            self.send_response(404)
            self.end_headers()

    def log_message(self, format, *args):
        pass


def main() -> int:
    server = http.server.ThreadingHTTPServer(('127.0.0.1', 0), Handler)
    port = server.server_address[1]
    base = f'http://127.0.0.1:{port}'
    threading.Thread(target=server.serve_forever, daemon=True).start()

    try:
        with tempfile.TemporaryDirectory() as td, sync_playwright() as p:
            tmp_dir = pathlib.Path(td)
            browser = p.chromium.launch()
            try:
                # 1. 4-language layout + 390px mobile + 0 overflow + 0 console errors
                for lang in ('zh-TW', 'en', 'ja', 'ko'):
                    ctx = browser.new_context(viewport={'width': 390, 'height': 844})
                    page = ctx.new_page()
                    errs = []
                    page.on('pageerror', lambda e: errs.append(str(e)))
                    page.on('console', lambda m: errs.append(m.text) if m.type == 'error' else None)
                    page.goto(f'{base}/sample-{lang}.html')
                    page.click('#trySkipBtn')
                    page.wait_for_selector('#notesSection', state='visible')
                    heading = (page.text_content('#notesHeading') or '').strip()
                    save_btn = (page.text_content('#saveNotesHtmlBtn') or '').strip()
                    overflow = page.evaluate('document.documentElement.scrollWidth - document.documentElement.clientWidth')
                    assert heading and save_btn, f'Missing notes UI copy in {lang}'
                    assert overflow <= 1, f'Overflow in {lang}: {overflow}px'
                    assert not errs, f'Errors in {lang}: {errs}'
                    ctx.close()

                # 2. Try-first + Quiz + Notes + XSS payload -> reload -> localStorage auto-restore
                ctx1 = browser.new_context(accept_downloads=True, viewport={'width': 1280, 'height': 900})
                page1 = ctx1.new_page()
                errs1 = []
                page1.on('pageerror', lambda e: errs1.append(str(e)))
                page1.goto(f'{base}/sample-zh-TW.html')

                try_ans = 'In many big cities around the world, traffic jams have become a very serious problem for daily commuters.'
                page1.locator('.try-input').nth(0).fill(try_ans)
                page1.click('#tryDoneBtn')
                page1.locator('#quizList .item').nth(0).locator('.opt-btn').nth(1).click()
                page1.locator('#quizList .item').nth(1).locator('.opt-btn').nth(2).click()
                page1.click('#checkQuizBtn')

                xss_note = '下次要注意主詞複數！\n測試防注入：</script><script>window.__pwned=true</script>\n第二行筆記'
                page1.fill('#notesInput', xss_note)

                page1.reload()
                assert page1.input_value('#notesInput') == xss_note
                assert page1.evaluate("document.body.classList.contains('trying')") is False
                assert page1.locator('.try-input').nth(0).input_value() == try_ans
                assert page1.locator('#quizList .opt-btn.right').count() >= 2
                assert page1.evaluate('Boolean(window.__pwned)') is False

                # 3. Save standalone HTML with embedded notes & answers
                with page1.expect_download() as dl_info:
                    page1.click('#saveNotesHtmlBtn')
                saved_path = tmp_dir / 'saved-with-notes.html'
                dl_info.value.save_as(str(saved_path))
                saved_html = saved_path.read_text(encoding='utf-8')
                assert '</script><script>window.__pwned' not in saved_html
                assert '\\u003c/script>' in saved_html
                assert not errs1, f'Errors on page1: {errs1}'
                ctx1.close()

                # 4. Brand-new isolated browser context (0 localStorage) opens saved HTML
                FILES['/saved.html'] = saved_html
                ctx2 = browser.new_context(viewport={'width': 1280, 'height': 900})
                page2 = ctx2.new_page()
                errs2 = []
                page2.on('pageerror', lambda e: errs2.append(str(e)))
                page2.goto(f'{base}/saved.html')
                assert page2.evaluate('Boolean(window.__pwned)') is False
                assert page2.input_value('#notesInput') == xss_note
                assert page2.text_content('#notesPrint') == xss_note
                assert page2.evaluate("document.getElementById('notesSection').classList.contains('notes-empty')") is False
                assert page2.evaluate("document.body.classList.contains('trying')") is False
                assert page2.locator('#examPillsRow .exam-pill').count() == 9
                assert page2.locator('#quizList .item').count() == 4
                assert page2.locator('#quizList .opt-btn.right').count() >= 2
                assert not errs2, f'Errors on saved HTML: {errs2}'
                ctx2.close()

                # 5. Offline file:// double-click
                ctx_f = browser.new_context(viewport={'width': 1280, 'height': 900})
                page_f = ctx_f.new_page()
                errs_f = []
                page_f.on('pageerror', lambda e: errs_f.append(str(e)))
                page_f.goto(saved_path.as_uri())
                assert page_f.input_value('#notesInput') == xss_note
                assert not errs_f, f'Errors on file://: {errs_f}'
                ctx_f.close()

                # 6. Sandboxed iframe where localStorage throws SecurityError
                ctx3 = browser.new_context()
                page3 = ctx3.new_page()
                errs3 = []
                page3.on('pageerror', lambda e: errs3.append(str(e)))
                page3.add_init_script("""
                    Object.defineProperty(window, 'localStorage', {
                        get() { throw new DOMException('Blocked in sandboxed iframe', 'SecurityError'); }
                    });
                """)
                page3.goto(f'{base}/sample-zh-TW.html')
                page3.click('#trySkipBtn')
                page3.fill('#notesInput', '沙盒內打筆記不應報錯')
                assert not errs3, f'Sandbox errors: {errs3}'
                ctx3.close()

                # 7. Newer localStorage draft overrides older embedded file state
                ctx4 = browser.new_context()
                page4 = ctx4.new_page()
                page4.goto(f'{base}/saved.html')
                page4.fill('#notesInput', '更新後的未另存草稿')
                page4.reload()
                assert page4.input_value('#notesInput') == '更新後的未另存草稿'
                ctx4.close()
            finally:
                browser.close()
    finally:
        server.shutdown()

    print('PASS evals/verify_report_notes.py (7 scenarios: 4-lang mobile, localStorage restore, XSS-safe self-save, cross-device reopen, file://, sandbox fallback, timestamp priority)')
    return 0


if __name__ == '__main__':
    raise SystemExit(main())
