# Locators — Login page  (`LOGIN_PATH` = `/Account/Login`)   · verified 2026-12-10 via Playwright MCP · role: unauthenticated, tech_user

Re-verified 2026-12-10 (~12:03–12:10 UTC, Slice 4 Home & Navigation). All 2026-12-09 locators below still match the live
snapshot; new rows are marked **(new 2026-12-10)**.

| Element | Recommended Playwright locator | Snapshot evidence (role "name") | Notes |
|---|---|---|---|
| Brand heading (left panel) | getByRole('heading', { name: 'Features get you started. The right partner keeps you growing.', level: 1 }) | heading "Features get you started. The right partner keeps you growing." [level=1] | marketing copy; do not assert in functional tests |
| Page heading | getByRole('heading', { name: 'Welcome back', level: 2 }) | heading "Welcome back" [level=2] | use as the "login page loaded / signed out" marker |
| Sub-heading | getByText('Log in to your Pomodo Cloud account') | paragraph "Log in to your Pomodo Cloud account" | a paragraph, not a heading |
| Email input | getByRole('textbox', { name: 'Email Address' }) | textbox "Email Address" | `type=email` (browser strips leading/trailing spaces on input), autofocused, no `maxlength`, `name=Email` |
| Password input | getByRole('textbox', { name: 'Password' }) | textbox "Password" | masked by default (`type=password`) |
| Show-password toggle | `#togglePassword` (CSS) | button "" | **CSS justified:** the icon button has no accessible name and `tabindex=-1` (OBS-001). Toggles the Password input `type` password ↔ text |
| Keep me logged in | getByRole('checkbox', { name: 'Keep me logged in' }) | checkbox "Keep me logged in" | unchecked by default; `name=RememberMe` |
| Log in | getByRole('button', { name: 'Log in' }) | button "Log in" | form `POST /Account/Login`; a double-click sends **one** POST (verified 2026-12-10) |
| Forgot password? | getByRole('link', { name: 'Forgot password?' }) | link "Forgot password?" → `/Account/ForgotPassword` | |
| Contact support | getByRole('link', { name: 'Contact support' }) | link "Contact support" → `https://pomodosoftware.com/support/` | `target=_blank`, `rel="noopener noreferrer"` (re-verified) |
| Required message (email) | getByText('The Email field is required.') | generic "The Email field is required." | client-side, shown on empty submit |
| Required message (password) | getByText('The Password field is required.') | generic "The Password field is required." | client-side, shown on empty submit |
| Invalid e-mail format **(new 2026-12-10)** | getByText('The Email field is not a valid e-mail address.') | generic "The Email field is not a valid e-mail address." | client-side (`data-val-email`); Email textbox gets `[invalid]`. Also shown for the `<script>alert(1)</script>` payload — the form is not posted |
| Login error summary | getByRole('form').getByRole('listitem').filter({ hasText: 'Invalid login attempt.' }) | form → list → listitem "Invalid login attempt." | server-side. **Same text for an unknown e-mail and for a wrong password on a real account** (verified 2026-12-10, one attempt on `tech_user`); no "attempts remaining" / lockout text |
| Inactive-company error | getByRole('form').getByRole('listitem').filter({ hasText: "Your company's account is inactive." }) | listitem "Your company's account is inactive. If you feel this is incorrect, please call tech support." | 2026-12-09 evidence (sub_retailer_2 while Distribu-Houston was inactive). Houston is **active** today, so not reproducible without a temporary deactivation |
| Non-Chrome warning **(new 2026-12-10)** | `#browser-warning` (CSS) / getByText('please use Google Chrome', { exact: false }) | DOM `div#browser-warning` "Warning – For the best experience while using the Pomodo web application, please use Google Chrome." (display:none in Google Chrome) | shown by an inline `window.onload` script when `navigator.userAgentData.brands` has no "Google Chrome" — i.e. in Playwright's bundled Chromium, Firefox and WebKit (OBS-016). Not in the a11y tree when hidden |

### Automation-stage checks (2026-12-10 ~12:42 UTC, Playwright MCP, unauthenticated)

| Element / behaviour | Recommended Playwright locator / assertion | Evidence | Notes |
|---|---|---|---|
| Keyboard focus order | `expect(emailInput).toBeFocused()` → `Tab` → `expect(passwordInput).toBeFocused()` → `Tab` → `expect(logInButton).toBeFocused()` | Email autofocused; explicit `tabindex` Email 1, Password 2, Log in 3, Forgot password? 4, then Keep me logged in / Contact support (0); two real `Tab` presses went Email → Password → Log in | show-password button `tabindex=-1` is skipped (OBS-001) |
| Email marked invalid | expect(getByRole('textbox', { name: 'Email Address' })).toHaveAttribute('aria-invalid', 'true') | snapshot: textbox "Email Address" [invalid]; DOM `aria-invalid="true"`, class `input-validation-error` after `qa-not-an-email` + Log in | jQuery unobtrusive validation; URL stays `/Account/Login` |

## Forgot password (`/Account/ForgotPassword`) **(new 2026-12-10)**

| Element | Recommended Playwright locator | Snapshot evidence (role "name") | Notes |
|---|---|---|---|
| Heading | getByRole('heading', { name: 'Forgot your password?', level: 1 }) | heading "Forgot your password?" [level=1] | page title "Pomodo" |
| Sub-heading | getByRole('heading', { name: 'Enter your email', level: 3 }) | heading "Enter your email" [level=3] | |
| Email | getByRole('textbox', { name: 'Email' }) | textbox "Email" | |
| Email Link | getByRole('button', { name: 'Email Link' }) | button "Email Link" | **never click** in automation (sends a real e-mail) |
| Back to Login | getByRole('link', { name: 'Back to Login' }) | link " Back to Login" → `/Account/Login` | name starts with an icon glyph → substring match |

## Reusable components seen
- Top navigation (unauthenticated): navigation → one logo link to `/` with **no accessible name**, empty list on the login page;
  on `/` and `/Account/ForgotPassword` the list holds link "Login" (text "Login ›") → `/Account/Login`.
- No CAPTCHA / SSO / anti-forgery token on the login form (form fields: Email, Password, RememberMe only).
- No cookie banner, no consent overlay.

## States captured
- Empty submit: both "The Email field is required." and "The Password field is required." appear; URL stays on `/Account/Login`.
- Invalid format (`qa-not-an-email`, `<script>alert(1)</script>`): "The Email field is not a valid e-mail address."; no POST, no dialog.
- Unknown e-mail + any password: "Invalid login attempt."; e-mail kept, password cleared. **5 consecutive attempts** with
  `qa-auto-nonexistent@example.invalid` (2026-12-10): each ~150 ms, same message, no throttling, no CAPTCHA, no lockout text.
- Wrong password for `tech_user` (**one** attempt, 2026-12-10 12:04 UTC): "Invalid login attempt." — identical to the unknown
  e-mail case; no attempts-remaining text. The next correct sign-in succeeded (account not locked; a successful sign-in resets
  the ASP.NET Identity failure counter if lockout is enabled).
- E-mail in UPPER CASE + correct password: signs in (lookup is case-insensitive). Leading/trailing spaces cannot reach the
  server through the UI: the `type=email` input strips them.
- `LOGIN_PATH?ReturnUrl=%2FInventory%2FIndex` + valid sign-in → lands on `/Inventory/Index` (ReturnUrl honoured).
- Cookies: **Keep me logged in unchecked** → `.AspNet.ApplicationCookie` is a session cookie; **checked** → persistent cookie
  expiring **48 h** after sign-in. Both `HttpOnly`, `Secure`, `SameSite=None`.
- Sign-in duration 2026-12-10: 300–430 ms for `tech_user` (was ~6.5 s in discovery).
- Mobile 375×812: single-column layout, all controls visible (`qa/exploration/screenshots/2026-12-09-login-375.png`).
- Unknown route `/qa-auto-no-such-route-404` (unauthenticated) and `/DoesNotExist` (signed in): HTTP 404, default ASP.NET
  "Server Error in '/' Application. — The resource cannot be found." page (OBS-002). Locator:
  getByRole('heading', { name: 'The resource cannot be found.', level: 2 }); page title "The resource cannot be found.".
- Unauthenticated `/Admin/Index`, `/Customers/Index`, `/Configuration/Index`, `/Inventory/Index`, `/Account/SelectRetailer`
  redirect to `LOGIN_PATH?ReturnUrl=<encoded path>`; `/` shows the signed-out Welcome page instead.
