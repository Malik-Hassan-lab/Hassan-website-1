# Security report

This is a static site: no database, API, login, forms, uploads, admin area, cookies, secrets or packages.

| Rule | Status |
|---|---|
| 1-3 Database, queries, IDOR | Not applicable: no database or records |
| 4 Storage buckets | Not applicable: only public page files |
| 5-6 API auth, server checks | Not applicable: no API, nothing is submitted |
| 7-8 Admin pages and logs | Not applicable: no admin area |
| 9 Input and XSS | No user input; script uses textContent, CSP enforces Trusted Types |
| 10-11 Uploads, CAPTCHA | Not applicable: no uploads or forms |
| 12 Rate limiting | No API routes; traffic protection is left to the host |
| 13 CORS | No CORS headers are set |
| 14 HTTPS | HSTS header; HTTPS redirect by the host; no cookies |
| 15 Headers | public/_headers |
| 16 Debug and errors | No debug mode; plain 404 page |
| 17 Webhooks | Not applicable: none |
| 18 Dependencies | No third-party code, so npm audit has nothing to check |
| 19 Review | Inline styles, innerHTML and Google Fonts requests removed; tested with these headers |

To check after deploying: HTTP redirects to HTTPS, the headers are present, and two-factor login is on for the hosting account.
If you add forms, logins or payments, apply rules 1-13 and 17 before release.

## Latest check
- Fixed: added a one-file copy (open-my-website.html) so the photo cannot be separated from the page.
- Checked: photo and QR code load, all six doors open and close, no sideways scrolling, no outside requests.
- Not checkable before deployment: HTTPS redirect and the headers sent by the host (including that no Access-Control-Allow-Origin header is added).
