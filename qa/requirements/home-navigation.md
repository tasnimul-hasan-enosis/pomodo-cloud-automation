# Pomodo Cloud — Sign-in, Home and Navigation

> **Derived baseline.** Existing application, no external requirement document. Behaviour observed in QA (`BASE_URL`)
> on 2026-12-09 (read-only) plus QA review notes. Source: `qa/automation-plan.md` §4.3, §4.5, §4.8.

## 1. Sign-in page (`LOGIN_PATH`)

1. Headings **Welcome back** and "Log in to your Pomodo Cloud account".
2. Fields **Email Address** and **Password** (with a show-password icon button), checkbox **Keep me logged in**,
   button **Log in**, link **Forgot password?** (`/Account/ForgotPassword`), link **Contact support** (external site).
3. Valid credentials open the role's landing page (retailer users: **My Pomodo Dashboard** at `/`; Super User:
   System Administration).
4. A user of an inactive company stays on the login page with "Your company's account is inactive…" (see
   multi-retailer brief).
5. Error behaviour for wrong credentials was not observed (open question).

## 2. Top navbar (dynamic per company and user)

1. The navbar shows only the modules available to the signed-in user's company and permissions. **QA decision
   2026-12-10:** Top-level retailer modules (navbar entries such as Orders, Virtual Terminal, Inventory, Customers, Reports, Configuration) and the module-dependent Home tiles are configured **per company by the Super User** (Super User → company → **Modules** tab) and can change at any time; they are not fixed per role. No fixed per-company or per-role list is specified. (For reference only: on 2026-12-09/10 CWC
   and Distribu-HQ showed Home, Reports, Customers, Inventory, Orders, Configuration, Support; Virtual Terminal sits in
   the CWC **Orders** dropdown; Evolve shows its SETUP-02 modules.)
2. Navbar links (when the entry is shown): Home → `/`, Reports → `/MyHub/Index`, Customers → `/Customers/Index`, Inventory → `/Inventory/Index`,
   Orders → `/Orders/Index`, Virtual Terminal → `/VirtualTerminal/ProcessCCTransaction`, Configuration →
   `/Configuration/Index`.
3. **Support** opens the external Pomodo resources site (Google Sites), outside the application. **QA decision
   2026-12-10:** not automated (external site; the Support module is out of scope).
4. The user menu shows "<user name> <company name>", the user's e-mail, **Profile** (`/Manage/Index`, page "My
   Profile") and **Sign out**. Sign out ends the session.

## 3. Home (My Pomodo Dashboard)

1. Shows the current date and time as a heading (e.g. "Wednesday, December 9th, 2:08:57 AM") and the user's name.
2. Quick tiles depend on the company's enabled modules (e.g. **New Order** needs Orders) and are configured per
   company by the Super User (QA decision 2026-12-10); no fixed tile set is specified.
3. Tile targets (when the tile is shown): Dashboard → `/Home/Dashboard`, Purchase Orders → `/Inventory/PurchaseOrders`, Product Quick Add →
   `/Inventory/ProductQuickAdd`, POS Z Reports → `/MyHub/ZReports`, User Configuration → `/Configuration/Employees`.

## 4. Module landing pages

1. **Inventory** (`/Inventory/Index`) lists the inventory sub-modules available to the user as links (per company;
   see inventory brief).
2. **Customers** (`/Customers/Index`, page "My Customers") lists **Customer List** for CWC and Distribu-HQ.
3. **Configuration** (`/Configuration/Index`) shows collapsible sections (see configuration brief).
4. **Reports** (`/MyHub/Index`) shows report categories (see reports brief).

## 5. Virtual Terminal (CWC only)

1. Page **Pomodo Virtual Credit Card Terminal** (opened from the **Orders** dropdown; updated from the live app
   2026-12-10) with fields * Transaction Type, * Dollar Amount, Other Charge Rate (%), and the values Other Charge and
   Total Amount; buttons **Process** (disabled until a type is chosen) and **Close**. Cardholder Name, Address (House
   Number only), Zip Code, Gratuity Amount, **Manual**, **Swipe** and **Override Duplicate** appear only after
   **Process**. Automation of this page is deferred (QA decision 2026-12-10).
2. Processing a card is out of scope for automation (real payment gateway).

## 6. Session behaviour

1. The **Inactivity Warning** dialog appears before automatic logout ("You will be logged out in 1 minute due to
   inactivity. Any unsaved data will be lost.") with **Resume** and **Log Out**.
2. Concurrent sessions for the same user are allowed.
3. A session-health overlay (observed live, added 2026-12-10): **Request Taking Too Long** ("Your request is taking
   longer than expected.") with **Wait** and **Log Out** when the session check fails while a request is pending;
   **Connection Problem** ("PomodoCloud cannot reach the server right now.") with **Close** only when the server
   cannot be reached.
4. Sign out must end the session on the server: the previous sign-in cookie must no longer be accepted (QA decision
   2026-12-10).

## 7. Open questions

1. Error message for invalid credentials and for an empty form.
2. Inactivity timeout length.
3. Does "Keep me logged in" extend the session beyond the inactivity timeout?

> Updated 2026-12-10: the open questions are answered or decided in the Ambiguities table
> (Q-HOME-001..021) of `qa/analysis/home-navigation.analysis.md`; only Q-HOME-020 stays open.
