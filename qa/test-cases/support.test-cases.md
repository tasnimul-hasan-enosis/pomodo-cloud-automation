# Pomodo Cloud test cases

Source analysis: `qa/analysis/support.analysis.md` · Last synced with live app: 2026-12-09 (discovery) · Owner: QA

## Group 01 - Support link presence

Source: `qa/requirements/support.md`, §1.1, §1.4, §2.2. Group precondition: Support is an external link; no in-app Support pages exist for retailers; read-only.

### 01-SPT-NAV-01 - Support is visible in the navbar for all retailer roles

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/` |
| Precondition | Logged in; read-only, no data changed. Run for `tech_user`, `non_tech_user`, `master_retailer` and `sub_retailer_1`. |
| Requirements | REQ-SPT-001 |
| Priority | P0 |
| Tags | @regression @smoke @spt |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Log in as each role in turn and read the navbar. | **Support** is visible for all four roles. |

### 01-SPT-NAV-02 - Support is visible on the Select a Company screen

| Field | Value |
| --- | --- |
| Role | Sub Retailer 1 — Evolve (`sub_retailer_1`, credentials from .env) |
| Environment | `BASE_URL` + `/Account/SelectRetailer` |
| Precondition | Logged in; read-only, no data changed. Do not depend on the **Select** control (an anchor without href, D5). |
| Requirements | REQ-SPT-002 |
| Priority | P1 |
| Tags | @regression @smoke @spt |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Log in as Sub Retailer 1 and stay on the **Select a Company** screen. | The screen is shown. |
| 2 | Read the navbar. | **Support** is visible. |

### 01-SPT-NAV-03 - Keyboard: Tab to Support and press Enter

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/` |
| Precondition | Logged in; read-only, no data changed. |
| Requirements | REQ-SPT-001 |
| Priority | P3 |
| Tags | @regression @spt |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Tab to **Support** in the navbar. | Focus is visible on the link. |
| 2 | Press Enter. | The link is activated (navigation to the external site). |

### 01-SPT-NAV-04 - Support is reachable on a narrow viewport

> Clarification needed: Q-SPT-003 — mobile/tablet usage is not confirmed in scope.

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/` |
| Precondition | Logged in; read-only, no data changed. Viewport about 375 px wide. |
| Requirements | REQ-SPT-001 |
| Priority | P3 |
| Tags | @regression @spt |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Resize to about 375 px and open the collapsed menu. | **Support** is reachable via the menu. |

### 01-SPT-NAV-05 - In-app Support pages are not reachable

> Clarification needed: Q-SPT-002 — whether in-app Support pages are planned and the expected direct-URL outcome is undefined.

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/` |
| Precondition | Logged in; read-only, no data changed. Guess URLs such as Feedback, Release Notes, About. |
| Requirements | REQ-SPT-008 |
| Priority | P3 |
| Tags | @regression @spt |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Look for **Feedback**, **About**, **Release Notes**, **Remote Support** in the retailer navbar and menus. | None of them is present. |
| 2 | Open guessed in-app URLs for those pages directly. | They are not reachable; no unhandled HTTP 500. |

## Group 02 - Support external links

Source: `qa/requirements/support.md`, §1.2, §1.3, §2.1. Group precondition: External destinations are not content-tested; assert href, host and navigation request only (Q-SPT-005).

### 02-SPT-LNK-01 - Support opens the external Pomodo resources site

> Clarification needed: Q-SPT-001 — same tab or new tab is undefined; Q-SPT-005 — external site reachability.

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/` |
| Precondition | Logged in; read-only, no data changed. Run for all four retailer roles. |
| Requirements | REQ-SPT-003 |
| Priority | P0 |
| Tags | @regression @smoke @spt |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Click **Support** (capture a new page or same-tab navigation). | The browser reaches the Google Sites "pomodo-resources" URL, outside the Pomodo Cloud host. |

### 02-SPT-LNK-02 - Login page shows Need help? Contact support with an external link

| Field | Value |
| --- | --- |
| Role | Anonymous (not logged in, no credentials) |
| Environment | `BASE_URL` + `/` |
| Precondition | No active session. Logged in; read-only, no data changed. |
| Requirements | REQ-SPT-004 |
| Priority | P1 |
| Tags | @regression @smoke @spt |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Open the login page. | **Need help? Contact support** is visible. |
| 2 | Read the link href. | It points to the Pomodo Software support page on an external host. |

### 02-SPT-LNK-03 - Contact support opens the external support page

> Clarification needed: Q-SPT-005 — external site reachability from the QA network; content is not asserted.

| Field | Value |
| --- | --- |
| Role | Anonymous (not logged in, no credentials) |
| Environment | `BASE_URL` + `/` |
| Precondition | No active session. Logged in; read-only, no data changed. |
| Requirements | REQ-SPT-004 |
| Priority | P2 |
| Tags | @regression @spt |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Click **Contact support** on the login page. | The external Pomodo Software support page opens (content not asserted). |

### 02-SPT-LNK-04 - User stays signed in after visiting Support

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/` |
| Precondition | Logged in; read-only, no data changed. Run for `tech_user`, `non_tech_user`, `master_retailer`. |
| Requirements | REQ-SPT-005 |
| Priority | P2 |
| Tags | @regression @spt |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Click **Support**, then return to the app tab (or use Back). | The user is still signed in and the app page loads. |

### 02-SPT-LNK-05 - Support links open safely and carry no session data

> Clarification needed: Q-SPT-001 — target/rel expectation depends on the same-tab vs new-tab decision.

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/` |
| Precondition | Logged in; read-only, no data changed. Also inspect **Contact support** on the login page. |
| Requirements | REQ-SPT-006 |
| Priority | P2 |
| Tags | @regression @spt |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Inspect the **Support** anchor. | When `target` is `_blank`, `rel` includes `noopener`; the URL has no query string with credentials or session data. |
| 2 | Inspect **Contact support** on the login page. | Same checks pass. |

### 02-SPT-LNK-06 - Ctrl+Click on Support opens a new tab at the external URL

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/` |
| Precondition | Logged in; read-only, no data changed. |
| Requirements | REQ-SPT-003 |
| Priority | P3 |
| Tags | @regression @spt |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Ctrl+Click (or middle-click) **Support**. | A new tab opens at the same external URL (the anchor has a real href). |

### 02-SPT-LNK-07 - External site unreachable leaves the app usable

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/` |
| Precondition | Logged in; read-only, no data changed. Abort the external request (route abort). |
| Requirements | REQ-SPT-003 |
| Priority | P3 |
| Tags | @regression @spt |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Abort the external request and click **Support**. | The app stays usable; no application error. |

### 02-SPT-LNK-08 - Support clicked during the Inactivity Warning

> Clarification needed: Q-SPT-001 — behaviour on an idle session is not specified; modal behaviour must not break.

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/` |
| Precondition | Logged in; read-only, no data changed. Requires the idle Inactivity Warning modal to be visible. |
| Requirements | REQ-SPT-003 |
| Priority | P3 |
| Tags | @regression @spt |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | With the Inactivity Warning modal visible, click **Support**. | The modal behaviour is not broken; link behaviour follows the app. |

## Group 03 - Super User Support modules

Source: `qa/requirements/support.md`, §1.4. Group precondition: Super User portal company **Modules** tab; presence only, no enablement changes.

### 03-SPT-SUP-01 - Modules tab lists the seven Support items

> Clarification needed: Q-SPT-004 — relation of Virtual Terminal* to the CWC Virtual Terminal navbar item; whether Super User has a Support link.

| Field | Value |
| --- | --- |
| Role | Super User (`super_user`, credentials from .env) |
| Environment | `BASE_URL` |
| Precondition | Logged in; read-only, no data changed. |
| Requirements | REQ-SPT-007 |
| Priority | P3 |
| Tags | @regression @spt |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Log in as Super User, open a company and its **Modules** tab, find the **Support** section. | The section is shown. |
| 2 | Read the items. | **Feedback***, **Remote Support***, **Generate User Manual***, **Release Notes***, **About***, **Report Explanations***, **Virtual Terminal*** are listed (`*` = not yet available). |

### 03-SPT-SUP-02 - Super User navbar has no Support link

> Clarification needed: Q-SPT-004 — whether the Super User portal should have a Support link is unconfirmed; observed navbar: Home, Options, Global Settings.

| Field | Value |
| --- | --- |
| Role | Super User (`super_user`, credentials from .env) |
| Environment | `BASE_URL` |
| Precondition | Logged in; read-only, no data changed. |
| Requirements | REQ-SPT-001 |
| Priority | P3 |
| Tags | @regression @spt |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Log in as Super User and read the navbar. | No **Support** link is present (Home, Options, Global Settings only). |
