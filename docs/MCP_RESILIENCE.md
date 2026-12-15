# Playwright MCP — Resilience Rules

Shared by every agent that drives the live browser (`qa-explorer`, `qa-automation-engineer`,
`qa-triager`). Goal: never burn a long session on a hung page, an expired login or a pop-up, and
never lose work that is already done.

## 0. Before opening the browser
- Run `node scripts/preflight.mjs`. If it prints **✖**, stop and run
  `node scripts/progress.mjs fail <stage> "Pre-flight: <first ✖ line>"`. Tell the user how to fix
  it (missing `.env` values, app unreachable, VPN). Do not try to explore an unreachable app.

## 1. Login and expired sessions
The MCP browser profile (`.playwright-mcp/profile`) is persistent, so a session may exist, or may
have expired since the last run.
- After **every** `browser_navigate`, check the snapshot. If the URL ends with `LOGIN_PATH` or a
  password field is visible on a page that should need login, the session has expired. Log in
  again with the role's **secret names** (`<ROLE>_USERNAME` / `<ROLE>_PASSWORD`), then navigate
  back to the page you wanted.
- If login fails **twice** (error message, still on the login page): stop, run
  `progress fail <stage> "Login failed for role <role>: <visible error text>"`, and report it.
  Usual causes: wrong credentials in `.env`, locked account, CAPTCHA or SSO.
- Wrong user logged in → log out through the UI. If that is impossible, tell the user to delete
  `.playwright-mcp/profile/`.

## 2. Slow pages
- Never snapshot a page that is still loading. After `browser_navigate` or an action that loads
  data, use `browser_wait_for` with text you expect (a heading or landmark label from the test
  case). Or wait for a loading text to disappear (`textGone: "Loading"`).
- Budget per page: **one** retry. If the page still does not load (timeout, blank page, 5xx), note it
  in the drift report as `ENVIRONMENT — <route> did not load (<error>)`, take a screenshot, and
  **move on** to the next page. Never loop.
- **Probe before snapshot (triage):** when the failing locator is known, check it with `browser_find` or a small read-only
  `browser_evaluate` first. Fall back to a full `browser_snapshot` if the probe is empty, ambiguous (>1 match), contradicts the
  error, or you suspect structural drift. Never write a new locator that did not come from a full snapshot.
- Use `browser_console_messages` / `browser_network_requests` only to gather evidence for a
  failure, not on every page.

## 3. Modals, dialogs and overlays
- **Native dialogs** (`alert`/`confirm`/`prompt`, "Leave site?"): handle them with
  `browser_handle_dialog`. Accept a dialog only when accepting it is harmless.
- **Cookie banners / consent / onboarding tours / chat widgets** that block clicks: dismiss them
  with their own visible button (e.g. "Accept", "Close", "Skip tour"). Record them in the locator
  map under "Reusable components seen" so automation can dismiss them too.
- **App modals** that are part of a flow: snapshot them (they are test targets). Record their
  locators scoped to the dialog role (`getByRole('dialog', { name })`).
- If a click "does nothing", take a new snapshot before retrying. An overlay or a disabled state is
  usually the cause.

## 4. Save work as you go (resumability)
- Write each page's `qa/exploration/<page>.locators.md` **as soon as that page is done**, not at
  the end. Append drift rows to the day's `drift-report-<YYYY-MM-DD>.md` page by page.
- Report each page with `progress step <stage> "Exploring <page> (<n>/<total>)"`, so an
  interrupted run shows exactly where it stopped.
- On resume, skip pages whose locator map is already `verified <today>` unless the user asked for
  a fresh pass.

## 5. Always
- `browser_close` when finished, and also after a `fail`.
- Never type, echo or write credential values. Use only the secret names.
