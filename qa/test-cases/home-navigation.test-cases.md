# Pomodo Cloud test cases

Source analysis: `qa/analysis/home-navigation.analysis.md` · Last synced with live app: 2026-12-10 · Owner: QA

## Group 01 - Sign-in page

Source: `qa/requirements/home-navigation.md`, §1. Group precondition: Browser has no stored session; `LOGIN_PATH` is reachable. Sign-in is slow (about 6.5 s) so waits must be event-based.

### 01-HOME-SIN-01 - Sign-in page shows all elements

> Revised 2026-12-09 per review: "Log in to your Pomodo Cloud account" is a paragraph under the **Welcome back** heading, not a heading.

| Field | Value |
| --- | --- |
| Role | Unauthenticated visitor (no role, no credentials) |
| Environment | `BASE_URL` + `LOGIN_PATH` |
| Precondition | No session. Read-only. |
| Requirements | REQ-HOME-001 |
| Priority | P1 |
| Tags | @regression @smoke @home |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Open `LOGIN_PATH` without a session. | The heading **Welcome back** and the text **Log in to your Pomodo Cloud account** are visible. |
| 2 | Inspect the form. | The fields **Email Address** and **Password**, the show-password icon button, the checkbox **Keep me logged in**, the button **Log in** and the links **Forgot password?** and **Contact support** are visible. |

### 01-HOME-SIN-02 - Sign in as Tech User lands on the dashboard

> Revised 2026-12-09 per review: "My Pomodo Dashboard" is the page title (document title), not a visible heading; Home shows a date/time heading and a greeting.

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `LOGIN_PATH` |
| Precondition | No session. Read-only. |
| Requirements | REQ-HOME-002 |
| Priority | P0 |
| Tags | @regression @smoke @home |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Open `LOGIN_PATH`, type the `tech_user` e-mail in **Email Address** and the password in **Password** (secret names, never values). | Both fields hold the entered values. |
| 2 | Click **Log in**. | The browser lands on `/` and the page title is **My Pomodo Dashboard**. |

### 01-HOME-SIN-03 - Sign in as Non-Tech User lands on the dashboard

> Revised 2026-12-09 per review: assert the page title **My Pomodo Dashboard** (not a heading).

| Field | Value |
| --- | --- |
| Role | Non-Tech User — Cake & Wedding Cottage (`non_tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `LOGIN_PATH` |
| Precondition | No session. Read-only. |
| Requirements | REQ-HOME-002 |
| Priority | P0 |
| Tags | @regression @home |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Open `LOGIN_PATH`, enter the `non_tech_user` credentials and click **Log in**. | The browser lands on `/` with the page title **My Pomodo Dashboard**. |

### 01-HOME-SIN-04 - Sign in as Master Retailer lands on the dashboard

> Revised 2026-12-09 per review: assert the page title **My Pomodo Dashboard** (not a heading).

| Field | Value |
| --- | --- |
| Role | Master Retailer — Distribu-HQ (`master_retailer`, credentials from .env) |
| Environment | `BASE_URL` + `LOGIN_PATH` |
| Precondition | No session. Read-only. |
| Requirements | REQ-HOME-002 |
| Priority | P0 |
| Tags | @regression @smoke @home |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Open `LOGIN_PATH`, enter the `master_retailer` credentials and click **Log in**. | The browser lands on `/` with the page title **My Pomodo Dashboard**. |

### 01-HOME-SIN-05 - Sub Retailer signs in through company selection

> Revised 2026-12-09 per review: **Select a Company** is the page title of `/Account/SelectRetailer`; the **Select** action of the Evolve row is covered by the QA MiniProfiler panel (OBS-003) — hide it (Alt+P) or block it before clicking.

| Field | Value |
| --- | --- |
| Role | Sub Retailer 1 — Evolve (`sub_retailer_1`, credentials from .env) |
| Environment | `BASE_URL` + `LOGIN_PATH` |
| Precondition | No session. Read-only. |
| Requirements | REQ-HOME-002 |
| Priority | P0 |
| Tags | @regression @home |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Open `LOGIN_PATH`, enter the `sub_retailer_1` credentials and click **Log in**. | `/Account/SelectRetailer` opens with the page title **Select a Company** and a row `diswh` / **Evolve**. |
| 2 | Click **Select** in the Evolve row. | The browser reaches `/` with the page title **My Pomodo Dashboard** and the user menu "Tech Support Evolve". |

### 01-HOME-SIN-06 - Super User lands on System Administration

| Field | Value |
| --- | --- |
| Role | Super User (`super_user`, credentials from .env) |
| Environment | `BASE_URL` + `LOGIN_PATH` |
| Precondition | No session. Read-only. |
| Requirements | REQ-HOME-002 |
| Priority | P1 |
| Tags | @regression @home |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Open `LOGIN_PATH`, enter the `super_user` credentials and click **Log in**. | The sign-in completes (allow an extended timeout) and the page **System Administration** (`/Admin/Index`) is shown. |

### 01-HOME-SIN-07 - Forgot password link opens the reset page

| Field | Value |
| --- | --- |
| Role | Unauthenticated visitor (no role, no credentials) |
| Environment | `BASE_URL` + `LOGIN_PATH` |
| Precondition | No session. Read-only. |
| Requirements | REQ-HOME-005 |
| Priority | P2 |
| Tags | @regression @home |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Open `LOGIN_PATH` and click **Forgot password?**. | The browser navigates to `/Account/ForgotPassword`. |

### 01-HOME-SIN-08 - Contact support link targets an external site

| Field | Value |
| --- | --- |
| Role | Unauthenticated visitor (no role, no credentials) |
| Environment | `BASE_URL` + `LOGIN_PATH` |
| Precondition | No session. Read-only; do not interact with the third-party site. |
| Requirements | REQ-HOME-006 |
| Priority | P3 |
| Tags | @regression @home |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Open `LOGIN_PATH` and inspect the **Contact support** link (target/href, new-tab behaviour, `rel`). | The link points to a site outside the application origin; the application page and session are unchanged. |

### 01-HOME-SIN-09 - Show-password button is available next to Password

> Revised 2026-12-09 per review: Q-HOME-007 answered by live exploration — the password is masked by default and the icon button toggles the field to plain text. The button has no accessible name and is not in the Tab order (OBS-001), so automation locates it by id (`#togglePassword`).

| Field | Value |
| --- | --- |
| Role | Unauthenticated visitor (no role, no credentials) |
| Environment | `BASE_URL` + `LOGIN_PATH` |
| Precondition | No session. Read-only. |
| Requirements | REQ-HOME-007 |
| Priority | P2 |
| Tags | @regression @home |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Open `LOGIN_PATH` and type `QA-Pass-123` in **Password**. | The value is masked (input type password) and the show-password icon button is visible next to the field. |
| 2 | Click the show-password icon button. | The value is shown as plain text (input type text). |
| 3 | Click the icon button again. | The value is masked again. |

### 01-HOME-SIN-10 - Keep me logged in checkbox can be toggled

| Field | Value |
| --- | --- |
| Role | Unauthenticated visitor (no role, no credentials) |
| Environment | `BASE_URL` + `LOGIN_PATH` |
| Precondition | No session. Read-only. |
| Requirements | REQ-HOME-008 |
| Priority | P3 |
| Tags | @regression @home |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Open `LOGIN_PATH` and check **Keep me logged in**. | The checkbox is checked. |
| 2 | Uncheck **Keep me logged in**. | The checkbox is unchecked. |

### 01-HOME-SIN-11 - Keep me logged in changes session lifetime

> Clarification needed: Q-HOME-004 — what does **Keep me logged in** change (persistent cookie, longer inactivity limit)?
> Manual only: needs a browser restart and waiting past the inactivity period; expected behaviour is undefined.

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `LOGIN_PATH` |
| Precondition | No session. Read-only. |
| Requirements | REQ-HOME-008 |
| Priority | P3 |
| Tags | @regression @home |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Sign in with **Keep me logged in** checked, close and reopen the browser, open `/`. | Session lifetime per Q-HOME-004 (not asserted until answered). |
| 2 | Repeat with **Keep me logged in** unchecked. | Difference in session lifetime documented per Q-HOME-004. |

### 01-HOME-SIN-12 - Inactive company user cannot sign in

| Field | Value |
| --- | --- |
| Role | Sub Retailer 2 — Distribu-Houston (`sub_retailer_2`, credentials from .env) |
| Environment | `BASE_URL` + `LOGIN_PATH` |
| Precondition | Distribu-Houston is still inactive (must run before RTL test `01-RTL-ENA-01` enables it, or after its restore step). Read-only. |
| Requirements | REQ-HOME-003 |
| Priority | P2 |
| Tags | @regression @home |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Open `LOGIN_PATH`, enter the `sub_retailer_2` credentials and click **Log in**. | The user stays on the login page. |
| 2 | Read the message. | The message begins "Your company's account is inactive" (full text: "Your company's account is inactive. If you feel this is incorrect, please call tech support."). |

### 01-HOME-SIN-13 - Wrong password does not sign in

> Clarification needed: Q-HOME-001 — what message is shown for a wrong password? Only "not authenticated, stays on sign-in" is asserted.

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `LOGIN_PATH` |
| Precondition | No session. Read-only. Do not repeat many times (lockout risk, Q-HOME-005). |
| Requirements | REQ-HOME-004 |
| Priority | P1 |
| Tags | @regression @home |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Enter the `tech_user` e-mail in **Email Address** and `QA-wrong-Pass-1` in **Password**; click **Log in**. | The user is not authenticated and stays on the sign-in page. |

### 01-HOME-SIN-14 - Unknown e-mail does not sign in

> Revised 2026-12-09 per review: Q-HOME-001 partly answered — an unknown e-mail shows the generic summary "Invalid login attempt." (no hint that the account does not exist).

| Field | Value |
| --- | --- |
| Role | Unauthenticated visitor (no role, no credentials) |
| Environment | `BASE_URL` + `LOGIN_PATH` |
| Precondition | No session. Read-only. |
| Requirements | REQ-HOME-004 |
| Priority | P1 |
| Tags | @regression @home |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Enter `qa-unknown-user@example.invalid` in **Email Address** and `QA-wrong-Pass-1` in **Password**; click **Log in**. | The user is not authenticated, stays on the sign-in page and the message **Invalid login attempt.** is shown; the e-mail value is kept and the password is cleared. |

### 01-HOME-SIN-15 - Empty or partial form does not sign in

> Revised 2026-12-09 per review: Q-HOME-002 answered by live exploration — client-side messages "The Email field is required." and "The Password field is required." are shown for empty fields.

| Field | Value |
| --- | --- |
| Role | Unauthenticated visitor (no role, no credentials) |
| Environment | `BASE_URL` + `LOGIN_PATH` |
| Precondition | No session. Read-only. |
| Requirements | REQ-HOME-004 |
| Priority | P1 |
| Tags | @regression @home |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Click **Log in** with both fields empty. | Not authenticated; stays on the sign-in page; **The Email field is required.** and **The Password field is required.** are shown. |
| 2 | Fill only **Email Address** (`qa-user@example.invalid`) and click **Log in**. | Not authenticated; stays on the sign-in page; **The Password field is required.** is shown. |
| 3 | Clear the form, fill only **Password** (`QA-Pass-123`) and click **Log in**. | Not authenticated; stays on the sign-in page; **The Email field is required.** is shown. |

### 01-HOME-SIN-16 - Script payload in e-mail is not executed

| Field | Value |
| --- | --- |
| Role | Unauthenticated visitor (no role, no credentials) |
| Environment | `BASE_URL` + `LOGIN_PATH` |
| Precondition | No session. Read-only. |
| Requirements | REQ-HOME-004 |
| Priority | P2 |
| Tags | @regression @home |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Enter `<script>alert(1)</script>` in **Email Address**, `QA-Pass-123` in **Password** and click **Log in**. | Not authenticated; no script/dialog executes and no unescaped payload is rendered in any message. |

### 01-HOME-SIN-17 - Double-click on Log in signs in once

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `LOGIN_PATH` |
| Precondition | No session. Read-only. |
| Requirements | REQ-HOME-002 |
| Priority | P2 |
| Tags | @regression @home |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Enter the `tech_user` credentials and double-click **Log in**. | A single successful sign-in: **My Pomodo Dashboard** is shown with no error or duplicate-session problem. |

### 01-HOME-SIN-18 - E-mail with spaces and different case

> Clarification needed: Q-HOME-012 — is the e-mail trimmed and case-insensitive at sign-in?

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `LOGIN_PATH` |
| Precondition | No session. Read-only. |
| Requirements | REQ-HOME-004 |
| Priority | P3 |
| Tags | @regression @home |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Enter the `tech_user` e-mail with leading and trailing spaces, then with upper-case letters, with the correct password; click **Log in**. | Outcome per Q-HOME-012 (not asserted until answered). |

## Group 02 - Navbar and user menu

Source: `qa/requirements/home-navigation.md`, §2. Group precondition: User is signed in and on the Home page `/`. Read-only.

### 02-HOME-NAV-01 - Tech User navbar items

> Deprecated 2026-12-10: asserted a hardcoded navbar / Home-tile set. Top-level retailer modules (navbar entries such as Orders, Virtual Terminal, Inventory, Customers, Reports, Configuration) and the module-dependent Home tiles are configured **per company by the Super User** (Super User → company → **Modules** tab) and can change at any time; they are not fixed per role. Visibility is covered dynamically by the toggle-and-restore tests (`05-RBAC-CAS-01`, `04-SU-MOD-07`, `01-ORD-ADD-03`), the setup checks (`07-SU-SET-01/02`) and the Tech vs Non-Tech parity check (`01-RBAC-VIS-05`) (QA decision).
>
> Revised 2026-12-09 per review: SETUP-01 adds **Orders** for Cake & Wedding Cottage.
>
> Revised 2026-12-09 per review: after SETUP-01 (applied 2026-12-09) **Orders** is a dropdown that contains **Orders** and **Virtual Terminal**; Virtual Terminal is no longer a top-level item.

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` |
| Precondition | SETUP-01 applied (`07-SU-SET-01`). Signed in. Read-only. |
| Requirements | REQ-HOME-009 |
| Priority | P0 |
| Tags | @regression @smoke @home |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Read the top navbar. | The top-level items are exactly **Home**, **Reports**, **Customers**, **Inventory**, **Orders**, **Configuration**, **Support** (plus the user menu). |
| 2 | Open the **Orders** dropdown. | It lists **Orders** (`/Orders/Index`) and **Virtual Terminal** (`/VirtualTerminal/ProcessCCTransaction`). |

### 02-HOME-NAV-02 - Non-Tech User navbar items

> Deprecated 2026-12-10: asserted a hardcoded navbar / Home-tile set. Top-level retailer modules (navbar entries such as Orders, Virtual Terminal, Inventory, Customers, Reports, Configuration) and the module-dependent Home tiles are configured **per company by the Super User** (Super User → company → **Modules** tab) and can change at any time; they are not fixed per role. Visibility is covered dynamically by the toggle-and-restore tests (`05-RBAC-CAS-01`, `04-SU-MOD-07`, `01-ORD-ADD-03`), the setup checks (`07-SU-SET-01/02`) and the Tech vs Non-Tech parity check (`01-RBAC-VIS-05`) (QA decision).
>
> Clarification needed: Q-ORD-017 — after SETUP-01, whether the Non-Tech User sees **Orders** may depend on the user record (Special Permissions: Orders); Orders is recorded, not asserted, until answered.
>
> Revised 2026-12-09 per review: SETUP-01 adds **Orders** for Cake & Wedding Cottage.

| Field | Value |
| --- | --- |
| Role | Non-Tech User — Cake & Wedding Cottage (`non_tech_user`, credentials from .env) |
| Environment | `BASE_URL` |
| Precondition | SETUP-01 applied (`07-SU-SET-01`). Signed in. Read-only. |
| Requirements | REQ-HOME-009 |
| Priority | P0 |
| Tags | @regression @home |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Read the top navbar. | The items are **Home**, **Reports**, **Customers**, **Inventory**, **Virtual Terminal**, **Configuration**, **Support**, plus **Orders** if granted (recorded per Q-ORD-017). |

### 02-HOME-NAV-03 - Master Retailer navbar items

> Deprecated 2026-12-10: asserted a hardcoded navbar / Home-tile set. Top-level retailer modules (navbar entries such as Orders, Virtual Terminal, Inventory, Customers, Reports, Configuration) and the module-dependent Home tiles are configured **per company by the Super User** (Super User → company → **Modules** tab) and can change at any time; they are not fixed per role. Visibility is covered dynamically by the toggle-and-restore tests (`05-RBAC-CAS-01`, `04-SU-MOD-07`, `01-ORD-ADD-03`), the setup checks (`07-SU-SET-01/02`) and the Tech vs Non-Tech parity check (`01-RBAC-VIS-05`) (QA decision).

| Field | Value |
| --- | --- |
| Role | Master Retailer — Distribu-HQ (`master_retailer`, credentials from .env) |
| Environment | `BASE_URL` |
| Precondition | Signed in. Read-only. |
| Requirements | REQ-HOME-010 |
| Priority | P1 |
| Tags | @regression @smoke @home |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Read the top navbar. | The items are exactly **Home**, **Reports**, **Customers**, **Inventory**, **Orders**, **Configuration**, **Support**. |

### 02-HOME-NAV-04 - Sub Retailer 1 navbar items

> Deprecated 2026-12-10: asserted a hardcoded navbar / Home-tile set. Top-level retailer modules (navbar entries such as Orders, Virtual Terminal, Inventory, Customers, Reports, Configuration) and the module-dependent Home tiles are configured **per company by the Super User** (Super User → company → **Modules** tab) and can change at any time; they are not fixed per role. Visibility is covered dynamically by the toggle-and-restore tests (`05-RBAC-CAS-01`, `04-SU-MOD-07`, `01-ORD-ADD-03`), the setup checks (`07-SU-SET-01/02`) and the Tech vs Non-Tech parity check (`01-RBAC-VIS-05`) (QA decision).
>
> Revised 2026-12-10 per review: Q-SU-017 resolved — enabling the sub-retailer from its Master Retailer (Distribu-HQ) is the expected workflow; after it `sub_retailer_1` sees the operational modules. Unblocked.
>
> Revised 2026-12-09 per review: Q-HOME-006 answered — SETUP-02 enables Evolve's operational modules (was: Home and Support only, observed before setup). Priority raised P2 → P1.

| Field | Value |
| --- | --- |
| Role | Sub Retailer 1 — Evolve (`sub_retailer_1`, credentials from .env) |
| Environment | `BASE_URL` |
| Precondition | SETUP-02 applied (`07-SU-SET-02`). Signed in and company selected. Read-only. |
| Requirements | REQ-HOME-011 |
| Priority | P1 |
| Tags | @regression @home |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Read the top navbar. | **Home**, **Inventory**, **Customers**, **Orders**, **Reports**, **Configuration** and **Support** are shown; **Virtual Terminal** is not. |

### 02-HOME-NAV-05 - Company-specific items are absent

> Deprecated 2026-12-10: asserted a hardcoded navbar / Home-tile set. Top-level retailer modules (navbar entries such as Orders, Virtual Terminal, Inventory, Customers, Reports, Configuration) and the module-dependent Home tiles are configured **per company by the Super User** (Super User → company → **Modules** tab) and can change at any time; they are not fixed per role. Visibility is covered dynamically by the toggle-and-restore tests (`05-RBAC-CAS-01`, `04-SU-MOD-07`, `01-ORD-ADD-03`), the setup checks (`07-SU-SET-01/02`) and the Tech vs Non-Tech parity check (`01-RBAC-VIS-05`) (QA decision).
>
> Revised 2026-12-09 per review: Virtual Terminal now sits inside the **Orders** dropdown for CWC.
>
> Revised 2026-12-09 per review: SETUP-01 enables Orders for Cake & Wedding Cottage, so step 1 now checks that the Tech User **has** Orders (was: Orders not present). Absence of Orders is covered by `01-ORD-ADD-03` while Orders is disabled.

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` |
| Precondition | SETUP-01 applied (`07-SU-SET-01`). Signed in. Read-only. Second part runs as `master_retailer` in a separate session. |
| Requirements | REQ-HOME-009, REQ-HOME-010 |
| Priority | P1 |
| Tags | @regression @home |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | As `tech_user`, look for **Orders** in the navbar and open its dropdown. | **Orders** is present and its dropdown contains **Virtual Terminal** (specific to Cake & Wedding Cottage). |
| 2 | Sign in as `master_retailer` (Distribu-HQ), look for **Virtual Terminal** in the navbar and in the **Orders** dropdown. | **Virtual Terminal** is not present. |

### 02-HOME-NAV-06 - Navbar links open the mapped routes

> Revised 2026-12-09 per review: after SETUP-01 Virtual Terminal is reached through the **Orders** dropdown.
>
> Revised 2026-12-10 per review (QA decision): each step applies only when that entry is shown for the signed-in company — modules are configured per company by the Super User; the TC checks the link → route mapping, not which modules exist.

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` |
| Precondition | Signed in. Read-only. |
| Requirements | REQ-HOME-012 |
| Priority | P1 |
| Tags | @regression @smoke @home |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Click **Reports**. | URL is `/MyHub/Index`; page renders without an error page. |
| 2 | Click **Customers**. | URL is `/Customers/Index`. |
| 3 | Click **Inventory**. | URL is `/Inventory/Index`. |
| 4 | Open the **Orders** dropdown and click **Virtual Terminal**. | URL is `/VirtualTerminal/ProcessCCTransaction`. |
| 5 | Click **Configuration**. | URL is `/Configuration/Index`. |
| 6 | Click **Home**. | URL is `/`. |

### 02-HOME-NAV-07 - Orders link opens the Orders list

| Field | Value |
| --- | --- |
| Role | Master Retailer — Distribu-HQ (`master_retailer`, credentials from .env) |
| Environment | `BASE_URL` |
| Precondition | Signed in. Read-only. |
| Requirements | REQ-HOME-012 |
| Priority | P1 |
| Tags | @regression @home |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Click **Orders** in the navbar. | URL is `/Orders/Index` and the page title is **Orders**. |

### 02-HOME-NAV-08 - Support opens the external resources site

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` |
| Precondition | Signed in. Read-only. Check link target/new tab only; do not automate the third-party site. |
| Requirements | REQ-HOME-013 |
| Priority | P2 |
| Tags | @regression @home |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Activate **Support** in the navbar. | The external Pomodo resources (Google Sites) page opens (new tab or outside the app); the application page is unchanged. |

### 02-HOME-NAV-09 - User menu for Tech User

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` |
| Precondition | Signed in. Read-only. |
| Requirements | REQ-HOME-014 |
| Priority | P1 |
| Tags | @regression @smoke @home |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Open the user menu. | It shows **Tech Support** with **Cake & Wedding Cottage**, the user's e-mail, a **Profile** link and **Sign out**. |

### 02-HOME-NAV-10 - User menu for Non-Tech User

| Field | Value |
| --- | --- |
| Role | Non-Tech User — Cake & Wedding Cottage (`non_tech_user`, credentials from .env) |
| Environment | `BASE_URL` |
| Precondition | Signed in. Read-only. |
| Requirements | REQ-HOME-014 |
| Priority | P2 |
| Tags | @regression @home |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Open the user menu. | It shows **Cathy C** with **Cake & Wedding Cottage**, the e-mail, **Profile** and **Sign out**. |

### 02-HOME-NAV-11 - User menu for Master Retailer

| Field | Value |
| --- | --- |
| Role | Master Retailer — Distribu-HQ (`master_retailer`, credentials from .env) |
| Environment | `BASE_URL` |
| Precondition | Signed in. Read-only. |
| Requirements | REQ-HOME-014 |
| Priority | P2 |
| Tags | @regression @home |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Open the user menu. | It shows **Tech Support** with **Distribu-HQ**, the e-mail, **Profile** and **Sign out**. |

### 02-HOME-NAV-12 - Profile opens My Profile

> Clarification needed: Q-HOME-009 — content of **My Profile**; only title and URL are asserted.

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` |
| Precondition | Signed in. Read-only; do not change profile data. |
| Requirements | REQ-HOME-023 |
| Priority | P3 |
| Tags | @regression @home |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Open the user menu and click **Profile**. | URL is `/Manage/Index` and the page title is **My Profile**. |

### 02-HOME-NAV-13 - Sign out ends the session

> Revised 2026-12-09 per review: Sign out lands on the signed-out Welcome page `/` (heading **Welcome to Your Pomodo Cloud!** with a **Login** link), not on the sign-in form.

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` |
| Precondition | Signed in with a fresh session (not the shared stored session). |
| Requirements | REQ-HOME-015 |
| Priority | P0 |
| Tags | @regression @smoke @home |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Open the user menu and click **Sign out**. | The signed-out Welcome page `/` is shown with the heading **Welcome to Your Pomodo Cloud!** and a **Login** link; the user menu is gone. |
| 2 | Click **Login**. | The sign-in page (`LOGIN_PATH`, heading **Welcome back**) is shown. |

### 02-HOME-NAV-14 - Protected pages are not reachable after sign out

> Revised 2026-12-09 per review: `/` without a session shows the signed-out Welcome page instead of redirecting; a protected route is used for the redirect check.

> Clarification needed: Q-HOME-008 — exact redirect URL and whether the server session is invalidated.

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` |
| Precondition | Signed in with a fresh session (not the shared stored session). |
| Requirements | REQ-HOME-015 |
| Priority | P0 |
| Tags | @regression @home |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Click **Sign out**, then press the browser Back button. | Protected content is not shown (no user menu, no module data). |
| 2 | Open `/` directly. | The signed-out Welcome page (**Welcome to Your Pomodo Cloud!**) is shown, not the dashboard. |
| 3 | Open `/Inventory/Index` directly. | The user is redirected to `LOGIN_PATH` with a `ReturnUrl`. |

### 02-HOME-NAV-15 - Unauthenticated direct URL redirects to sign-in

> Clarification needed: Q-HOME-010 — is the user returned to the requested URL after sign-in (`ReturnUrl`)?

| Field | Value |
| --- | --- |
| Role | Unauthenticated visitor (no role, no credentials) |
| Environment | `BASE_URL` + `/Customers/Index` and `/Configuration/Index` |
| Precondition | No session. Read-only. |
| Requirements | REQ-HOME-012 |
| Priority | P1 |
| Tags | @regression @home |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Open `/Customers/Index` without a session. | The page is not shown; the sign-in page is displayed. |
| 2 | Open `/Configuration/Index` without a session. | The page is not shown; the sign-in page is displayed. |

### 02-HOME-NAV-16 - Unknown route shows a non-working-page response

> Clarification needed: Q-HOME-011 — expected content of the 404 response; only "not a normal page" is asserted.

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/DoesNotExist` |
| Precondition | Signed in. Read-only. |
| Requirements | REQ-HOME-012 |
| Priority | P3 |
| Tags | @regression @home |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Open `/DoesNotExist`. | A not-found/non-working-page response is shown (no application page, no stack trace); content per Q-HOME-011. |

### 02-HOME-NAV-17 - Refresh and Back/Forward keep the session

> Revised 2026-12-09 per review: Q-HOME-013 answered visually — the active navbar item is rendered bold/underlined (no aria-current); still not asserted.

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` |
| Precondition | Signed in. Read-only. |
| Requirements | REQ-HOME-012 |
| Priority | P2 |
| Tags | @regression @home |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | On Home press F5; then open **Inventory** and the Virtual Terminal and press F5 on each. | The same page re-renders and the session stays valid. |
| 2 | Navigate Home → **Inventory** → **Customers**, then use Back and Forward. | Each step shows the expected page; active-item styling is not asserted (Q-HOME-013). |

### 02-HOME-NAV-18 - Navbar and sign-in operable by keyboard

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `LOGIN_PATH` |
| Precondition | No session at start. Read-only. |
| Requirements | REQ-HOME-001, REQ-HOME-009 |
| Priority | P3 |
| Tags | @regression @home |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Using only the keyboard, reach **Email Address**, **Password** and **Log in** on the sign-in page and sign in. | Every field has a programmatic label and focus order is logical; sign-in succeeds. |
| 2 | Using only the keyboard, open the user menu and activate navbar items. | The user menu and navbar items are operable with the keyboard. |

### 02-HOME-NAV-19 - Navbar usable at narrow viewport

> Clarification needed: Q-HOME-015 — is the mobile/tablet project in scope? Run only if confirmed.

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` |
| Precondition | Signed in. Read-only. |
| Requirements | REQ-HOME-009 |
| Priority | P3 |
| Tags | @regression @home |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Resize the viewport to 768 px, then 375 px wide. | The navbar remains usable (collapse/menu) and all items are reachable. |

### 02-HOME-NAV-20 - Long user or company name in the user menu

> Clarification needed: Q-HOME-020 — which user/company record with a very long name may be used as test data?

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` |
| Precondition | A user/company with a very long name exists (test data to confirm). Read-only. |
| Requirements | REQ-HOME-014 |
| Priority | P3 |
| Tags | @regression @home |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Open the user menu as the long-name user. | The text wraps or truncates without breaking the navbar layout. |

## Group 03 - Home page and tiles

Source: `qa/requirements/home-navigation.md`, §3. Group precondition: User is signed in and on Home `/`. Read-only.

### 03-HOME-TIL-01 - Home shows date/time heading and user name

> Clarification needed: Q-HOME-014 — which timezone/locale drives the heading; only the format pattern is asserted.

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` |
| Precondition | Signed in. Read-only. |
| Requirements | REQ-HOME-016 |
| Priority | P2 |
| Tags | @regression @home |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Open Home. | A heading with a date/time in the observed pattern (e.g. "Wednesday, December 9th, 2:08:57 AM") and the signed-in user's name are shown. Assert the pattern, never an exact string. |

### 03-HOME-TIL-02 - Home date/time heading keeps updating

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` |
| Precondition | Signed in. Read-only. |
| Requirements | REQ-HOME-016 |
| Priority | P3 |
| Tags | @regression @home |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Read the time in the heading, wait for it to change (event-based, no fixed sleep). | The time value updates and the format still matches the pattern. |

### 03-HOME-TIL-03 - Home tiles for Tech User

> Deprecated 2026-12-10: asserted a hardcoded navbar / Home-tile set. Top-level retailer modules (navbar entries such as Orders, Virtual Terminal, Inventory, Customers, Reports, Configuration) and the module-dependent Home tiles are configured **per company by the Super User** (Super User → company → **Modules** tab) and can change at any time; they are not fixed per role. Visibility is covered dynamically by the toggle-and-restore tests (`05-RBAC-CAS-01`, `04-SU-MOD-07`, `01-ORD-ADD-03`), the setup checks (`07-SU-SET-01/02`) and the Tech vs Non-Tech parity check (`01-RBAC-VIS-05`) (QA decision).
>
> Revised 2026-12-09 per review: Stage 3 recording after SETUP-01 — **New Order** is shown as the second tile.

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` |
| Precondition | SETUP-01 applied (`07-SU-SET-01`). Signed in. Read-only. |
| Requirements | REQ-HOME-017 |
| Priority | P1 |
| Tags | @regression @smoke @home |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | List the Home quick tiles. | **Dashboard**, **New Order**, **Purchase Orders**, **Product Quick Add**, **POS Z Reports**, **User Configuration** are shown in this order (was: no New Order, before setup). |

### 03-HOME-TIL-04 - Home tiles for Non-Tech User

> Deprecated 2026-12-10: asserted a hardcoded navbar / Home-tile set. Top-level retailer modules (navbar entries such as Orders, Virtual Terminal, Inventory, Customers, Reports, Configuration) and the module-dependent Home tiles are configured **per company by the Super User** (Super User → company → **Modules** tab) and can change at any time; they are not fixed per role. Visibility is covered dynamically by the toggle-and-restore tests (`05-RBAC-CAS-01`, `04-SU-MOD-07`, `01-ORD-ADD-03`), the setup checks (`07-SU-SET-01/02`) and the Tech vs Non-Tech parity check (`01-RBAC-VIS-05`) (QA decision).

| Field | Value |
| --- | --- |
| Role | Non-Tech User — Cake & Wedding Cottage (`non_tech_user`, credentials from .env) |
| Environment | `BASE_URL` |
| Precondition | SETUP-01 applied (`07-SU-SET-01`). Signed in. Read-only. |
| Requirements | REQ-HOME-017 |
| Priority | P1 |
| Tags | @regression @home |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | List the Home quick tiles. | **Dashboard**, **Purchase Orders**, **Product Quick Add**, **POS Z Reports**, **User Configuration** are shown; **New Order** per the Stage 3 recording after SETUP-01 [TBD — verify in exploration] (was: not shown, before setup). |

### 03-HOME-TIL-05 - Home tiles for Master Retailer

> Deprecated 2026-12-10: asserted a hardcoded navbar / Home-tile set. Top-level retailer modules (navbar entries such as Orders, Virtual Terminal, Inventory, Customers, Reports, Configuration) and the module-dependent Home tiles are configured **per company by the Super User** (Super User → company → **Modules** tab) and can change at any time; they are not fixed per role. Visibility is covered dynamically by the toggle-and-restore tests (`05-RBAC-CAS-01`, `04-SU-MOD-07`, `01-ORD-ADD-03`), the setup checks (`07-SU-SET-01/02`) and the Tech vs Non-Tech parity check (`01-RBAC-VIS-05`) (QA decision).

| Field | Value |
| --- | --- |
| Role | Master Retailer — Distribu-HQ (`master_retailer`, credentials from .env) |
| Environment | `BASE_URL` |
| Precondition | Signed in. Read-only. |
| Requirements | REQ-HOME-017 |
| Priority | P1 |
| Tags | @regression @home |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | List the Home quick tiles. | The five tiles **Dashboard**, **Purchase Orders**, **Product Quick Add**, **POS Z Reports**, **User Configuration** plus **New Order** are shown. |

### 03-HOME-TIL-06 - Home tiles for Sub Retailer 1

> Deprecated 2026-12-10: asserted a hardcoded navbar / Home-tile set. Top-level retailer modules (navbar entries such as Orders, Virtual Terminal, Inventory, Customers, Reports, Configuration) and the module-dependent Home tiles are configured **per company by the Super User** (Super User → company → **Modules** tab) and can change at any time; they are not fixed per role. Visibility is covered dynamically by the toggle-and-restore tests (`05-RBAC-CAS-01`, `04-SU-MOD-07`, `01-ORD-ADD-03`), the setup checks (`07-SU-SET-01/02`) and the Tech vs Non-Tech parity check (`01-RBAC-VIS-05`) (QA decision).
>
> Clarification needed: Q-HOME-019 — is the tile set user-configurable (Show Dashboard / Show Quick Links on home page)?
>
> Revised 2026-12-10 per review: Q-SU-017 resolved — enabling the sub-retailer from its Master Retailer (Distribu-HQ) is the expected workflow; after it `sub_retailer_1` sees the operational modules. Unblocked. Tile set recorded live 2026-12-10 (`qa/exploration/app-shell.locators.md`).
>
> Revised 2026-12-09 per review: Q-HOME-006 answered — after SETUP-02 the Evolve tile set is re-recorded in Stage 3 (was: Dashboard only, observed before setup).

| Field | Value |
| --- | --- |
| Role | Sub Retailer 1 — Evolve (`sub_retailer_1`, credentials from .env) |
| Environment | `BASE_URL` |
| Precondition | SETUP-02 applied (`07-SU-SET-02`). Signed in and company selected. Read-only. |
| Requirements | REQ-HOME-017 |
| Priority | P2 |
| Tags | @regression @home |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | List the Home quick tiles. | **Dashboard**, **New Order**, **Purchase Orders**, **POS Z Reports** and **User Configuration** are shown. |

### 03-HOME-TIL-07 - Home tiles open their target pages

> Revised 2026-12-10 per review (QA decision): each step applies only when that tile is shown — module-dependent tiles are configured per company by the Super User; the TC checks the tile → route mapping, not which tiles exist.

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` |
| Precondition | Signed in. Read-only. |
| Requirements | REQ-HOME-018 |
| Priority | P1 |
| Tags | @regression @smoke @home |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Click the **Dashboard** tile. | URL is `/Home/Dashboard`. |
| 2 | Return Home and click **Purchase Orders**. | URL is `/Inventory/PurchaseOrders`. |
| 3 | Return Home and click **Product Quick Add**. | URL is `/Inventory/ProductQuickAdd`. |
| 4 | Return Home and click **POS Z Reports**. | URL is `/MyHub/ZReports`. |
| 5 | Return Home and click **User Configuration**. | URL is `/Configuration/Employees`. |

## Group 04 - Module landing pages

Source: `qa/requirements/home-navigation.md`, §4. Group precondition: User is signed in. Read-only. Page contents are verified in the INV, CUS, CFG and RPT test cases.

### 04-HOME-LND-01 - Landing pages open for Tech User

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` |
| Precondition | Signed in. Read-only. |
| Requirements | REQ-HOME-019 |
| Priority | P1 |
| Tags | @regression @smoke @home |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Click **Inventory** in the navbar. | `/Inventory/Index` opens and lists inventory sub-modules as links. |
| 2 | Click **Customers**. | `/Customers/Index` opens with the title **My Customers**. |
| 3 | Click **Configuration**. | `/Configuration/Index` opens with collapsible sections. |
| 4 | Click **Reports**. | `/MyHub/Index` opens and shows report categories. |

### 04-HOME-LND-02 - Landing pages open for Master Retailer

| Field | Value |
| --- | --- |
| Role | Master Retailer — Distribu-HQ (`master_retailer`, credentials from .env) |
| Environment | `BASE_URL` |
| Precondition | Signed in. Read-only. |
| Requirements | REQ-HOME-019 |
| Priority | P2 |
| Tags | @regression @home |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Open **Inventory**, **Customers**, **Configuration** and **Reports** from the navbar. | Each opens at its route (`/Inventory/Index`, `/Customers/Index`, `/Configuration/Index`, `/MyHub/Index`) without an error page. |

### 04-HOME-LND-03 - Sub Retailer direct URL to Inventory

> Revised 2026-12-09 per review: Q-HOME-006 answered — SETUP-02 enables Evolve's operational modules, so each landing page must open (was: undefined; HTTP 500 observed before setup, suspected D1, not drafted as a bug).

| Field | Value |
| --- | --- |
| Role | Sub Retailer 1 — Evolve (`sub_retailer_1`, credentials from .env) |
| Environment | `BASE_URL` + `/Inventory/Index` |
| Precondition | SETUP-02 applied (`07-SU-SET-02`). Signed in and company selected. Read-only. |
| Requirements | REQ-HOME-011, REQ-HOME-019 |
| Priority | P1 |
| Tags | @regression @home |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Open `/Inventory/Index` directly. | The Inventory page renders; no HTTP 500 and no stack trace is shown. |
| 2 | Open **Customers**, **Orders**, **Configuration** and **Reports** from the navbar. | Each opens at its route (`/Customers/Index`, `/Orders/Index`, `/Configuration/Index`, `/MyHub/Index`) without an error page. |

## Group 05 - Virtual Terminal

Source: `qa/requirements/home-navigation.md`, §5. Group precondition: Signed in as the CWC tech user. Never press Process, Swipe, Manual submit or Override Duplicate (real payment gateway).

### 05-HOME-VTM-01 - Virtual Terminal page shows fields and buttons

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/VirtualTerminal/ProcessCCTransaction` |
| Precondition | Signed in. Read-only; no card is processed. |
| Requirements | REQ-HOME-020 |
| Priority | P2 |
| Tags | @regression @smoke @home |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Click **Virtual Terminal** in the navbar. | The page **Pomodo Virtual Credit Card Terminal** opens. |
| 2 | Inspect the form. | The fields **Transaction Type**, **Dollar Amount**, **Rate (%)**, **Gratuity Amount**, **Total Amount**, **Cardholder Name**, **Address** (House Number only) and **Zip Code** are visible; **Transaction Type** and **Dollar Amount** are marked with *. |
| 3 | Inspect the buttons. | The buttons **Manual**, **Swipe**, **Process** and **Override Duplicate** are visible. Do not click them. |

## Group 06 - Session behaviour

Source: `qa/requirements/home-navigation.md`, §6. Group precondition: User is signed in. Waiting for the inactivity timeout is slow and must never affect other tests.

### 06-HOME-SES-01 - Resume on the Inactivity Warning keeps the session

> Revised 2026-12-09 per review: Q-HOME-003 answered by live exploration — the page script shows the warning after 239 idle minutes and logs out at 240 (1-minute countdown). Time is driven with Playwright `page.clock` (installed before navigation), so the TC is automatable ("Manual only" removed). The modal keeps `aria-hidden="true"` and has no dialog role (OBS-007): locate it as `#inactive-warning-modal` and its buttons with `includeHidden`.

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` |
| Precondition | Fresh signed-in page with `page.clock` installed before navigating to `/`. Read-only. |
| Requirements | REQ-HOME-021 |
| Priority | P2 |
| Tags | @regression @home |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Advance the clock by 3 h 59 min (then a few seconds for the fade-in). | The **Inactivity Warning** modal shows "You will be logged out in 1 minute due to inactivity. Any unsaved data will be lost." with the buttons **Resume** and **Log Out**. |
| 2 | Click **Resume**. | The dialog closes, the session continues and the current page is unchanged. |

### 06-HOME-SES-02 - Log Out on the Inactivity Warning signs out

> Revised 2026-12-09 per review: automatable with `page.clock` (warning at 239 idle minutes); after Log Out the signed-out Welcome page `/` is shown.

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` |
| Precondition | Fresh session (not the shared stored session) with `page.clock` installed before navigating to `/`. |
| Requirements | REQ-HOME-021 |
| Priority | P2 |
| Tags | @regression @home |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Advance the clock by 3 h 59 min and click **Log Out** in the **Inactivity Warning** modal. | The user is signed out and the signed-out Welcome page (**Welcome to Your Pomodo Cloud!**) is shown. |

### 06-HOME-SES-03 - Automatic logout after the countdown ends

> Revised 2026-12-09 per review: automatable with `page.clock` — logout happens at 240 idle minutes (POST `/Account/LogOff`, redirect to `/`).

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` |
| Precondition | Fresh session (not the shared stored session) with `page.clock` installed before navigating to `/`. |
| Requirements | REQ-HOME-021 |
| Priority | P3 |
| Tags | @regression @home |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Advance the clock by 4 h (warning at 3 h 59 min, then the 1-minute countdown) without clicking anything. | The user is logged out and the signed-out Welcome page `/` is shown; opening `/Inventory/Index` afterwards redirects to `LOGIN_PATH`. |

### 06-HOME-SES-04 - Concurrent sessions are allowed

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `LOGIN_PATH` |
| Precondition | Two isolated browser contexts, no session. Read-only. |
| Requirements | REQ-HOME-022 |
| Priority | P2 |
| Tags | @regression @home |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | In context A sign in as `tech_user`. | **My Pomodo Dashboard** is shown. |
| 2 | In context B sign in as the same user. | **My Pomodo Dashboard** is shown in context B. |
| 3 | In context A click **Reports** in the navbar. | Context A is still signed in and `/MyHub/Index` opens (the second login did not end the first session). |

### 06-HOME-SES-05 - Slow sign-in shows no duplicate submission

| Field | Value |
| --- | --- |
| Role | Super User (`super_user`, credentials from .env) |
| Environment | `BASE_URL` + `LOGIN_PATH` |
| Precondition | No session. Read-only. |
| Requirements | REQ-HOME-002 |
| Priority | P3 |
| Tags | @regression @home |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Sign in as `super_user` and wait for the redirect (about 6.5 s observed in discovery, under 1 s on 2026-12-09) using an extended navigation timeout. | The sign-in completes on **System Administration**; the UI shows no duplicate submission or error. |

### 06-HOME-SES-06 - Connection Issue overlay offers Wait and keeps the session

> Clarification needed: no requirement covers the Connection Issue overlay yet (proposed new REQ in `home-navigation.analysis.md`); behaviour recorded from the page script on 2026-12-09. The modal markup was read from the DOM but not yet captured in an accessibility snapshot.

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` |
| Precondition | Fresh signed-in page with `page.clock` installed before navigation; `GET /Health/Ping` aborted with `page.route` (client-side only, no server change). Read-only. |
| Requirements | REQ-HOME-021 |
| Priority | P3 |
| Tags | @regression @home |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Keep a long-running request busy (global loader visible) and advance the clock by 2 min 5 s. | The modal `#health-warning-modal` appears with a title such as **Connection Problem** / **Connection Issue** and the buttons **Wait** and **Log Out**. |
| 2 | Click **Wait**. | The modal closes and the user stays signed in on the same page. |

