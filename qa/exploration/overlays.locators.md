# Locators — Global overlays: Inactivity Warning, Connection Issue, MiniProfiler  (every signed-in page)   · verified 2026-12-10 via Playwright MCP · role: tech_user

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

## Re-verification 2026-12-10 (~12:05–12:09 UTC, Slice 4) · role: tech_user

- Inactivity timer unchanged in the page script: `inactiveTimeLimit = 240`, `warningBefore = 1`, tick 60 s (warning at
  239 idle minutes, logout at 240). Not waited for; `page.clock` approach from 2026-12-09 still valid.
- **Connection modal confirmed in an accessibility snapshot.** The page exposes `window.setHealthModalContent(type)`,
  `window.showHealthModal()`, `window.hideHealthModal()` and `window.HealthIssueType` = { `SERVER_UNREACHABLE`,
  `SESSION_BLOCKED` }. Both states were rendered client-side only (no request sent, nothing changed on the server) and
  closed with their own button.

| State (trigger in the real flow) | Title | Body (key text) | Buttons | Button behaviour (page script) |
|---|---|---|---|---|
| Default markup (never shown as-is) | "Connection Issue" | "We’re having trouble reaching the server right now. You can log out and sign in again to recover." | Wait, Log Out | — |
| `SESSION_BLOCKED` — loader visible 120 s, `GET /Health/Ping` OK but `GET /Account/SessionHealthCheck` fails/times out (15 s) | **"Request Taking Too Long"** | "Your request is taking longer than expected." / "If you are running a data-intensive task or report, click Wait to continue." / "If not, click Log Out and sign in again." + info "Please note that your request is currently running in the background and will continue to do so." + warning "Clicking Log Out will cause you to restart your task from the beginning." | **Wait**, **Log Out** | Wait → `hideHealthModal()` (verified: modal closed, URL unchanged). Log Out → `logOutUser()` (only in this state; not clicked) |
| `SERVER_UNREACHABLE` — `GET /Health/Ping` fails | **"Connection Problem"** | strong "PomodoCloud cannot reach the server right now." + "To recover: clear PomodoCloud site cookies and sign in again." + "Chrome / Edge:" steps (… *Site settings*, Remove cookies for this site (or *Clear data*), Refresh the page and sign in again) | **Close** only (Log Out hidden; Wait relabelled "Close") | Close → `hideHealthModal()` (verified) |

| Element | Recommended Playwright locator | Snapshot evidence | Notes |
|---|---|---|---|
| Modal root | `page.locator('#health-warning-modal')` (CSS) | generic → heading [level=5] (no accessible name) | CSS justified: no dialog role, `aria-hidden="true"` stays on the open modal (OBS-007 pattern) |
| Title | modal.getByText(/^(Request Taking Too Long|Connection Problem)$/) | heading [level=5]: "Request Taking Too Long" / "Connection Problem" | role heading has **no name** in the a11y tree → use text |
| Wait | modal.getByRole('button', { name: 'Wait', includeHidden: true }) | button: Wait (`#btnHealthCancel`) | SESSION_BLOCKED only |
| Close | modal.getByRole('button', { name: 'Close', includeHidden: true }) | button: Close (same `#btnHealthCancel`, relabelled) | SERVER_UNREACHABLE only |
| Log Out | modal.getByRole('button', { name: 'Log Out', includeHidden: true }) | button: Log Out (`#btnHealthLogout`) | SESSION_BLOCKED only; page-wide "Log Out" matches 2 buttons → scope to the modal |

**Consequence for 06-HOME-SES-06:** aborting `GET /Health/Ping` produces **SERVER_UNREACHABLE** ("Connection Problem", Close
only) — not the Wait/Log Out modal. To reach **Wait** / **Log Out**, let `/Health/Ping` succeed and abort
`/Account/SessionHealthCheck` with `page.route` instead (proposed revision).

Screenshots: `qa/exploration/screenshots/2026-12-10-home-health-modal-session-blocked.png`,
`qa/exploration/screenshots/2026-12-10-home-health-modal-server-unreachable.png`.

## Automation-stage note (2026-12-10 ~12:56 UTC, page script read via Playwright MCP, role: tech_user)

- The page registers `$(document).ajaxStop(ajaxLoaderStop)` and `ajaxLoaderStop()` calls `hideHealthModal()`. The health
  requests (`GET /Health/Ping`, `GET /Account/SessionHealthCheck`) are ordinary (global) jQuery requests, so when they finish
  and no other jQuery request is pending, the loader **and** the modal are hidden again (this is why the 2026-12-09 simulation
  closed before a snapshot, and why a first automation attempt saw the modal disappear before **Wait** could be clicked).
- Automation therefore simulates the real "long-running request": `ajaxLoaderStart()` **plus** a jQuery request to
  `/qa-auto-long-running-request` that `page.route` holds and never fulfils (never sent to the server). With it pending,
  `#health-warning-modal` stays open until **Wait** / **Close** (verified by 06-HOME-SES-06 and 06-HOME-SES-07, verify-run).
  Implemented in `ConnectionIssueComponent.simulateLongRunningRequest()`.
