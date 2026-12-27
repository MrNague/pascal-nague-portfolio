# Security and privacy verification

Scope: homepage, project gallery, privacy and legal notice. The archived AION-7 page has a separate external CDN dependency and is not included in the no-tracking claim. The audit is not a penetration test or a legal compliance certificate.

## Public checks (read-only)

From the repository root:

```powershell
python scripts/audit_privacy.py
python -m pip install playwright
python -m playwright install chromium
python scripts/audit_privacy.py --browser
```

The HTTP audit checks the final HTTPS response, expected security headers and Set-Cookie. The optional Chromium audit checks a fresh browser context for each page, cookies, local/session storage, third-party network requests, JS errors and CSP violations. It does not test all possible interactions, storage APIs or intermediate redirect cookies; inspect DevTools as needed. Do not interpret absence of tracking in source code as proof of deployment behavior.

## Owner actions before final legal publication

- Supply a lawful public postal address and verify which provider-identification duties apply (DDG § 5 and any other applicable law). Do not publish private or third-party addresses without authorization. The address is published; the privacy notice is still a draft.
- Verify Netlify hosting account, form detection, DPA applicable to the account, subprocessors, international transfer safeguards, technical log retention, and any enabled analytics or third-party extensions.
- Confirm Gmail/Google handling and actual recipients of contact-form notifications, including any onward processors and applicable transfer safeguards.
- Define and follow a retention policy for Netlify submissions and mail copies. Suggested operating policy for owner approval: review closed inquiries monthly and delete no-longer-needed records within 90 days after closure, unless legal obligations or a documented ongoing need apply. Do not state this as current practice until adopted.
- Confirm applicable supervisory authority, actual processing purposes and GDPR Art. 13 information; remove draft markers only once verified.
- Keep optional analytics disabled. If deployment verification confirms no nonessential terminal access/storage, no consent banner is needed solely for a cookie-free design; reassess before adding tracking.
- Verify Netlify form with one deliberately labeled test message and ensure it is received, then delete the test from Netlify Forms and the mailbox. Honeypot and HTML length limits are not guaranteed server-side anti-abuse limits; review spam dashboard.
- Enable 2FA separately in GitHub and Netlify (account security settings). Keep recovery codes private and offline. Review active sessions, authorized apps and deployment access.

## Sources

- TDDDG § 25: https://www.gesetze-im-internet.de/ttdsg/__25.html
- DDG § 5: https://www.gesetze-im-internet.de/ddg/__5.html
- GDPR: https://eur-lex.europa.eu/eli/reg/2016/679/oj/eng/
- Netlify Trust Center: https://www.netlify.com/trust-center/
- Netlify forms: https://docs.netlify.com/manage/forms/submissions/
- Netlify custom headers: https://docs.netlify.com/manage/routing/headers/
- Netlify account security: https://docs.netlify.com/manage/accounts-and-billing/user-settings/
- GitHub 2FA: https://docs.github.com/en/authentication/securing-your-account-with-two-factor-authentication-2fa/configuring-two-factor-authentication
