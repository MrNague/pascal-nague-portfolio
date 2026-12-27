"""Read-only public portfolio audit. No form submissions or credentials.

Usage: python scripts/audit_privacy.py
Optional browser audit: pip install playwright; python -m playwright install chromium
Then: python scripts/audit_privacy.py --browser
"""
import argparse
import sys
import urllib.error
import urllib.request
from urllib.parse import urlsplit

PAGES = ("/", "/projects.html", "/immolens.html", "/privacy.html", "/impressum.html")
HEADERS = {
    "strict-transport-security": "max-age=",
    "content-security-policy": "default-src 'self'",
    "x-content-type-options": "nosniff",
    "x-frame-options": "DENY",
    "referrer-policy": "strict-origin-when-cross-origin",
    "permissions-policy": "camera=()",
}
CSP = ("script-src 'self'", "object-src 'none'", "frame-ancestors 'none'", "form-action 'self'")

def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--url", default="https://portfolio.naguepc.de")
    parser.add_argument("--browser", action="store_true")
    args = parser.parse_args()
    base = args.url.rstrip("/")
    origin = urlsplit(base).netloc
    issues = []
    def fail(message):
        issues.append(message)
        print("FAIL", message)
    for path in PAGES:
        try:
            request = urllib.request.Request(base + path, headers={"User-Agent": "PortfolioPrivacyAudit/1.0"})
            with urllib.request.urlopen(request, timeout=15) as response:
                print("\nGET", response.geturl(), response.status)
                if urlsplit(response.geturl()).scheme != "https" or urlsplit(response.geturl()).netloc != origin:
                    fail(path + " unexpected final URL")
                for name, value in HEADERS.items():
                    actual = response.headers.get(name, "")
                    if value.lower() not in actual.lower():
                        fail(path + " missing or unexpected " + name)
                    else:
                        print("OK", name)
                policy = response.headers.get("content-security-policy", "")
                for directive in CSP:
                    if directive not in policy:
                        fail(path + " missing CSP directive: " + directive)
                if response.headers.get_all("Set-Cookie"):
                    fail(path + " sent Set-Cookie (review its purpose; values not printed)")
                else:
                    print("OK no Set-Cookie on final response")
        except (OSError, urllib.error.URLError) as exc:
            fail(path + " could not be reached: " + str(exc))
    if args.browser:
        try:
            from playwright.sync_api import sync_playwright
        except ImportError:
            fail("Playwright unavailable; install it and Chromium as documented.")
        else:
            try:
                with sync_playwright() as pw:
                    browser = pw.chromium.launch()
                    for path in PAGES:
                        context = browser.new_context()
                        page = context.new_page()
                        external = set()
                        errors = []
                        csp_errors = []
                        page.on("request", lambda req: external.add(urlsplit(req.url).netloc) if urlsplit(req.url).scheme in ("http", "https") and urlsplit(req.url).netloc != origin else None)
                        page.on("pageerror", lambda exc: errors.append(str(exc)))
                        page.on("console", lambda msg: csp_errors.append(msg.text) if msg.type == "error" and "content security policy" in msg.text.lower() else None)
                        try:
                            page.goto(base + path, wait_until="networkidle", timeout=25000)
                            page.wait_for_timeout(800)
                            storage = page.evaluate("() => ({local: localStorage.length, session: sessionStorage.length})")
                            if context.cookies():
                                fail(path + " browser cookies present (review purpose)")
                            if storage["local"] or storage["session"]:
                                fail(path + " browser storage is not empty")
                            if external:
                                fail(path + " external request hosts: " + ", ".join(sorted(external)))
                            if errors or csp_errors:
                                fail(path + " browser errors: " + "; ".join(errors + csp_errors))
                            if not context.cookies() and not any(storage.values()) and not external and not errors and not csp_errors:
                                print("OK browser", path)
                        except Exception as exc:
                            fail(path + " browser check incomplete: " + str(exc))
                        finally:
                            context.close()
                    browser.close()
            except Exception as exc:
                fail("Browser audit could not complete: " + str(exc))
    else:
        print("\nBrowser checks not run. Use --browser for cookies, storage and third-party requests.")
    print("\nResult:", "REVIEW REQUIRED (" + str(len(issues)) + " findings)" if issues else "PASS for executed checks")
    print("Scope: four public pages; no form submission, full penetration test or legal certification.")
    return int(bool(issues))

if __name__ == "__main__":
    sys.exit(main())
