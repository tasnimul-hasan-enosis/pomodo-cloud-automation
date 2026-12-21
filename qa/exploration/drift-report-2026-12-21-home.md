# Drift report — HOME corner cases (2026-12-21)

Role: master_retailer (Distribu-HQ), anonymous request contexts for signed-out checks. Read-only. Locators: none new (all checks used existing page objects; sign-in/Select a Company locators unchanged, see `login.locators.md`, `select-a-company.locators.md`).

| TC/REQ | Expected (doc) | Actual (live) | Classification | Evidence | Proposed action |
|---|---|---|---|---|---|
| 02-HOME-NAV-22 (new) | Invalid record ID → friendly 400/404, no internals | `/Customers/Edit/abc` and `/Customers/Edit/99999999999999999999` → HTTP 500, yellow screen with controller/method names and a stack trace | Bug | BUG-DRAFT-023 | Automated, fails until fixed |
| 02-HOME-NAV-23 (new) | Markup in the query text never causes a server error | `?search=<b>x</b>` on any page (also Login, ForgotPassword, signed out) → HTTP 500 `HttpRequestValidationException` page | Bug | BUG-DRAFT-022 | Automated, fails until fixed |
| 02-HOME-NAV-24 (new) | Stale tab redirected to sign-in after sign out elsewhere | Reload and background request in the stale tab → `LOGIN_PATH?ReturnUrl=…` | Match | live 2026-12-21 | Automated |
| 02-HOME-NAV-25 (new) | URL case / trailing slash / double slash open the page | `/customers/index`, `/Customers/Index/`, `//Customers/Index` → 200 "My Customers" | Match | live 2026-12-21 | Automated |
| 02-HOME-NAV-26 (new) | Links on Home work | 13 same-site links → all 200 | Match | live 2026-12-21 | Automated |
| 02-HOME-NAV-27 (new) | Sign-in cookie HttpOnly + Secure | all 3 cookies HttpOnly + Secure, SameSite=None, none in `document.cookie` | Match | live 2026-12-21 | Automated (flags only) |
| 01-HOME-SIN-20 (new) | External `ReturnUrl` ignored | `https://evil.example/` and `//evil.example/x` → lands on Select a Company / Home on the app host | Match | live 2026-12-21 | Automated |
| REQ-HOME-002 | — | `/Account/Login` while signed in shows the form (no redirect) | Observation | OBS-042 | none |
| REQ-HOME-012 | — | Security headers absent, version banners present; `/web.config`, `/bin/`, `/elmah.axd`, `/trace.axd` blocked | Observation | OBS-043 | none |
| REQ-HOME-002 | — | Select a Company shows full navbar before a company is chosen | Observation | OBS-044 | none |
| 02-HOME-NAV-21 / BUG-002 | Cookie invalid after sign out | Not re-tested (already verified bug) | Match (dedupe) | BUG-002 | none |
| Console / network | Baseline noise only | Only MiniProfiler 500 and "unload is not allowed"; no new console or network errors on Home, Customers, Dashboard | Match | console log 2026-12-21 | none |

## Suspected defects
- BUG-DRAFT-022 — markup in query string → HTTP 500 (confidence 75%).
- BUG-DRAFT-023 — non-numeric record ID → HTTP 500 with stack trace (confidence 70%).

## Not checked (and why)
Evolve (`sub_retailer_1`) cross-role routes (D1/D2/D10 already recorded as risks); Distribu-Houston (guardrail); lockout / rate limiting (Q-HOME-005); mobile (Q-HOME-015); `REQ-HOME-010/-013/-017` (superseded/out of scope).
