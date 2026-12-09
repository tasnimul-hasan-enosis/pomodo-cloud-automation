# Locators — Global overlays: Inactivity Warning, Connection Issue, MiniProfiler  (every signed-in page)   · verified 2026-12-09 via Playwright MCP · role: tech_user

Target component: `src/components/session-overlays.component.ts`. Both modals are server-rendered into every signed-in
page (`#inactive-warning-modal`, `#health-warning-modal`) with `data-backdrop="static"` and `data-keyboard="false"`
(no Escape / no backdrop click). Read-only exploration; timers were driven only inside this browser with Playwright's
`page.clock` and a local `page.route` abort — nothing was changed on the server.

## Inactivity Warning (`#inactive-warning-modal`)

Timer facts (inline page script): `inactiveTimeLimit = 240` minutes, `warningBefore = 1` minute, tick every 60 s.
The warning appears after **239 min** idle; auto-logout (POST `/Account/LogOff`, redirect to `/`) at **240 min**.
Activity (click, keydown; mousemove/scroll throttled 5 s) resets the timer, synchronised across tabs via
`BroadcastChannel('user-inactive-tracker')`. **Test hook:** `await page.clock.install()` before `goto`, then
`await page.clock.runFor('03:59:00')` + `runFor(5000)` for the Bootstrap fade → warning visible (verified).

| Element | Recommended Playwright locator | Snapshot evidence | Notes |
|---|---|---|---|
| Modal root | `page.locator('#inactive-warning-modal')` (CSS) | generic → heading [level=5] "Inactivity Warning" | **CSS justified:** no `role="dialog"` and the visible modal keeps `aria-hidden="true"`, so role locators do not see it by default |
| Title | modal.getByText('Inactivity Warning', { exact: true }) | heading [level=5]: Inactivity Warning | `getByRole('heading', { name: 'Inactivity Warning' })` returns 0 (aria-hidden) |
| Message | modal.getByText('You will be logged out in') | paragraph "You will be logged out in **1 minute** due to inactivity. Any unsaved data will be lost." | |
| Resume | modal.getByRole('button', { name: 'Resume', includeHidden: true }) | button: Resume (`#btnResume`) | verified: closes the modal, session continues, URL unchanged |
| Log Out | modal.getByRole('button', { name: 'Log Out', includeHidden: true }) | button: Log Out (`#btnLogout`) | page-wide "Log Out" matches **2** buttons (this + Connection modal) → always scope to the modal. Not clicked |

## Connection Issue (`#health-warning-modal`)

Trigger (inline script): when the global AJAX loader (`.ajax-loader`) has been visible for `healthPingStartDelayMs = 120 s`,
the page pings `GET /Health/Ping` (timeout 15 s) and then `GET /Account/SessionHealthCheck`, repeating every 60 s.
Failure → modal with one of these titles: default **"Connection Issue"**, **"Connection Problem"** (server unreachable),
**"Request Taking Too Long"** (session blocked), **"Signing out..."** (after Log Out → POST `/Health/LogOff`).
Simulated once with `page.route('**/Health/Ping**', r => r.abort())` + `ajaxLoaderStart()` + `page.clock.runFor(125000)`:
the title switched to "Connection Problem" with cookie-clearing instructions, but the loader was hidden again by the app
within the same tick so the modal closed before a snapshot (one retry used). Locators below are from the DOM, **not yet
confirmed in an accessibility snapshot** — re-verify when the automation stage builds the component.

| Element | Recommended Playwright locator | Evidence | Notes |
|---|---|---|---|
| Modal root | `page.locator('#health-warning-modal')` (CSS) | DOM: `div.modal#health-warning-modal[aria-labelledby=healthModalLabel][aria-hidden=true]` | CSS justified: same aria-hidden/no-role pattern as the inactivity modal |
| Title | modal.locator('#healthModalLabel') or modal.getByText(/^(Connection Issue|Connection Problem|Request Taking Too Long|Signing out\.\.\.)$/) | DOM h5 "Connection Issue" (default) → "Connection Problem" (observed) | text changes with the issue type |
| Body (default) | modal.getByText('We’re having trouble reaching the server right now.') | DOM | note the typographic apostrophe ’ |
| Body (server unreachable) | modal.getByText('PomodoCloud cannot reach the server right now.') | DOM (observed after simulated ping failure) | followed by "To recover: clear PomodoCloud site cookies and sign in again." + Chrome/Edge steps |
| Wait | modal.getByRole('button', { name: 'Wait', includeHidden: true }) | DOM `#btnHealthCancel` "Wait" | |
| Log Out | modal.getByRole('button', { name: 'Log Out', includeHidden: true }) | DOM `#btnHealthLogout` "Log Out" | not clicked |

## MiniProfiler (`.profiler-results`)
See `select-a-company.locators.md`. Hide with `page.keyboard.press('Alt+P')` per page, or block
`**/mini-profiler-resources/**` in the fixture. It intercepts clicks in the top-left corner (Select a Company → Select).

## Reusable components seen
- Global AJAX loader `.ajax-loader` (class `hidden` when idle) — a good generic "page busy" wait signal:
  `await expect(page.locator('.ajax-loader')).toHaveClass(/hidden/)` (CSS justified: no role/text).
- Screenshot: `qa/exploration/screenshots/2026-12-09-inactivity-warning-clock.png`.

## States captured
- Inactivity Warning shown via fake clock at 239 min; **Resume** closes it, user stays on `/`.
- Clock restored afterwards (`page.clock.resume()`); Home date heading ticks again in real time.
