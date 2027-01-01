# Pomodo Cloud test cases

Source analysis: `qa/analysis/home-navigation.analysis.md` · Last synced with live app: 2026-12-21 · Owner: QA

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
>
> Revised 2026-12-10 per review: while at least one sub-retailer is linked to Distribu-HQ (baseline: Distribu-Houston and Evolve), `master_retailer` first lands on **Select a Company** (`/Account/SelectRetailer`) and reaches the dashboard after **Select** in the Distribu-HQ row (live 2026-12-10). Press Alt+P before **Select** (MiniProfiler, OBS-003).

| Field | Value |
| --- | --- |
| Role | Master Retailer — Distribu-HQ (`master_retailer`, credentials from .env) |
| Environment | `BASE_URL` + `LOGIN_PATH` |
| Precondition | No session. Baseline: Distribu-Houston and Evolve linked to Distribu-HQ. Read-only (**Select** only sets the session company). |
| Requirements | REQ-HOME-002 |
| Priority | P0 |
| Tags | @regression @smoke @home |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Open `LOGIN_PATH`, enter the `master_retailer` credentials and click **Log in**. | `/Account/SelectRetailer` opens with the page title **Select a Company** and a row `dishq` / **Distribu-HQ**. |
| 2 | Click **Select** in the Distribu-HQ row. | The browser lands on `/` with the page title **My Pomodo Dashboard** and the user menu "Tech Support Distribu-HQ". |

### 01-HOME-SIN-05 - Sub Retailer signs in directly to the dashboard

> Revised 2026-12-09 per review: **Select a Company** is the page title of `/Account/SelectRetailer`; the **Select** action of the Evolve row is covered by the QA MiniProfiler panel (OBS-003) — hide it (Alt+P) or block it before clicking.
>
> Revised 2026-12-10 per review: a sub-retailer user no longer goes through company selection — `sub_retailer_1` lands straight on `/` (live 2026-12-10, also seen at the 08:53 and 19:02 checks). Title changed from "Sub Retailer signs in through company selection"; the Select step was removed.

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
| 1 | Open `LOGIN_PATH`, enter the `sub_retailer_1` credentials and click **Log in**. | The browser lands on `/` with the page title **My Pomodo Dashboard**; **Select a Company** is not shown. |
| 2 | Read the user menu toggle in the navbar. | It shows "Tech Support Evolve". |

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

> Revised 2026-12-10 per review: the reset page heading **Forgot your password?** is asserted too (live label). Never click **Email Link** (sends a real e-mail).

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
| 1 | Open `LOGIN_PATH` and click **Forgot password?**. | The browser navigates to `/Account/ForgotPassword` and the heading **Forgot your password?** with the field **Email** and the button **Email Link** is shown. |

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

> Revised 2026-12-10 per review: Q-HOME-004 partly answered by live exploration — with **Keep me logged in** checked the sign-in cookie `.AspNet.ApplicationCookie` is persistent and expires 48 h after sign-in; unchecked it is a session cookie. The TC now reads the cookie expiry with `context.cookies()` (no browser restart), so "Manual only" was removed.

> Revised 2026-12-10 per review (QA decision, Q-HOME-004): assert the observed behaviour — 48 h persistent cookie when checked, session cookie when unchecked.

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `LOGIN_PATH` |
| Precondition | Fresh browser context, no session. Read-only. |
| Requirements | REQ-HOME-008 |
| Priority | P3 |
| Tags | @regression @home |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Sign in as `tech_user` with **Keep me logged in** unchecked; read the cookies of `BASE_URL`. | `.AspNet.ApplicationCookie` is a session cookie (no expiry). |
| 2 | In a new context sign in with **Keep me logged in** checked; read the cookies. | `.AspNet.ApplicationCookie` has an expiry about 48 h after the sign-in time. |

### 01-HOME-SIN-12 - Inactive company user cannot sign in

> Revised 2026-12-10 per review: the baseline is Distribu-Houston **active** (QA decision Q-RTL-015); `sub_retailer_2` signs in to the dashboard today. The inactive path runs only inside `@cascade` (serial-state) with a temporary deactivation and a guaranteed `try/finally` restore. Deselecting Houston in Distribu-HQ's **Sub Retailers** did not block the login (automation run 2026-12-10), so the deactivation uses Distribu-Houston's own Super User **Active** and **Enabled** toggles.

> Revised 2026-12-10 per review (QA decision, Q-RTL-016 resolved): deactivate Distribu-Houston by switching off its own **Active** and **Enabled** toggles on the Super User Details tab and saving; restore both in `try/finally` (switch **Active** on before **Enabled**, which is greyed out while Active is off).

| Field | Value |
| --- | --- |
| Role | Sub Retailer 2 — Distribu-Houston (`sub_retailer_2`, credentials from .env); Super User (`super_user`, credentials from .env) for the Status control |
| Environment | `BASE_URL` + `LOGIN_PATH` |
| Precondition | Distribu-Houston active (baseline). Serial-state only. Restore (always, in `finally`): switch Distribu-Houston's **Active** then **Enabled** back on and **Save**; confirm `sub_retailer_2` can sign in. |
| Requirements | REQ-HOME-003 |
| Priority | P2 |
| Tags | @regression @home @houston-mutation |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | As `super_user`, open Distribu-Houston (`/Admin/Details/<id>`), switch off **Enabled** and **Active** and **Save**. | The company is saved as inactive. |
| 2 | In a fresh context open `LOGIN_PATH`, enter the `sub_retailer_2` credentials and click **Log in**. | The user stays on the login page. |
| 3 | Read the message. | The message begins "Your company's account is inactive" (full text: "Your company's account is inactive. If you feel this is incorrect, please call tech support."). |
| 4 | Restore: switch **Active** then **Enabled** back on, **Save**, sign in as `sub_retailer_2`. | `sub_retailer_2` lands on **My Pomodo Dashboard** ("Tech Support Distribu-Houston"). |

### 01-HOME-SIN-13 - Wrong password does not sign in

> Revised 2026-12-10 per review: Q-HOME-001 answered by live exploration — a wrong password for a real account shows **Invalid login attempt.**, the same text as an unknown e-mail; the e-mail is kept and the password cleared. No "attempts remaining" or lockout text after one attempt (Q-HOME-005 still open for DevOps). Lockout safety (QA decision Q-HOME-005, 2026-12-10): repeated invalid-login checks use an unknown e-mail; this is the only test that types a wrong password for a real account — one attempt per run, `retries: 0`, followed by a successful sign-in of the same account.

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `LOGIN_PATH` |
| Precondition | No session. Read-only. Serial-state project, `retries: 0`; never loop (lockout risk, Q-HOME-005). |
| Requirements | REQ-HOME-004 |
| Priority | P1 |
| Tags | @regression @home @cascade |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Enter the `tech_user` e-mail in **Email Address** and `QA-wrong-Pass-1` in **Password**; click **Log in** once. | The user is not authenticated, stays on the sign-in page and **Invalid login attempt.** is shown; **Email Address** keeps the e-mail and **Password** is empty. |
| 2 | Enter the correct `tech_user` password and click **Log in**. | The user lands on `/` (**My Pomodo Dashboard**) — the account is not locked. |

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

> Revised 2026-12-10 per review: the payload is rejected by client-side validation: **The Email field is not a valid e-mail address.** is shown and the form is not posted (live 2026-12-10).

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
| 1 | Enter `<script>alert(1)</script>` in **Email Address**, `QA-Pass-123` in **Password** and click **Log in**. | Not authenticated; **The Email field is not a valid e-mail address.** is shown; no dialog opens and no `POST /Account/Login` is sent; the payload is not rendered as markup anywhere. |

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

> Revised 2026-12-10 per review: Q-HOME-012 answered by live exploration — the e-mail lookup is case-insensitive (UPPER-CASE e-mail + correct password signs in). Leading/trailing spaces are removed by the browser (`type=email` input) before submit, so server-side trimming cannot be tested through the UI.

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
| 1 | Enter the `tech_user` e-mail converted to upper case with two leading and two trailing spaces, and the correct password; click **Log in**. | The value in **Email Address** has no leading/trailing spaces and the user lands on `/` (**My Pomodo Dashboard**). |

### 01-HOME-SIN-19 - Invalid e-mail format shows a validation message

> Revised 2026-12-10 per review: new test case for behaviour seen in live exploration (Q-HOME-002, format part).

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
| 1 | Enter `qa-not-an-email` in **Email Address** and `QA-Pass-123` in **Password**; click **Log in**. | Not authenticated; stays on `LOGIN_PATH`; **The Email field is not a valid e-mail address.** is shown and **Email Address** is marked invalid; no `POST /Account/Login` is sent. |

### 01-HOME-SIN-20 - External sign-in return address is ignored

> Added 2026-12-21 per exploration (corner case, open-redirect guard): `ReturnUrl=https://…` and `ReturnUrl=//…` on the sign-in page are not followed after sign-in (live 2026-12-21, Distribu-HQ Master Retailer).

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `LOGIN_PATH?ReturnUrl=<external address>` |
| Precondition | No session. Read-only. The external address is never contacted (the test fails if the browser leaves `BASE_URL`). |
| Requirements | REQ-HOME-002 |
| Priority | P1 |
| Tags | @regression @home @security |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Open `LOGIN_PATH?ReturnUrl=https%3A%2F%2Fevil.example%2F`, sign in as `tech_user`. | The browser stays on the application host and lands on a page of the application (**My Pomodo Dashboard**); it is not sent to `evil.example`. |
| 2 | In a fresh signed-out context open `LOGIN_PATH?ReturnUrl=%2F%2Fevil.example%2Fx`, sign in as `tech_user`. | The browser stays on the application host and lands on **My Pomodo Dashboard**. |

## Group 02 - Navbar and user menu

Source: `qa/requirements/home-navigation.md`, §2. Group precondition: User is signed in and on the Home page `/`. Read-only.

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

> Revised 2026-12-10 per review: `master_retailer` first chooses Distribu-HQ on **Select a Company** (sub-retailers are linked); for Distribu-HQ **Orders** is a plain navbar link (no dropdown).

| Field | Value |
| --- | --- |
| Role | Master Retailer — Distribu-HQ (`master_retailer`, credentials from .env) |
| Environment | `BASE_URL` |
| Precondition | Signed in and **Select** clicked in the Distribu-HQ row of **Select a Company**. Read-only. |
| Requirements | REQ-HOME-012 |
| Priority | P1 |
| Tags | @regression @home |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Click **Orders** in the navbar. | URL is `/Orders/Index` and the page title is **Orders**. |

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

> Revised 2026-12-10 per review: the user menu of the HQ tech user also contains **Change Location/Company** (`/Account/SelectRetailer`) while sub-retailers are linked; the Distribu-HQ company is chosen first on **Select a Company**.

| Field | Value |
| --- | --- |
| Role | Master Retailer — Distribu-HQ (`master_retailer`, credentials from .env) |
| Environment | `BASE_URL` |
| Precondition | Signed in and **Select** clicked in the Distribu-HQ row of **Select a Company**. Read-only. |
| Requirements | REQ-HOME-014 |
| Priority | P2 |
| Tags | @regression @home |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Open the user menu. | It shows **Tech Support** with **Distribu-HQ**, the e-mail, **Profile**, **Change Location/Company** and **Sign out**. |

### 02-HOME-NAV-12 - Profile opens My Profile

> Revised 2026-12-10 per review: Q-HOME-009 answered by live exploration — **My Profile** shows the heading **Personal Information**, side links **Personal Information** and **Change Password**, and read-only values **First Name**, **Last Name**, **Phone** and **Email**. Editing is not tested (shared accounts).

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` |
| Precondition | Signed in. Read-only; do not change profile data or the password. |
| Requirements | REQ-HOME-023 |
| Priority | P3 |
| Tags | @regression @home |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Open the user menu and click **Profile**. | URL is `/Manage/Index` and the page title is **My Profile**. |
| 2 | Inspect the page. | The heading **Personal Information**, the links **Personal Information** and **Change Password** (`/Manage/ChangePassword`) and the labels **First Name** (Tech), **Last Name** (Support), **Phone** and **Email** (the signed-in e-mail, any case) are shown. |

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
>
> Revised 2026-12-10 per review: Q-HOME-008 (redirect part) answered by live exploration — Sign out posts `/Account/LogOff` and deletes the sign-in cookie; browser Back re-requests the protected page and redirects to `LOGIN_PATH?ReturnUrl=…`. The server-side invalidation question moved to the new 02-HOME-NAV-21.

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` |
| Precondition | Signed in with a fresh session (not the shared stored session), on `/Inventory/Index`. |
| Requirements | REQ-HOME-015 |
| Priority | P0 |
| Tags | @regression @home |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Click **Sign out**, then press the browser Back button. | `LOGIN_PATH?ReturnUrl=%2FInventory%2FIndex` is shown (heading **Welcome back**); no user menu, no module data. |
| 2 | Open `/` directly. | The signed-out Welcome page (**Welcome to Your Pomodo Cloud!**) is shown, not the dashboard. |
| 3 | Open `/Inventory/Index` directly. | The user is redirected to `LOGIN_PATH` with a `ReturnUrl`. |

### 02-HOME-NAV-15 - Unauthenticated direct URL redirects to sign-in

> Revised 2026-12-10 per review: Q-HOME-010 answered by live exploration — the redirect carries `ReturnUrl=<encoded path>` and after sign-in the user lands on the requested page.

| Field | Value |
| --- | --- |
| Role | Unauthenticated visitor; Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) for step 3 |
| Environment | `BASE_URL` + `/Customers/Index` and `/Configuration/Index` |
| Precondition | No session. Read-only. |
| Requirements | REQ-HOME-012 |
| Priority | P1 |
| Tags | @regression @home |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Open `/Customers/Index` without a session. | The page is not shown; `LOGIN_PATH?ReturnUrl=%2FCustomers%2FIndex` is displayed. |
| 2 | Open `/Configuration/Index` without a session. | The page is not shown; `LOGIN_PATH?ReturnUrl=%2FConfiguration%2FIndex` is displayed. |
| 3 | On that page sign in as `tech_user`. | The browser lands on `/Configuration/Index` (page title **Pomodo Configuration**). |

### 02-HOME-NAV-16 - Unknown route shows a non-working-page response

> Revised 2026-12-10 per review: Q-HOME-011 answered as-is by live exploration — unknown routes return HTTP 404 with the default ASP.NET page "The resource cannot be found." (no stack trace; version info shown, OBS-002). Whether a custom 404 page is wanted stays a PO decision; the TC asserts today's safe minimum.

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
| 1 | Open `/DoesNotExist`. | The response status is 404, the heading **The resource cannot be found.** is shown, no application navbar is rendered and the text "Stack Trace" does not appear. |

### 02-HOME-NAV-17 - Refresh and Back/Forward keep the session

> Revised 2026-12-09 per review: Q-HOME-013 answered visually — the active navbar item is rendered bold/underlined (no aria-current); still not asserted.
>
> Revised 2026-12-10 per review: the active item carries the CSS class `selected-header-menu` (no `aria-current`, OBS-018) — step 2 now asserts it on module pages (Home itself is not marked).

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
| 1 | On Home press F5; then open **Inventory** and the Virtual Terminal (**Orders** dropdown) and press F5 on each. | The same page re-renders and the session stays valid. |
| 2 | Navigate Home → **Inventory** → **Customers**, then use Back and Forward. | Each step shows the expected page (`/Inventory/Index` "Inventory", `/` "My Pomodo Dashboard", `/Customers/Index` "My Customers"); on module pages the matching navbar link has the class `selected-header-menu`. |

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

### 02-HOME-NAV-21 - Sign-in cookie is not accepted after sign out

> Revised 2026-12-10 per review: new test case — live exploration found that a pre-logout `.AspNet.ApplicationCookie` put back into the browser after **Sign out** is still accepted: `/Customers/Index` opens **Select a Company** with "An unexpected error occurred." instead of redirecting to `LOGIN_PATH` (suspected defect, OBS-017).

> Revised 2026-12-10 per review (QA decision, Q-HOME-008): sign-out must invalidate the sign-in cookie on the server. Automated as a security test that is expected to fail until the defect is fixed; a bug draft is logged.

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` |
| Precondition | Fresh isolated context signed in as `tech_user` (not the shared stored session). Read-only. The saved cookie never leaves the test process and is never logged or attached. |
| Requirements | REQ-HOME-015 |
| Priority | P1 |
| Tags | @regression @home |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Save the `.AspNet.ApplicationCookie` from the context, open the user menu and click **Sign out**. | The Welcome page is shown and the cookie is gone from the context. |
| 2 | Add the saved cookie back to the context and open `/Customers/Index`. | The user is redirected to `LOGIN_PATH` with a `ReturnUrl`; no application page (Select a Company, module page) is served. |

### 02-HOME-NAV-22 - Invalid record ID shows a friendly error, not a server exception

> Added 2026-12-21 per exploration (corner case, direct URL / ID access): `/Customers/Edit/abc` returns HTTP 500 with the internal controller and method names and a stack trace (suspected defect, `BUG-DRAFT-023`). Asserts the requirement; fails while the defect exists.

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Customers/Edit/abc` and `/Customers/Edit/99999999999999999999` |
| Precondition | Signed in. Read-only (nothing is saved). |
| Requirements | REQ-HOME-012 |
| Priority | P2 |
| Tags | @regression @home @security |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Open `/Customers/Edit/abc`. | The response status is 400 or 404 (not 500); the page shows no "Stack Trace" text and no internal class or method names (`Pomodo.Controllers`). |
| 2 | Open `/Customers/Edit/99999999999999999999`. | Same as step 1. |

### 02-HOME-NAV-23 - Markup in the page address does not cause a server error

> Added 2026-12-21 per exploration (corner case, query-string tampering): any address with HTML tags in its query text returns HTTP 500 with exception details, signed in and signed out (suspected defect, `BUG-DRAFT-022`). Asserts the requirement; fails while the defect exists.

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`) for step 1; unauthenticated visitor for step 2 |
| Environment | `BASE_URL` + `/Customers/Index?search=<b>x</b>` and `LOGIN_PATH?ReturnUrl=<script>alert(1)</script>` |
| Precondition | Step 1 signed in, step 2 no session. Read-only. |
| Requirements | REQ-HOME-004, REQ-HOME-012 |
| Priority | P3 |
| Tags | @regression @home @security |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Open `/Customers/Index?search=<b>x</b>`. | The response status is not 500; no exception details ("HttpRequestValidationException", "Stack Trace") are shown; no dialog opens. |
| 2 | Signed out, open `LOGIN_PATH?ReturnUrl=<script>alert(1)</script>`. | The response status is not 500 and the sign-in page (**Welcome back**) is shown; no dialog opens. |

### 02-HOME-NAV-24 - A stale tab is sent to sign-in after sign out in another tab

> Added 2026-12-21 per exploration (corner case, cross-tab session): after **Sign out** in tab B, a reload and a background request in tab A redirect to `LOGIN_PATH?ReturnUrl=…` (matches, live 2026-12-21).

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` |
| Precondition | Fresh isolated context signed in as `tech_user` with two tabs on the application. Read-only. |
| Requirements | REQ-HOME-015 |
| Priority | P2 |
| Tags | @regression @home @security |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | In tab A open `/Customers/Index`. In tab B open Home, open the user menu and click **Sign out**. | Tab B shows the Welcome page. |
| 2 | In tab A press F5. | `LOGIN_PATH?ReturnUrl=%2FCustomers%2FIndex` is shown; no application page is served. |

### 02-HOME-NAV-25 - Route case, trailing slash and double slash open the same page

> Added 2026-12-21 per exploration (corner case, URL variants): `/customers/index`, `/Customers/Index/` and `//Customers/Index` all open **My Customers** (live 2026-12-21).

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + the variants below |
| Precondition | Signed in. Read-only. |
| Requirements | REQ-HOME-012 |
| Priority | P3 |
| Tags | @regression @home |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Open `/customers/index`. | The response status is 200 and the page title is **My Customers**. |
| 2 | Open `/Customers/Index/`. | Same as step 1. |
| 3 | Open `//Customers/Index`. | Same as step 1. |

### 02-HOME-NAV-26 - Every link on Home returns a working page

> Added 2026-12-21 per exploration (corner case, broken links): all 13 same-site links on Home (navbar, user menu, tiles) answered 200 (live 2026-12-21, Distribu-HQ). External links are not requested.

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` |
| Precondition | Signed in. Read-only (GET requests only; the **New Order** tile is never requested, it has no link target of its own). |
| Requirements | REQ-HOME-012, REQ-HOME-018, REQ-HOME-019 |
| Priority | P2 |
| Tags | @regression @home |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | On Home collect every same-site link of the navbar, the user menu and the tiles and request each address with the signed-in session. | Each response status is below 400 and no response is an ASP.NET error page. |

### 02-HOME-NAV-27 - Sign-in cookie is HttpOnly and Secure

> Added 2026-12-21 per exploration (corner case, cookie flags): `.AspNet.ApplicationCookie`, `ASP.NET_SessionId` and `__RequestVerificationToken` are HttpOnly and Secure; `document.cookie` lists none of them (live 2026-12-21).

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` |
| Precondition | Fresh isolated context signed in as `tech_user`. Read-only. The cookie value is never read, logged or attached. |
| Requirements | REQ-HOME-002 |
| Priority | P2 |
| Tags | @regression @home @security |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | After sign-in read the flags of `.AspNet.ApplicationCookie`. | `httpOnly` and `secure` are both true. |
| 2 | On Home read `document.cookie`. | It does not contain `.AspNet.ApplicationCookie`. |

## Group 03 - Home page and tiles

Source: `qa/requirements/home-navigation.md`, §3. Group precondition: User is signed in and on Home `/`. Read-only.

### 03-HOME-TIL-01 - Home shows date/time heading and user name

> Revised 2026-12-10 per review: Q-HOME-014 answered by live exploration — the heading shows the **company's** local time (server value `retailerTimeString`, e.g. CWC US Eastern, Evolve US Central; the browser time zone is ignored) in the moment format `dddd, MMMM Do, LTS`. The greeting (h3) first shows only the name; the "Good Morning/Afternoon/Evening/Night" prefix is added a moment later — use auto-retrying assertions.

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
| 1 | Open Home. | A level-4 heading matches the pattern "<Weekday>, <Month> <day><st/nd/rd/th>, <h>:<mm>:<ss> <AM/PM>" (e.g. "Thursday, December 10th, 7:05:14 AM"). Assert the pattern, never an exact string. |
| 2 | Read the level-3 heading. | It reads "Good Morning", "Good Afternoon", "Good Evening" or "Good Night" followed by the signed-in user's name (**Tech Support**). |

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

### 03-HOME-TIL-08 - New Order tile is shown without being clicked

> Revised 2026-12-10 per review: new test case for behaviour seen in the page script (live 2026-12-10): **New Order** (`href="#"`) sends `POST /Orders/CreateOrder` and opens `/Orders/Edit/<id>` — it creates a real order (OBS-019). Not clicked during exploration.

> Revised 2026-12-10 per review (QA decision, Q-HOME-021): automation never clicks **New Order** (no clean-up for the created order); only the tile's presence is asserted. Title changed from "New Order tile creates an order and opens it".

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` |
| Precondition | Signed in; the **New Order** tile is shown for the company. Read-only: never click the tile. |
| Requirements | REQ-HOME-018 |
| Priority | P2 |
| Tags | @regression @home |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Open Home and find the **New Order** tile. | The tile is visible (when shown for the company). Do not click it in read-only runs. |

### 03-HOME-TIL-09 - Dashboard tile opens the widget dashboard

> Revised 2026-12-10 per review: new test case — Q-HOME-019 mostly answered by live exploration: `/Home/Dashboard` shows the widget view (date heading, greeting and widget panels such as **Today's Sales Total**, **Today's Audit Info**, **Register Info**, **Today's Top Sellers**) instead of the Quick Links tiles. The widget set may depend on the user's **Home Widgets** settings, so only "at least one widget" is asserted.

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` |
| Precondition | Signed in. Read-only. |
| Requirements | REQ-HOME-018, REQ-HOME-016 |
| Priority | P3 |
| Tags | @regression @home |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | On Home click the **Dashboard** tile. | URL is `/Home/Dashboard`, the page title is **My Pomodo Dashboard** and the date/time heading is shown. |
| 2 | Wait for the widgets to load. | At least one widget heading (e.g. **Today's Sales Total**) is shown and the Quick Links tiles (**Purchase Orders**, **User Configuration**) are not shown. |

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

> Revised 2026-12-10 per review: `master_retailer` first chooses Distribu-HQ on **Select a Company** (sub-retailers are linked). Titles seen live: Inventory, My Customers, Pomodo Configuration, Pomodo Reports.

| Field | Value |
| --- | --- |
| Role | Master Retailer — Distribu-HQ (`master_retailer`, credentials from .env) |
| Environment | `BASE_URL` |
| Precondition | Signed in and **Select** clicked in the Distribu-HQ row of **Select a Company**. Read-only. |
| Requirements | REQ-HOME-019 |
| Priority | P2 |
| Tags | @regression @home |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Open **Inventory**, **Customers**, **Configuration** and **Reports** from the navbar (each when shown). | Each opens at its route (`/Inventory/Index`, `/Customers/Index`, `/Configuration/Index`, `/MyHub/Index`) without an error page. |

### 04-HOME-LND-03 - Sub Retailer direct URL to Inventory

> Revised 2026-12-09 per review: Q-HOME-006 answered — SETUP-02 enables Evolve's operational modules, so each landing page must open (was: undefined; HTTP 500 observed before setup, suspected D1, not drafted as a bug).
>
> Revised 2026-12-10 per review: `sub_retailer_1` signs in straight to the dashboard — "company selected" was removed from the precondition. Re-verified: no HTTP 500 on any Evolve landing page.

| Field | Value |
| --- | --- |
| Role | Sub Retailer 1 — Evolve (`sub_retailer_1`, credentials from .env) |
| Environment | `BASE_URL` + `/Inventory/Index` |
| Precondition | SETUP-02 applied (`07-SU-SET-02`). Signed in. Read-only. |
| Requirements | REQ-HOME-011, REQ-HOME-019 |
| Priority | P1 |
| Tags | @regression @home |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Open `/Inventory/Index` directly. | The Inventory page renders; no HTTP 500 and no stack trace is shown. |
| 2 | Open **Customers**, **Orders**, **Configuration** and **Reports** from the navbar (each when shown). | Each opens at its route (`/Customers/Index`, `/Orders/Index`, `/Configuration/Index`, `/MyHub/Index`) without an error page. |

## Group 05 - Virtual Terminal

Source: `qa/requirements/home-navigation.md`, §5. Group precondition: Signed in as the CWC tech user. Never press Process, Swipe, Manual submit or Override Duplicate (real payment gateway).

### 05-HOME-VTM-01 - Virtual Terminal page shows fields and buttons

> Deferred 2026-12-10 (QA decision): not automated in Slice 4; the live labels and locators are recorded for a later slice.

> Revised 2026-12-10 per review: the Virtual Terminal is opened from the **Orders** dropdown, and the page now starts on an invoice step: **\* Transaction Type**, **\* Dollar Amount**, **Other Charge Rate (%)** (was "Rate (%)"), **Other Charge** and **Total Amount** (display values), with the buttons **Process** and **Close**. Cardholder Name, Address (House Number only), Zip Code, Gratuity Amount, Manual, Swipe and Override Duplicate are hidden until **Process** opens the card step (not reachable read-only). REQ-HOME-020 needs a PO update.

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/VirtualTerminal/ProcessCCTransaction` |
| Precondition | Signed in. Read-only; no card is processed; never click **Process** or **Close**. |
| Requirements | REQ-HOME-020 |
| Priority | P2 |
| Tags | @regression @smoke @home |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Open the **Orders** dropdown in the navbar and click **Virtual Terminal**. | The page **Pomodo Virtual Credit Card Terminal** opens (level-3 heading and page title). |
| 2 | Inspect the **Transaction Information** group. | The combobox **\* Transaction Type** (option **Sale**), the number fields **\* Dollar Amount** and **Other Charge Rate (%)**, and the values **Other Charge** and **Total Amount** ($0.00) are visible. |
| 3 | Inspect the buttons. | **Process** is visible and disabled, and **Close** is visible. Do not click them. |
| 4 | Select **Sale** in **\* Transaction Type**. | **Process** becomes enabled. Do not click it. |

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

### 06-HOME-SES-06 - Request Taking Too Long overlay offers Wait and keeps the session

> Revised 2026-12-10 per review: Q-HOME-017 answered by live exploration and the page script. **Wait** and **Log Out** appear in the "Request Taking Too Long" state, when `GET /Health/Ping` succeeds but `GET /Account/SessionHealthCheck` fails. Aborting `/Health/Ping` instead shows "Connection Problem" with **Close** only (new 06-HOME-SES-07). The modal was confirmed in an accessibility snapshot. Its title heading has no accessible name (`aria-hidden`), so the TC locates it by text inside `#health-warning-modal`. Title changed from "Connection Issue overlay offers Wait and keeps the session". Requirement REQ-HOME-024 added at sync (QA decision 2026-12-10).

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` |
| Precondition | Fresh signed-in page with `page.clock` installed before navigation; `GET /Account/SessionHealthCheck` aborted with `page.route` (client-side only, no server change). Read-only. |
| Requirements | REQ-HOME-021, REQ-HOME-024 |
| Priority | P3 |
| Tags | @regression @home |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Keep the global loader visible (`ajaxLoaderStart()`) and advance the clock by 2 min 5 s. | `#health-warning-modal` shows **Request Taking Too Long**, "Your request is taking longer than expected." and the buttons **Wait** and **Log Out**. |
| 2 | Click **Wait**. | The modal closes and the user stays signed in on the same page. |

### 06-HOME-SES-07 - Connection Problem overlay explains recovery and closes

> Revised 2026-12-10 per review: new test case for the SERVER_UNREACHABLE state seen in live exploration (Q-HOME-017).

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` |
| Precondition | Fresh signed-in page with `page.clock` installed before navigation; `GET /Health/Ping` aborted with `page.route` (client-side only). Read-only. |
| Requirements | REQ-HOME-021, REQ-HOME-024 |
| Priority | P3 |
| Tags | @regression @home |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Keep the global loader visible and advance the clock by 2 min 5 s. | `#health-warning-modal` shows **Connection Problem**, "PomodoCloud cannot reach the server right now." and "To recover: clear PomodoCloud site cookies and sign in again." with only the button **Close** (no **Log Out**). |
| 2 | Click **Close**. | The modal closes; the page is unchanged. |
