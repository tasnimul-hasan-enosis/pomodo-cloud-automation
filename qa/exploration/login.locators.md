# Locators — Login page  (`LOGIN_PATH` = `/Account/Login`)   · verified 2026-12-09 via Playwright MCP · role: unauthenticated

| Element | Recommended Playwright locator | Snapshot evidence (role "name") | Notes |
|---|---|---|---|
| Brand heading (left panel) | getByRole('heading', { name: 'Features get you started. The right partner keeps you growing.', level: 1 }) | heading "Features get you started. The right partner keeps you growing." [level=1] | marketing copy; do not assert in functional tests |
| Page heading | getByRole('heading', { name: 'Welcome back', level: 2 }) | heading "Welcome back" [level=2] | use as the "login page loaded / signed out" marker |
| Sub-heading | getByText('Log in to your Pomodo Cloud account') | paragraph "Log in to your Pomodo Cloud account" | a paragraph, not a heading (TC 01-HOME-SIN-01 calls it a heading) |
| Email input | getByRole('textbox', { name: 'Email Address' }) | textbox "Email Address" | `type=email`; autofocused on load |
| Password input | getByRole('textbox', { name: 'Password' }) | textbox "Password" | masked by default (`type=password`) |
| Show-password toggle | `#togglePassword` (CSS) | button "" | **CSS justified:** the icon button has no accessible name (no aria-label/title) and `tabindex=-1`. Toggles the Password input `type` password ↔ text |
| Keep me logged in | getByRole('checkbox', { name: 'Keep me logged in' }) | checkbox "Keep me logged in" | unchecked by default |
| Log in | getByRole('button', { name: 'Log in' }) | button "Log in" | |
| Forgot password? | getByRole('link', { name: 'Forgot password?' }) | link "Forgot password?" → `/Account/ForgotPassword` | |
| Contact support | getByRole('link', { name: 'Contact support' }) | link "Contact support" → `https://pomodosoftware.com/support/` | `target=_blank`, `rel="noopener noreferrer"` |
| Required message (email) | getByText('The Email field is required.') | generic "The Email field is required." | client-side, shown on empty submit |
| Required message (password) | getByText('The Password field is required.') | generic "The Password field is required." | client-side, shown on empty submit |
| Login error summary | getByRole('listitem').filter({ hasText: 'Invalid login attempt.' }) or getByText('Invalid login attempt.') | list > listitem "Invalid login attempt." | server-side; same text for unknown e-mail (no account enumeration). Wrong password for a real account not exercised (lockout risk) |

## Reusable components seen
- Top navigation (unauthenticated): navigation → one logo link to `/` with **no accessible name**, empty list. No cookie banner, no consent overlay.
- No CAPTCHA / SSO on the form.

## States captured
- Empty submit: both "The Email field is required." and "The Password field is required." appear; URL stays on `/Account/Login`.
- Unknown e-mail + any password: "Invalid login attempt." summary above the fields; e-mail value kept, password cleared.
- Show-password: clicking `#togglePassword` switches the Password input to `type=text` (icon `fa-eye-slash`).
- Mobile 375×812: single-column layout, all controls visible (`qa/exploration/screenshots/2026-12-09-login-375.png`).
- Unknown route (unauthenticated) `/qa-auto-no-such-route-404`: HTTP 404, default ASP.NET "Server Error in '/' Application. — The resource cannot be found." page with .NET/ASP.NET version info (`qa/exploration/screenshots/2026-12-09-unknown-route-404-ysod.png`). Locator: getByRole('heading', { name: 'The resource cannot be found.' }).

## Automation-stage verification (2026-12-09 ~10:19 UTC, Playwright MCP, isolated context, role: sub_retailer_2)

| Element | Recommended Playwright locator | Snapshot evidence | Notes |
|---|---|---|---|
| Inactive-company error | getByRole('listitem').filter({ hasText: "Your company's account is inactive." }) | form → list → listitem "Your company's account is inactive. If you feel this is incorrect, please call tech support." | same validation-summary list as "Invalid login attempt."; URL stays on `LOGIN_PATH`. Expected for `sub_retailer_2` while Distribu-Houston is inactive (plan B7) |
| Validation summary (any server error) | getByRole('form').getByRole('listitem') | form → list → listitem | only rendered after a failed submit |

- Unauthenticated `/Admin/Index` redirects to `LOGIN_PATH?ReturnUrl=%2FAdmin%2FIndex`; signing in as super_user there returns to `/Admin/Index`.
