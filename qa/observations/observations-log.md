# Observations Log

Non-bug findings from live exploration — UX friction, copy issues, accessibility suggestions,
performance impressions and improvement ideas. Format: `templates/observation.template.md`.
Real defects go through the bug flow (`qa/bugs/`), not here.

| Summary | Count |
|---|---|
| New | 59 |
| Shared with team | 0 |
| Accepted / Rejected | 0 / 0 |

---

<!-- New observations are appended below this line (OBS-001, OBS-002, …) -->

### OBS-001: Show-password button has no accessible name and is skipped by Tab

| Field | Value |
|---|---|
| Date | 2026-12-09 |
| Page / URL | /Account/Login |
| Category | Accessibility |
| Impact | Low |
| Role | unauthenticated |
| Related REQ / TC | REQ-HOME-001 / 01-HOME-SIN-09 |
| Status | New |
| Evidence | `qa/exploration/login.locators.md` |

**What we observed:** The eye icon next to Password (`#togglePassword`) is a button with no aria-label/title and `tabindex=-1`. It toggles the field between password and text correctly.

**Why it matters:** Screen-reader users hear an unlabeled button; keyboard users cannot reveal the password.

**Suggestion:** Add `aria-label="Show password"` with `aria-pressed`, and remove `tabindex=-1`.

---

### OBS-002: Unknown routes show the default ASP.NET error page with version details

| Field | Value |
|---|---|
| Date | 2026-12-09 |
| Page / URL | /<unknown route> |
| Category | Security-hygiene |
| Impact | Medium |
| Role | unauthenticated |
| Related REQ / TC | REQ-HOME (02-HOME-NAV-16, Q-HOME-011) |
| Status | New |
| Evidence | `qa/exploration/screenshots/2026-12-09-unknown-route-404-ysod.png` |

**What we observed:** An unknown URL returns HTTP 404 with the yellow ASP.NET "Server Error in '/' Application" page, including the .NET Framework 4.0.30319 and ASP.NET 4.8.9282.0 version banner.

**Why it matters:** Users get a technical page with no way back into the app; version information helps attackers fingerprint the stack (same family as D2).

**Suggestion:** Configure custom error pages (customErrors / httpErrors) with a branded 404 that links to Home, and suppress version headers.

---

### OBS-003: MiniProfiler debug panel is shown on every page and blocks clicks

| Field | Value |
|---|---|
| Date | 2026-12-09 |
| Page / URL | all pages (QA) |
| Category | Security-hygiene |
| Impact | Medium |
| Role | all roles |
| Related REQ / TC | 03-RTL-SEL-02 (Select a Company) |
| Status | New |
| Evidence | `qa/exploration/screenshots/2026-12-09-select-a-company-miniprofiler.png` |

**What we observed:** A StackExchange MiniProfiler timing list is pinned to the top-left of every page. It grows with each request and covers the **Select** button on Select a Company (clicks are intercepted). Its `/mini-profiler-resources/results` call returns HTTP 500 on some pages. Alt+P hides it until the next navigation.

**Why it matters:** Covers real controls (automation must work around it), leaks route names and timings, and the 500s add console noise.

**Suggestion:** Disable MiniProfiler for non-developer sessions in QA (or restrict it to an authorised header/role), and never enable it in production.

---

### OBS-004: Select on "Select a Company" cannot be reached with the keyboard

| Field | Value |
|---|---|
| Date | 2026-12-09 |
| Page / URL | /Account/SelectRetailer |
| Category | Accessibility |
| Impact | Medium |
| Role | sub_retailer_1 |
| Related REQ / TC | REQ-RTL-006 / 03-RTL-SEL-09 (Q-RTL-011), suspected D5 |
| Status | New |
| Evidence | `qa/exploration/select-a-company.locators.md` |

**What we observed:** The Select action is an `<a class="btn">` without href bound by Knockout; it has no link/button role and is not focusable. Clicking the cell centre does nothing; only the text itself is clickable.

**Why it matters:** Keyboard and screen-reader users cannot choose a company, so they cannot sign in as a sub-retailer.

**Suggestion:** Render Select as a `<button type="button">` (or add href/role/tabindex and Enter/Space handling).

---

### OBS-005: Unnamed links and empty headings in the shell and grids

| Field | Value |
|---|---|
| Date | 2026-12-09 |
| Page / URL | navbar, grid pagers, Super User pages |
| Category | Accessibility |
| Impact | Low |
| Role | all roles |
| Related REQ / TC | REQ-HOME-012, REQ-SU-004 |
| Status | New |
| Evidence | `qa/exploration/app-shell.locators.md`, `qa/exploration/inventory-products.locators.md` |

**What we observed:** The logo link has no accessible name; the pager next/last icon links have no names; every Super User page starts with an empty h2.

**Why it matters:** Screen readers announce "link" / "heading" with no content; navigation by headings is confusing.

**Suggestion:** Add alt text / aria-labels ("Home", "Next page", "Last page") and remove or fill the empty h2.

---

### OBS-006: Bootstrap modals have no accessible name and ignore Escape

| Field | Value |
|---|---|
| Date | 2026-12-09 |
| Page / URL | /Inventory/Products (Select Categories), shared modal pattern |
| Category | Accessibility |
| Impact | Low |
| Role | tech_user |
| Related REQ / TC | REQ-INV-015 |
| Status | New |
| Evidence | `qa/exploration/screenshots/2026-12-09-products-select-categories-dialog.png` |

**What we observed:** The "Select Categories" dialog has role=dialog but no aria-labelledby/aria-modal, its Name filter has no associated label, and Escape does not close it (Close / × do).

**Why it matters:** Assistive tech cannot announce the dialog purpose; keyboard users expect Escape to close a modal.

**Suggestion:** Add `aria-labelledby` to the modal title, `aria-modal="true"`, a `for` on the Name label, and enable keyboard dismissal.

---

### OBS-007: Inactivity Warning is visible but hidden from assistive technology

| Field | Value |
|---|---|
| Date | 2026-12-09 |
| Page / URL | all signed-in pages |
| Category | Accessibility |
| Impact | Medium |
| Role | tech_user |
| Related REQ / TC | REQ-HOME-021 / 06-HOME-SES-01, 01-SU-NAV-03 |
| Status | New |
| Evidence | `qa/exploration/screenshots/2026-12-09-inactivity-warning-clock.png` |

**What we observed:** When the warning appears (after 239 idle minutes; reproduced with a fake clock) the modal keeps `aria-hidden="true"` and has no dialog role. The Connection Issue modal uses the same markup.

**Why it matters:** Screen-reader users are not told they will be logged out and cannot find Resume; it also forces automation to use includeHidden.

**Suggestion:** Use Bootstrap's dialog markup (`role="dialog"`, `aria-modal`) and let the modal toggle aria-hidden on show/hide.

---

### OBS-008: Unknown company id opens an empty company form

| Field | Value |
|---|---|
| Date | 2026-12-09 |
| Page / URL | /Admin/Details/999999999 |
| Category | UX |
| Impact | Low |
| Role | super_user |
| Related REQ / TC | REQ-SU-014 / 03-SU-DET-06 (Q-SU-012) |
| Status | New |
| Evidence | `qa/exploration/super-user-company-detail.locators.md` |

**What we observed:** A non-existent company id renders the full detail page with empty fields and all 13 tabs, like Add, with no "company not found" message.

**Why it matters:** A Super User can mistake it for an existing company or create a new company by saving it.

**Suggestion:** Return a not-found message (or redirect to the listing with a notice) for unknown ids.

---

### OBS-009: Retailer Groups empty-state text does not change after a search

| Field | Value |
|---|---|
| Date | 2026-12-09 |
| Page / URL | /Admin/Options (Retailer Groups) |
| Category | Copy/Content |
| Impact | Low |
| Role | super_user |
| Related REQ / TC | REQ-SU-023 / 05-SU-OPT-02 |
| Status | New |
| Evidence | `qa/exploration/super-user-options-global-settings.locators.md` |

**What we observed:** QA has no retailer groups. After Search (Active and Both) the grid still says "Click Search to find the matching groups."

**Why it matters:** Users cannot tell whether the search ran or found nothing.

**Suggestion:** Show "No groups match your search." after a search with no results.

---

### OBS-010: Enter submits the Inventory filter but not the Super User listing filter

| Field | Value |
|---|---|
| Date | 2026-12-09 |
| Page / URL | /Admin/Index vs /Inventory/Products |
| Category | Consistency |
| Impact | Low |
| Role | super_user, tech_user |
| Related REQ / TC | REQ-SU-006, REQ-INV-009 |
| Status | New |
| Evidence | `qa/exploration/super-user-company-listing.locators.md` |

**What we observed:** Pressing Enter in Item Code on Products runs the search; pressing Enter in Name on the Company Listing does nothing — Search must be clicked.

**Why it matters:** Inconsistent filter behaviour slows Super Users down.

**Suggestion:** Make Enter submit every filter bar (wrap the filters in a form or bind keyup Enter to Search).

**Note 2026-12-30:** did not reproduce. Enter in **Name** on the Company Listing ran the search ("Evolve" showed "Showing 1 - 1 of 1"; "zzzqa" showed "There are no retailers matching your search.").

---

### OBS-011: Toggle buttons do not expose their on/off state

| Field | Value |
|---|---|
| Date | 2026-12-09 |
| Page / URL | /Inventory/Products (Grid Options), /Admin/Details (Modules, Status) |
| Category | Accessibility |
| Impact | Low |
| Role | tech_user, super_user |
| Related REQ / TC | REQ-INV-013, REQ-SU-018 |
| Status | New |
| Evidence | `qa/exploration/inventory-products.locators.md` |

**What we observed:** "Show …" grid-option toggles, module items and Status buttons show their state only through an icon/CSS class; there is no aria-pressed/aria-checked.

**Why it matters:** Screen-reader users cannot tell which columns or modules are on.

**Suggestion:** Add aria-pressed (buttons) or use checkboxes for multi-select options.

---

### OBS-012: Users grid shows an empty state when loading fails

| Field | Value |
|---|---|
| Date | 2026-12-09 |
| Page / URL | /Configuration/Employees (Evolve) |
| Category | UX |
| Impact | Medium |
| Role | sub_retailer_1 |
| Related REQ / TC | REQ-RBAC-012, Q-SU-017 |
| Status | New |
| Evidence | `qa/exploration/screenshots/2026-12-09-q-su-017-evolve-users-unexpected-error.png` |

**What we observed:** When the user list request fails (`GetEmployees` returns `Success:false`), the page shows the toast "An unexpected error occurred." and, under it, the grid text "There are no users for this organization yet." The toast does not say what failed, and the empty-state text is shown anyway.

**Why it matters:** The grid tells the user the company has no users, which is wrong (Evolve has 2). A tech user could press "Add User" and create duplicates. The toast gives no reason and no retry hint.

**Suggestion:** When loading fails, show a load-error state in the grid ("Users could not be loaded — try again / contact support") in place of the empty-state text. Log a correlation id.

---

### OBS-013: Users API response carries PasswordHash and SecurityStamp fields

| Field | Value |
|---|---|
| Date | 2026-12-09 |
| Page / URL | POST /Retailer/GetEmployees/{id} (used by /Configuration/Employees) |
| Category | Security-hygiene |
| Impact | Medium |
| Role | master_retailer |
| Related REQ / TC | REQ-RBAC-012, Q-SU-017 |
| Status | New |
| Evidence | `qa/exploration/q-su-017-sub-retailer-1-permissions.md` (network response, step 4) |

**What we observed:** The JSON items returned to the browser for the Users grid include identity fields such as `PasswordHash` and `SecurityStamp`. In the sample they were empty strings, along with `EmailConfirmed`, `PhoneNumber` and similar fields.

**Why it matters:** The values were blank here. Still, putting identity-store fields in a grid DTO risks leaking credential material if the blanking ever stops. It also sends more data than the grid needs.

**Suggestion:** Return a grid-specific DTO (name, username, number, flags, last activity) with no identity-store fields.

---

### OBS-014: User role toggles cannot be reached with the keyboard

| Field | Value |
|---|---|
| Date | 2026-12-10 |
| Page / URL | /Configuration/Employees → user dialog → Cloud User Roles/Permissions |
| Category | Accessibility |
| Impact | Medium |
| Role | tech_user |
| Related REQ / TC | REQ-RBAC-014, REQ-RBAC-015, REQ-RBAC-016, 04-RBAC-USR-05, 05-RBAC-CAS-02 |
| Status | New |
| Evidence | `qa/exploration/screenshots/2026-12-10-rbac-cwc-user-roles-permissions-tab.png`, `qa/exploration/cwc-users-permissions.locators.md` |

**What we observed:** The User Roles, Menu Roles and Specific Roles items, and the Enable Web Login and Active toggles, are `<a class="btn …">` elements with no href. They have no role, are not focusable (Tab moves from the tab list straight to the Special Permissions buttons), and show their on/off state only through a CSS class (`toggle-active`). The Special Permissions items in the same dialog are real buttons and are focusable.

**Why it matters:** A keyboard or screen-reader user cannot grant or remove roles, and assistive technology cannot read whether a role is on. Automation also has to fall back to CSS plus a class check.

**Suggestion:** Render the toggles as `<button aria-pressed>` (or checkboxes) like the Special Permissions items. This is the same pattern as D9 in the Super User Modules tab and extends OBS-011.

---

### OBS-015: User dialog and two Users filters have no accessible name

| Field | Value |
|---|---|
| Date | 2026-12-10 |
| Page / URL | /Configuration/Employees |
| Category | Accessibility |
| Impact | Low |
| Role | tech_user |
| Related REQ / TC | REQ-RBAC-012, 04-RBAC-USR-01, 04-RBAC-USR-06 |
| Status | New |
| Evidence | `qa/exploration/cwc-users-permissions.locators.md` |

**What we observed:** The user dialog has no aria-label or aria-labelledby (its "User Details: …" heading is not linked to it). On the filter bar, the POS Login Enabled and Active comboboxes have no accessible name, and the Web Login Enabled combobox is named "Web Login Enabled POS Login Enabled Active", because all three labels point to it.

**Why it matters:** Screen readers announce unnamed controls, or the wrong name. Automation must scope through the visible label text, not use `getByLabel`.

**Suggestion:** Give each `<label for>` a unique target id, and add `aria-labelledby` from the modal to its heading. Related: OBS-006 (Bootstrap modals have no accessible name) and OBS-011 (toggle buttons do not expose their state).

---

### OBS-016: Login page shows a "please use Google Chrome" warning in every non-Chrome browser

| Field | Value |
|---|---|
| Date | 2026-12-10 |
| Page / URL | /Account/Login |
| Category | Consistency |
| Impact | Low |
| Role | unauthenticated |
| Related REQ / TC | REQ-HOME-001, 01-HOME-SIN-01 |
| Status | New |
| Evidence | `qa/exploration/login.locators.md` (row "Non-Chrome warning") |

**What we observed:** An inline `window.onload` script shows `#browser-warning` ("Warning – For the best experience while using the Pomodo web application, please use Google Chrome.") when `navigator.userAgentData.brands` has no "Google Chrome" brand. That is true for Edge, Firefox, Safari, and also for Playwright's bundled Chromium, which the `chromium`, `serial-state` and `mobile` projects use (`devices['Desktop Chrome']` / `devices['Pixel 7']` without a `channel`). In Google Chrome the banner stays hidden.

**Why it matters:** Microsoft Edge users (same engine) get a warning they cannot act on. Screenshots and visual checks in automation differ from what Chrome users see, and a strict "no unexpected text" check on the login page would fail.

**Suggestion:** Check the engine rather than the brand (for example accept "Chromium"-based brands), or state the supported browsers in the requirements. Automation: either run with `channel: 'chrome'` or accept the banner on the login page.

---

### OBS-017: The sign-in cookie is still accepted after Sign out

| Field | Value |
|---|---|
| Date | 2026-12-10 |
| Page / URL | /Account/LogOff → /Customers/Index |
| Category | Security-hygiene |
| Impact | Medium |
| Role | tech_user |
| Related REQ / TC | REQ-HOME-015, 02-HOME-NAV-14, proposed 02-HOME-NAV-21 |
| Status | New |
| Evidence | `qa/exploration/screenshots/2026-12-10-home-replayed-cookie-after-signout.png`, `qa/exploration/app-shell.locators.md` ("Sign out") |

**What we observed:** After **Sign out**, the browser deletes `.AspNet.ApplicationCookie`. When the same cookie value is put back into the browser (read-only probe), `/Customers/Index` is not redirected to the login page. It goes to `/Account/SelectRetailer` ("Select a Company") with the shell navbar and the toast "An unexpected error occurred.". Without the cookie the same URL redirects to `LOGIN_PATH?ReturnUrl=…`. Only the server session (company context) is cleared; the sign-in ticket stays valid until it expires (48 h when **Keep me logged in** was checked).

**Why it matters:** A copied or stolen cookie keeps working after the user has signed out. No module data was shown in this probe, but the user is still authenticated on the server side.

**Suggestion:** Invalidate the ticket on sign-out (for example update the user's SecurityStamp and validate it with `SecurityStampValidator`, or keep a server-side session store), and confirm the expected behaviour with the PO (Q-HOME-008). Listed as a suspected defect in `drift-report-2026-12-10.md`.

---

### OBS-018: Active navbar item is shown only through a CSS class

| Field | Value |
|---|---|
| Date | 2026-12-10 |
| Page / URL | every signed-in page (navbar) |
| Category | Accessibility |
| Impact | Low |
| Role | tech_user |
| Related REQ / TC | REQ-HOME-012, 02-HOME-NAV-17 |
| Status | New |
| Evidence | `qa/exploration/app-shell.locators.md` ("Active navbar item") |

**What we observed:** The current module's navbar link gets the class `selected-header-menu`, which makes it bold and underlined. It has no `aria-current="page"`. On Home (`/`) no item is marked at all.

**Why it matters:** Screen-reader users are not told which section they are in. Automation can only check a CSS class.

**Suggestion:** Add `aria-current="page"` to the active link, and mark **Home** on `/`.

---

### OBS-019: One click on the New Order tile creates a real order

| Field | Value |
|---|---|
| Date | 2026-12-10 |
| Page / URL | / (Home tiles) |
| Category | UX |
| Impact | Medium |
| Role | tech_user, non_tech_user, master_retailer, sub_retailer_1, sub_retailer_2 |
| Related REQ / TC | REQ-HOME-018, proposed 03-HOME-TIL-08 |
| Status | New |
| Evidence | `qa/exploration/app-shell.locators.md` ("Home tiles (2026-12-10)") |

**What we observed:** The **New Order** tile is a link with `href="#"`. Its click handler (inline script, "PC-3564") sends `POST /Orders/CreateOrder {type: 1}` at once and opens `/Orders/Edit/<id>`. There is no confirmation, and the order exists even if the user leaves the page straight away. The tile was not clicked during exploration.

**Why it matters:** A stray click or a double-click creates empty orders. A link that changes data also surprises keyboard and assistive-technology users, and makes the tile unsafe for read-only automated checks.

**Suggestion:** Open a "new order" form first and create the record on the first save, or ask for confirmation. Render the tile as a button. For automation, decide whether a test may create (and then remove) an order (Q-HOME-021).

---

### OBS-020: No throttling, CAPTCHA or anti-forgery token on sign-in

| Field | Value |
|---|---|
| Date | 2026-12-10 |
| Page / URL | /Account/Login |
| Category | Security-hygiene |
| Impact | Low |
| Role | unauthenticated, tech_user |
| Related REQ / TC | REQ-HOME-004, 01-HOME-SIN-13, 01-HOME-SIN-14 |
| Status | New |
| Evidence | `qa/exploration/login.locators.md` ("States captured") |

**What we observed:** Five failed sign-ins in a row with an unknown e-mail each took about 150 ms and returned the same "Invalid login attempt.", with no delay, CAPTCHA or lockout text. One wrong password for `tech_user` showed the same message, with no "attempts remaining" text. The next correct sign-in worked. The login form posts only Email, Password and RememberMe; it has no `__RequestVerificationToken`. Whether an account lockout exists on the server could not be seen without risking a shared account.

**Why it matters:** Without rate limiting or lockout, password guessing is cheap. A sign-in form without an anti-forgery token allows login-CSRF. Because the policy is unknown, automation must avoid repeated wrong passwords on shared accounts.

**Suggestion:** DevOps or the developers confirm the lockout policy (ASP.NET Identity `UserLockoutEnabledByDefault`, `MaxFailedAccessAttemptsBeforeLockout`, lockout time) and add IP rate limiting and `[ValidateAntiForgeryToken]` on `POST /Account/Login`.

---

### OBS-021: Dashboard "View Details" and Profile edit icon cannot be used with the keyboard

| Field | Value |
|---|---|
| Date | 2026-12-10 |
| Page / URL | /Home/Dashboard, /Manage/Index |
| Category | Accessibility |
| Impact | Low |
| Role | tech_user |
| Related REQ / TC | REQ-HOME-023, proposed 03-HOME-TIL-09, 02-HOME-NAV-12 |
| Status | New |
| Evidence | `qa/exploration/screenshots/2026-12-10-home-dashboard-widgets.png`, `qa/exploration/app-shell.locators.md` ("Dashboard", "My Profile") |

**What we observed:** On the Dashboard, the "View Details" controls of the Today's Audit Info and Today's Top Sellers widgets are plain elements with a pointer cursor. They have no link or button role. On My Profile, the edit icon next to "Personal Information" is `aria-hidden` and has no name. The same widgets also have two empty level-5 headings each.

**Why it matters:** Keyboard and screen-reader users cannot open the widget details or edit their profile. Automation has to fall back to text or CSS locators.

**Suggestion:** Use `<a href>` or `<button>` with a visible or `aria-label` name, and remove the empty headings. This is the same pattern as OBS-005.

---

### OBS-022: Configuration accordion headers ignore the Space key and all point to the same panel

| Field | Value |
|---|---|
| Date | 2026-12-11 |
| Page / URL | /Configuration/Index (side list on every Configuration page) |
| Category | Accessibility |
| Impact | Low |
| Role | tech_user |
| Related REQ / TC | REQ-CFG-002, Q-CFG-010 / 01-CFG-PAG-08 |
| Status | New |
| Evidence | `qa/exploration/configuration.locators.md` ("Configuration index", "Reusable components seen") |

**What we observed:** The section headers are `<a role="button" data-toggle="collapse">` elements with `aria-expanded`. Enter expands and collapses a section, but Space does nothing. All nine headers have `aria-controls="collapseOne"`, although the panels have the ids `company-control`, `user-control`, … `tech-control`. The current link on a sub-page is not marked with `aria-current`.

**Why it matters:** Keyboard users expect Space to work on anything announced as a button. Screen readers cannot follow `aria-controls` to the right panel, and users cannot tell which page in the list is the current one.

**Suggestion:** Use a real `<button>`, or handle Space on the anchor. Set `aria-controls` to each panel's own id, and add `aria-current="page"` to the active link.

---

### OBS-023: Several Configuration pages have a generic or mismatched page title

| Field | Value |
|---|---|
| Date | 2026-12-11 |
| Page / URL | /Configuration/CustomOrderFields, /Configuration/CustomCustomerFields, /Configuration/CustomProductFields, /Configuration/TechUserOptions, denied pages |
| Category | Consistency |
| Impact | Low |
| Role | tech_user, non_tech_user |
| Related REQ / TC | REQ-CFG-001 / 01-CFG-PAG-10 |
| Status | New |
| Evidence | `qa/exploration/configuration.locators.md` ("Link smoke" title table) |

**What we observed:** Order Custom Data, Customer Custom Data and Products Custom Data all have the browser title "Configuration". Their headings are "Custom Fields for Order/Customer/Product". Tech User Config Options has the title "Tech User Options". Heading levels also vary: most pages use h3, but Bumpbar, Cloud POS, Customer Portal, Recurring Billing, Physical Inventory, Shipping and Custom Data Users use h2. Cloud POS is spelled "Cloud Pos" in its heading.

**Why it matters:** Tabs and history entries cannot be told apart, screen-reader users get an inconsistent heading outline, and tests cannot rely on one title/heading rule.

**Suggestion:** Set each page title to its link name, use one heading level for the page heading, and align the spelling ("Cloud POS").

---

### OBS-024: Rejected Account Details search keeps showing the previous results

| Field | Value |
|---|---|
| Date | 2026-12-11 |
| Page / URL | /Configuration/Locations |
| Category | UX |
| Impact | Low |
| Role | tech_user |
| Related REQ / TC | REQ-CFG-017 / 02-CFG-COM-06 |
| Status | New |
| Evidence | `qa/exploration/screenshots/2026-12-11-cfg-locations-script-filter-toast-stale-grid.png` |

**What we observed:** When Company Name contains `<` / `>` (for example `<script>alert(1)</script>` or `Cake <b>`), `POST /Configuration/LocationsData` answers `Success:false, "Input is not valid"`. A red toast appears, but the grid and the "Showing 1 - 1 of 1" text still show the previous search result. Repeated searches stack several identical toasts. No script runs.

**Why it matters:** After the toast closes, the user sees results that do not match the filter, which looks like a successful search. The message does not say which characters are not allowed.

**Suggestion:** Clear the grid or show the empty state when a search is rejected, and name the rule in the message (for example "Company Name cannot contain < or >"). Reuse one toast instead of stacking them.

---

### OBS-025: Customer Loyalty "Points Earned" inputs and action links have no accessible names or roles

| Field | Value |
|---|---|
| Date | 2026-12-11 |
| Page / URL | /Configuration/CustomerLoyaltyConfiguration, /Configuration/Details, /Configuration/ProductImport, /Configuration/AccountReceivable |
| Category | Accessibility |
| Impact | Low |
| Role | tech_user, master_retailer |
| Related REQ / TC | REQ-CFG-023, REQ-CFG-018 / 06-CFG-CCT-03, 12-CFG-SAV-01 |
| Status | New |
| Evidence | `qa/exploration/configuration.locators.md` ("Customer Loyalty", "master_retailer") |

**What we observed:** The "Points Earned" and "Points Earned (Once per day)" labels are not linked to their spinbuttons, so the inputs have no accessible name. "Add", "Save" and "Cancel" on Customer Loyalty, "Save Company Email", "Save" and "Copy to Shipping" on Company Details, and "Cancel" on Product Import are plain elements with a pointer cursor and no button role. In the Add Payment Terms dialog one spinbutton is named "Days Due After This Date Days Due After Invoice Date" and another has no name. The Update Company dialog has no accessible name.

**Why it matters:** Screen-reader and keyboard users cannot identify or operate these controls. Automation must use text or structural locators instead of `getByLabel` / `getByRole('button')`. This is the same pattern as OBS-005 and OBS-021.

**Suggestion:** Use `<label for>` on the inputs, use `<button>` elements for actions, and add `aria-labelledby` (pointing to the modal title) on the dialogs.

---

### OBS-026: No unsaved-changes warning on Configuration forms

| Field | Value |
|---|---|
| Date | 2026-12-11 |
| Page / URL | /Configuration/TechUserOptions |
| Category | UX |
| Impact | Low |
| Role | tech_user |
| Related REQ / TC | REQ-CFG-027, Q-CFG-007 / 12-CFG-SAV-02, 12-CFG-SAV-06 |
| Status | New |
| Evidence | `qa/exploration/configuration.locators.md` ("States captured") |

**What we observed:** After switching a toggle (Enable Generic Upload), leaving the page through the side list, or clicking **Cancel** (which goes to `/Configuration/Index`), discards the change without a prompt. Nothing was saved (verified after reopening).

**Why it matters:** A tech user who changes several options and then clicks a side link loses the changes without notice.

**Suggestion:** Ask the PO whether a "You have unsaved changes" prompt is wanted (Q-CFG-007). If it is, add a `beforeunload` / side-list guard when the form is dirty.

---

### OBS-027: On a phone the Configuration side list pushes the page content below the fold

| Field | Value |
|---|---|
| Date | 2026-12-11 |
| Page / URL | /Configuration/Locations (all Configuration pages) |
| Category | Visual/Layout |
| Impact | Low |
| Role | tech_user |
| Related REQ / TC | REQ-CFG-003, Q-CFG-011 / SC-CFG-067 |
| Status | New |
| Evidence | `qa/exploration/screenshots/2026-12-11-cfg-locations-375-sidebar-pushes-content.png` |

**What we observed:** At 375×812 the side list (about 600 px, with the current section expanded) stacks above the content, and the page heading starts at about y = 785. The page itself does not scroll horizontally; the grid scrolls inside its container.

**Why it matters:** On a phone the user first sees only the menu and has to scroll to reach the page they opened.

**Suggestion:** If mobile is in scope (Q-CFG-011), collapse the side list into a toggle or dropdown below 768 px.

---

### OBS-028: Barcode / Item Code boxes ignore a pasted or programmatically filled value on Enter

| Field | Value |
|---|---|
| Date | 2026-12-11 |
| Page / URL | /Inventory/ProductQuickAdd, /Inventory/PriceCheck |
| Category | UX |
| Impact | Low |
| Role | tech_user |
| Related REQ / TC | REQ-INV-019, REQ-INV-023 / 03-INV-QAD-02, 03-INV-QAD-10 |
| Status | New |
| Evidence | `qa/exploration/inventory.locators.md` (Product Quick Add, "Behaviour notes") |

**What we observed:** When the **Bar Code / Item Code** box gets its value without key events (paste-like fill, then Enter), the lookup is sent **without** the Item Code and lists every product (4380 at CWC). Typed key by key, the same code is sent with `SearchExactItemCode=true` and returns the right result. Scanners and normal typing are not affected.

**Why it matters:** A user who pastes an item code (or a browser autofill) gets the whole catalogue instead of the product, which looks like a wrong search result.

**Suggestion:** Bind the value on `input`/`change` as well as on key events (Knockout `textInput` instead of `value` with `valueUpdate: 'keyup'`). Automation types the code key by key until then.

---

### OBS-029: Price Check dialog actions and row actions are not exposed as buttons or links

| Field | Value |
|---|---|
| Date | 2026-12-11 |
| Page / URL | /Inventory/PriceCheck |
| Category | Accessibility |
| Impact | Medium |
| Role | tech_user |
| Related REQ / TC | REQ-INV-024 / 04-INV-PRC-03 |
| Status | New |
| Evidence | `qa/exploration/inventory.locators.md` (Price Check/Change: "Row Edit", "Dialog footer") |

**What we observed:** The row actions **Edit** and **Go to Product**, and the dialog actions **Refresh**, **Save & Continue**, **Save** and **Cancel**, are anchors without `href` and have no button or link role. The dialog itself has no accessible name. The same pattern appears for **Add** on Purchase Orders and on the Sub Category tab, and for **Add Category** on Quick Add.

**Why it matters:** Keyboard and screen-reader users cannot reach or identify the main price actions; tests must locate them by text instead of by role.

**Suggestion:** Render these actions as `<button>` (or add `role="button"`, `tabindex="0"` and Enter/Space handling) and name the dialog via `aria-labelledby` on its heading.

---

### OBS-030: Vendors "Account #" filter accepts only digits although account numbers contain letters

| Field | Value |
|---|---|
| Date | 2026-12-11 |
| Page / URL | /Inventory/Vendors |
| Category | UX |
| Impact | Low |
| Role | tech_user |
| Related REQ / TC | REQ-INV-034 / 08-INV-VND-01 |
| Status | New |
| Evidence | `qa/exploration/inventory.locators.md` (Vendors, "Account #") |

**What we observed:** The **Account #** filter is a number input (spinbutton), but the grid shows alphanumeric account numbers such as `CIN0027`, `MD6447` and `MNMC00833`. Letters cannot be typed, so those vendors cannot be found by account number.

**Why it matters:** Users cannot search for most real account numbers with the filter meant for them.

**Suggestion:** Make **Account #** a text input with partial matching, like **Code** and **Name**.

---

### OBS-031: A product Description with a leading blank sorts before all others

| Field | Value |
|---|---|
| Date | 2026-12-11 |
| Page / URL | /Inventory/Products, /Inventory/ProductQuickAdd, /Inventory/PriceCheck |
| Category | Copy/Content |
| Impact | Low |
| Role | tech_user |
| Related REQ / TC | REQ-GRID-001 / 02-INV-PRD-24, 03-INV-QAD-09, 04-INV-PRC-07 |
| Status | New |
| Evidence | `qa/exploration/inventory.locators.md` (GRID-INV-01, GRID-INV-02) |

**What we observed:** Sorting by **Description** ascending puts "Thanksgiving 12ct" before "#0 Monogram": the stored value starts with a blank. The sort itself is correct for the stored data.

**Why it matters:** The product appears out of place in alphabetical lists and in exports; automated row-order checks must trim values before comparing.

**Suggestion:** Trim leading/trailing blanks when products are saved and clean up the existing record(s).

---

### OBS-032: Inventory grids briefly say "There are no … in the system yet." before their rows load

| Field | Value |
|---|---|
| Date | 2026-12-11 |
| Page / URL | /Inventory/PurchaseOrders, /Inventory/Vendors, /Inventory/Departments, /Inventory/InventoryValueBatch |
| Category | UX |
| Impact | Low |
| Role | tech_user |
| Related REQ / TC | REQ-GRID-002 / 05-INV-PO-07, 08-INV-VND-04, 10-INV-DPT-04, 11-INV-SNP-06 |
| Status | New |
| Evidence | `qa/exploration/inventory.locators.md` ("Empty (initial flash)" rows) |

**What we observed:** On page open these grids show "There are no purchase orders in the system yet." (and the matching Vendors, Departments and Inventory Snapshots texts) for about a second until the first response arrives, then fill with hundreds of rows.

**Why it matters:** Users on a slow connection may think their data is gone; automated empty-state checks can pass falsely if they do not wait for the grid request.

**Suggestion:** Show a loading indicator (for example "Loading…") until the first response, and show the empty text only when the response is empty.

---

### OBS-033: Vendors no longer loads its grid when the page opens

| Field | Value |
|---|---|
| Date | 2026-12-11 |
| Page / URL | /Inventory/Vendors |
| Category | Behaviour |
| Impact | Low |
| Role | tech_user |
| Related REQ / TC | REQ-INV-034 / 08-INV-VND-03, 08-INV-VND-04 |
| Status | New |
| Evidence | `qa/bugs/verified/02-INV-PRD-13__BUG-007-inv-empty-search-message/BUG-007.md` (Tracking) |

**What we observed:** During exploration earlier on 2026-12-11 the Vendors grid loaded 143 vendors when the page opened. Later the same day it sends no grid request on open and shows "There are no vendors in the system yet." until **Search** is clicked. Decision 2026-12-11: logged as an observation, not a defect; the wrong "in the system yet" wording is part of BUG-007.

**Why it matters:** Users see an empty list and may think the company has no vendors; automated tests must click **Search** first (08-INV-VND-03 now does).

**Suggestion:** Load the vendor list on open as before, or show the "click search" hint instead of "no vendors in the system yet".


**Re-confirmed 2026-12-15 (triage of RUN-20261215T112625, live Playwright MCP as tech_user, Cake & Wedding Cottage):** on open the grid still sends no `VendorsData` request and keeps "There are no vendors in the system yet." for at least 12 s with no error, although 143 active vendors exist; **Search** with empty filters then returns them (`POST /Inventory/VendorsData` → 200, 143). The filter group says "Enter filter data then click Search", so on-demand loading is treated as intentional requirement drift; the misleading "no vendors in the system yet" text remains a UX issue. 08-INV-VND-04 still waits for the on-open load; proposed update: `qa/test-cases/inventory.test-cases.proposed.md` (pending `/sync-test-cases` approval).
---

### OBS-034: Customer Since filter accepts dates only from the calendar popup

| Field | Value |
|---|---|
| Date | 2026-12-14 |
| Page / URL | /Customers/CustomerList |
| Category | Accessibility |
| Impact | Medium |
| Role | tech_user |
| Related REQ / TC | REQ-CUS-003 / 02-CUS-FLT-14, 02-CUS-FLT-15 |
| Status | New |
| Evidence | `qa/exploration/screenshots/2026-12-14-cus-customer-since-picker.png` |

**What we observed:** A date typed into **Customer Since** is thrown away. After typing `03/08/2025` and pressing Tab the field is empty. Typing key by key while the calendar is open leaves today's date (`12/14/2026`) in the field. Only a click on a day in the calendar popup sets the filter. The filter then means "created on or after" the date.

**Why it matters:** Keyboard-only users and users who know the date cannot enter it. Reaching an old date (2023–2025) takes many « clicks. A wrong date can go unnoticed when today's date replaces the typed one.

**Suggestion:** Parse typed dates in the field's format (MM/DD/YYYY), show a validation hint for invalid input, and label the filter "Customer since (on or after)".

---

### OBS-035: Customer List "Address" filter is a telephone input

| Field | Value |
|---|---|
| Date | 2026-12-14 |
| Page / URL | /Customers/CustomerList |
| Category | UX |
| Impact | Low |
| Role | tech_user |
| Related REQ / TC | REQ-CUS-003 / 02-CUS-FLT-01 |
| Status | New |
| Evidence | `qa/exploration/customers.locators.md` (Customer List table: `#address-filter` has `type=tel`) |

**What we observed:** The **Address** filter is an `<input type="tel">`, just like Phone Number.

**Why it matters:** On phones and tablets the numeric keypad opens, so street names are hard to type. Assistive technology also announces it as a telephone field.

**Suggestion:** Use `type="text"` for Address.

---

### OBS-036: Add/Edit Customer "Save", "Save & Continue" and "Cancel" are not buttons

| Field | Value |
|---|---|
| Date | 2026-12-14 |
| Page / URL | /Customers/Edit/0?customerType=1 |
| Category | Accessibility |
| Impact | Medium |
| Role | tech_user |
| Related REQ / TC | REQ-CUS-010 / 04-CUS-ADD-01 |
| Status | New |
| Evidence | `qa/exploration/customers.locators.md` (Add / Edit Customer: generic "Save & Continue", "Save", "Cancel") |

**What we observed:** The three form actions are clickable text elements with no button role. The Customer Since field (disabled, today's date) has no programmatic label. Billing and Shipping use identical field names (Address Line 1, City, …) that can only be told apart through their group.

**Why it matters:** Screen readers do not announce the actions as buttons, and they may be unreachable with the keyboard. Automation has to use text locators. The same pattern was seen on Configuration (Cancel).

**Suggestion:** Render the actions as `<button>` elements, associate the Customer Since label, and keep the group names (fieldsets) for Billing/Shipping.

---

### OBS-037: Phone Number search does not ignore separators

| Field | Value |
|---|---|
| Date | 2026-12-14 |
| Page / URL | /Customers/CustomerList |
| Category | UX |
| Impact | Medium |
| Role | tech_user |
| Related REQ / TC | REQ-CUS-005 / 02-CUS-FLT-05, 02-CUS-FLT-13 |
| Status | New |
| Evidence | `qa/exploration/customers.locators.md` (Phone Number row) |

**What we observed:** Phone numbers are stored as typed (`410-513-4302`, `4107464479`). The search matches the stored text literally: `410-513-4302` finds the customer, `4105134302` does not. A fragment (`746447`) matches.

**Why it matters:** At the counter, staff type the number the way the customer says it. A customer saved with dashes is "not found" without them, which leads to duplicate customer records.

**Suggestion:** Compare digits only (strip spaces, dashes, brackets, dots) on both sides, or normalise phone numbers when they are saved.

---

### OBS-038: Enter in a Customer List filter does not run the search

| Field | Value |
|---|---|
| Date | 2026-12-14 |
| Page / URL | /Customers/CustomerList |
| Category | Consistency |
| Impact | Low |
| Role | tech_user |
| Related REQ / TC | REQ-CUS-004 / 02-CUS-FLT-16 |
| Status | New |
| Evidence | `qa/exploration/customers.locators.md` (Search row) |

**What we observed:** Pressing Enter in **Company or Last Name** does nothing; only the **Search** button (or a letter) runs the search. On Inventory › Products, Enter in Item Code runs the search.

**Why it matters:** Keyboard users expect Enter to submit a filter form. The behaviour differs between similar list pages.

**Suggestion:** Run the search on Enter in every filter field, as Products does.

**Note 2026-12-30:** did not reproduce. Enter sent the search from the Name, Account #, Phone, Email and Address fields ("cake" showed "Showing 1 - 2 of 2"). A search with no match keeps "Click search or select a letter to find the matching customers." (BUG-010), which can look as if nothing happened.

---

### OBS-039: A name filter of only spaces returns fewer customers than no filter

| Field | Value |
|---|---|
| Date | 2026-12-14 |
| Page / URL | /Customers/CustomerList |
| Category | UX |
| Impact | Low |
| Role | tech_user |
| Related REQ / TC | REQ-CUS-005 / 02-CUS-FLT-12 (Q-CUS-006) |
| Status | New |
| Evidence | `qa/exploration/customers.locators.md`; drift report 2026-12-14 (02-CUS-FLT-12) |

**What we observed:** Three spaces in **Company or Last Name** return "Showing 1 - 10 of 682". An empty filter returns 691. A padded value (`  Noplos  `) is trimmed and still matches.

**Why it matters:** A stray space silently hides customers, and users cannot see why the total differs.

**Suggestion:** Trim the input and treat whitespace-only as "no filter".

---

### OBS-040: Cake & Wedding Cottage module settings changed outside the suite (Virtual Terminal off, Bumpbar on)

| Field | Value |
|---|---|
| Date | 2026-12-14 |
| Page / URL | /Admin/Details/191 (Modules tab); Tech User navbar |
| Category | Environment |
| Impact | Medium |
| Role | super_user, tech_user |
| Related REQ / TC | 07-SU-SET-01 |
| Status | New |
| Evidence | `qa/exploration/screenshots/2026-12-14-cwc-tech-navbar-orders-plain-link.png`; `qa/exploration/screenshots/2026-12-14-cwc-modules-virtual-terminal-reenabled.png` |

**What we observed:** On 2026-12-14 Cloud Credit Cards → Virtual Terminal was off for Cake & Wedding Cottage, so **Orders** in the Tech User navbar was a plain link and 07-SU-SET-01 failed 3/3. Shipping & Delivery Control → **Bumpbar** is on and a top-level **Bumpbar** navbar link has appeared. The Modules tab shows no "changed by / changed on" information. With the user's approval Virtual Terminal was switched back on (07-SU-SET-01 passes 3/3); Bumpbar was left as found.

**Why it matters:** Module settings of the shared QA company can change without notice and break setup-dependent runs; the cause is not traceable from the portal.

**Suggestion:** Show who changed a company's modules and when; agree with the team who may change the CWC module set.

---

### OBS-041: First Name and Last Name carry the required marker, but either a company or one name is enough

| Field | Value |
|---|---|
| Date | 2026-12-14 |
| Page / URL | /Customers/Edit/0?customerType=1 (Add Customer, Details tab, Account Details) |
| Category | UX / copy |
| Impact | Low |
| Role | tech_user |
| Related REQ / TC | REQ-CUS-010, REQ-CUS-015, Q-CUS-024 (accepted default) / 04-CUS-ADD-03, 04-CUS-ADD-08 |
| Status | New |
| Evidence | `qa/exploration/drift-report-2026-12-14.md` (CUS-D5: Account Number + First Name only saved as record 134700, Last Name empty); 04-CUS-ADD-08 asserts the live rule |

**What we observed:** **First Name\*** and **Last Name\*** show the required asterisk, but the server only requires *a company name or a first/last name*. A customer with only Account Number + First Name is saved; with Company, First and Last Name all empty the toast says "You must enter at least company name or customer first/last name.". Recorded as an observation (requirement conflict Q-CUS-024, accepted default = server rule), not as a bug, on the triage caller's instruction (triage RUN-20261214T103401).

**Why it matters:** Users fill in names they do not have, or think a company-only customer cannot be saved.

**Suggestion:** Remove the asterisks from First Name and Last Name and add a hint "Company Name or First/Last Name is required", or ask the PO to confirm that the markers are authoritative (then it becomes a bug).
- 2026-12-21: BUG-DRAFT-018 drafted for 02-INV-PRD-18 (promoted 2026-12-21 → BUG-019) (aborted ProductsData: no toast, Search stays disabled).

### OBS-042: Sign-in page opens for a user who is already signed in

| Field | Value |
|---|---|
| Date | 2026-12-21 |
| Page / URL | /Account/Login (signed in) |
| Category | UX |
| Impact | Low |
| Role | master_retailer (Distribu-HQ) |
| Related REQ / TC | REQ-HOME-002 / 01-HOME-SIN-02 |
| Status | New |
| Evidence | Request check 2026-12-21: `GET /Account/Login` with a valid session returns the sign-in form (HTTP 200), no redirect to Home |

**What we observed:** A signed-in user who opens the sign-in address (for example from a bookmark or the Back button) sees the sign-in form again instead of being sent to My Pomodo Dashboard. Signing in again works.

**Why it matters:** The user is unsure whether the session is still valid; a second sign-in starts another session (concurrent sessions are allowed, REQ-HOME-022).

**Suggestion:** Redirect an authenticated user from the sign-in page to Home, or ask the PO to confirm the current behaviour is intended.

---

### OBS-043: Default ASP.NET error pages show the framework version and the server stack headers

| Field | Value |
|---|---|
| Date | 2026-12-21 |
| Page / URL | /DoesNotExist, /Customers/Edit/abc, every response (headers) |
| Category | Security-hygiene |
| Impact | Low |
| Role | master_retailer, unauthenticated |
| Related REQ / TC | REQ-HOME-012 / 02-HOME-NAV-16, 02-HOME-NAV-22, 02-HOME-NAV-23 |
| Status | New |
| Evidence | Request check 2026-12-21 (see BUG-DRAFT-022, BUG-DRAFT-023); response headers of `/Account/Login` |

**What we observed:** The 404 page prints "Microsoft .NET Framework Version:4.0.30319; ASP.NET Version:4.8.9282.0" (OBS-002). Every response carries `X-AspNet-Version`, `X-Powered-By: ASP.NET` and `Server: Microsoft-IIS/10.0`. No `X-Frame-Options`, `Content-Security-Policy`, `Strict-Transport-Security`, `X-Content-Type-Options` or `Referrer-Policy` header is sent. Static probes (`/web.config`, `/bin/`, `/elmah.axd`, `/trace.axd`) are blocked (404/500 "Trace is not enabled"); a very long path and `%zz` return the plain IIS "Bad Request".

**Why it matters:** Version banners and missing hardening headers make fingerprinting easier and allow the pages to be framed.

**Suggestion:** Remove the version headers, add the standard security headers and a custom error page (`customErrors` on).

---

### OBS-044: Select a Company page shows the full navbar before a company is chosen, and the Select link needs a scripted click

| Field | Value |
|---|---|
| Date | 2026-12-21 |
| Page / URL | /Account/SelectRetailer (master_retailer) |
| Category | UX |
| Impact | Low |
| Role | master_retailer |
| Related REQ / TC | REQ-HOME-002 / 01-HOME-SIN-04 |
| Status | New |
| Evidence | Live 2026-12-21; D5 in qa/automation-plan.md §4.6 |

**What we observed:** After sign-in the Master Retailer lands on "Select a Company" with the navbar entries Home, Reports, Inventory, Orders, Configuration and Support already shown, although no company is selected. The **Select** control is an `<a>` without `href` (D5); clicking its table cell does nothing and the MiniProfiler panel intercepts a real click.

**Why it matters:** Navbar links shown before a company is chosen open pages without a company context (see BUG-002: "An unexpected error occurred."); keyboard users cannot reach **Select**.

**Suggestion:** Hide module links until a company is selected and make **Select** a button or link with an `href`.
- 2026-12-21: BUG-DRAFT-022 (markup in query string → HTTP 500, 02-HOME-NAV-23) and BUG-DRAFT-023 (non-numeric record ID → HTTP 500 with stack trace, 02-HOME-NAV-22) drafted during HOME corner-case exploration.

---

### OBS-045: Empty or invalid input on Configuration detail forms gives no feedback

| Field | Value |
|---|---|
| Date | 2026-12-29 |
| Page / URL | /Configuration/ShippingCarrier/0, TaxGroup/0, PurchaseOrderStage/0, TransferStage/0 |
| Category | UX |
| Impact | Medium |
| Role | tech_user |
| Related REQ / TC | REQ-CFG-027 / 07-CFG-PIC-06, 08-CFG-SDC-05 (proposed) |
| Status | New |
| Evidence | Live requests 2026-12-29 (save requests blocked in the browser; nothing saved) |

**What we observed:** Save with an empty name does nothing and shows no message (Shipping Carrier, Tax Group) or sends the request without a name (Purchase Order Stage, Transfer Reference). Carrier name and custom field name have no length limit in the page.

**Why it matters:** Users cannot tell why nothing happened; nameless records may be possible (server rule unverified).

**Suggestion:** Mark required fields and show a validation message.

---

### OBS-046: Detail addresses with an unknown ID show a blank editable form

| Field | Value |
|---|---|
| Date | 2026-12-29 |
| Page / URL | /Configuration/PackageType/abc, /PurchaseOrderStage/abc, /TransferStage/abc |
| Category | UX |
| Impact | Low |
| Role | tech_user, non_tech_user |
| Related REQ / TC | REQ-CFG-014 |
| Status | New |
| Evidence | Live 2026-12-29 |

**What we observed:** The page opens with status 200 and empty, editable fields and no "not found" message. Shipping Carriers also shows "no shipping carriers in the system yet" after a search.

**Why it matters:** The user may think they are creating or editing a record.

**Suggestion:** Show a not-found message and hide the Save buttons.

- 2026-12-29: BUG-DRAFT-024 (package type of another company, 07-CFG-PIC-05), BUG-DRAFT-025 (markup in list filter, 08-CFG-SDC-04), BUG-DRAFT-026 (settings readable by non-tech, 11-CFG-VIS-09), BUG-DRAFT-027 (Type sort, 02-CFG-COM-10), BUG-DRAFT-028 (Sync Active sort, 09-CFG-POS-02) drafted during CFG exploration.

- 2026-12-29: BUG-DRAFT-029 (decimal order quantity, 01-ORD-ADD-12) and BUG-DRAFT-030 (negative shipping, 01-ORD-ADD-13) drafted during CUS+INV+ORD exploration (REQ-ORD-014). Also: unknown item code in quick add gives no message; Set Customer / Product Search modals say nothing exists "in the system yet" before a search; unknown customer/order IDs show a blank form with a generic "error occurred" text.
- 2026-12-29: BUG-DRAFT-031 (Products '<' search, 02-INV-PRD-25, REQ-INV-009) and BUG-DRAFT-032 (Orders '<' search, 02-ORD-FLT-18, REQ-ORD-005) drafted.
- 2026-12-29: BUG-DRAFT-033 (order line Qty Available ignores On Hand, 01-ORD-ADD-19, REQ-ORD-014) drafted.
- 2026-12-29: BUG-DRAFT-034 (typed report date ignored without Apply, proposed 03-RPT-EXE-16, REQ-RPT-015) drafted during Reports exploration.
- 2026-12-29: BUG-DRAFT-035 (report document readable without a session, proposed 03-RPT-EXE-17, REQ-RPT-016/018) drafted.

---

### OBS-047: Customer List report showed an error once, then did not finish

| Field | Value |
|---|---|
| Date | 2026-12-29 |
| Page / URL | Reports → Customer Reports → Customer List |
| Category | Reliability |
| Impact | Medium |
| Role | sub_retailer_1 (Evolve) |
| Related REQ / TC | REQ-RPT-015 (found while verifying BUG-033) |
| Status | New |
| Evidence | Live 2026-12-29, one session; no screenshot |

**What we observed:** Show Report with default filters gave "Unexpected error occurred while generating customer list report." On a later try the request was still pending after more than a minute, and some other pages in the same session timed out. The same report had worked earlier that day. Cause unknown; it may be environment slowness.

**Why it matters:** A user could be unable to get the customer list, with only a generic message.

**Suggestion:** Retry by hand; if it repeats, check the server log and draft a bug.

### OBS-048: Rejected listing search keeps the old results

| Field | Value |
|---|---|
| Date | 2026-12-30 |
| Page / URL | /Admin/Index |
| Category | UX |
| Impact | Low |
| Role | super_user |
| Related REQ / TC | 02-SU-LST-10 |
| Status | New |
| Evidence | live 2026-12-30 |

**What we observed:** A filter with markup shows "Input is not valid" but the previous list stays in the grid.

**Why it matters:** The old list can be read as the result.

**Suggestion:** Clear the grid or say that the search did not run.

### OBS-049: Id filter ignores a negative number

| Field | Value |
|---|---|
| Date | 2026-12-30 |
| Page / URL | /Admin/Index |
| Category | UX |
| Impact | Low |
| Role | super_user |
| Related REQ / TC | 02-SU-LST-07 |
| Status | New |
| Evidence | live 2026-12-30 |

**What we observed:** Id -1 returns the full list with no message.

**Why it matters:** The filter looks applied but is not.

**Suggestion:** Reject or treat as no match.

### OBS-050: Listing filters are lost on reload

| Field | Value |
|---|---|
| Date | 2026-12-30 |
| Page / URL | /Admin/Index |
| Category | UX |
| Impact | Low |
| Role | super_user |
| Related REQ / TC | 02-SU-LST-18 |
| Status | New |
| Evidence | live 2026-12-30 |

**What we observed:** Reloading the page clears the filters.

**Why it matters:** The user has to type them again.

**Suggestion:** Keep filters in the address or session.

### OBS-051: Unknown company ids open an empty form

| Field | Value |
|---|---|
| Date | 2026-12-30 |
| Page / URL | /Admin/Details/[id] |
| Category | UX |
| Impact | Medium |
| Role | super_user |
| Related REQ / TC | 03-SU-DET-06 |
| Status | New |
| Evidence | live 2026-12-30 |

**What we observed:** A non-existent, text or negative id shows an empty company form with Save, with no not-found message.

**Why it matters:** A mistyped link looks like a new company.

**Suggestion:** Show a not-found page.

### OBS-052: Tech Support login is hidden from the company Users tab

| Field | Value |
|---|---|
| Date | 2026-12-30 |
| Page / URL | /Admin/Details/191 (Users) |
| Category | Security-hygiene |
| Impact | Low |
| Role | super_user |
| Related REQ / TC | 03-SU-DET-03 |
| Status | New |
| Evidence | live 2026-12-30, read-only |

**What we observed:** The Cake & Wedding Cottage Users tab lists 7 users; the tech_user login is not among them (flagged as a hidden tech login, no roles). The same company detail data still includes its record (see BUG-DRAFT-038).

**Why it matters:** Administrators cannot see or audit this account in the UI.

**Suggestion:** Confirm with the PO that hiding is intended.

Drafts from 2026-12-30 Super User exploration: BUG-035, was draft 036 (06-SU-ACC-07), BUG-036, was draft 037 (06-SU-ACC-08), BUG-037, was draft 038 (03-SU-DET-10), BUG-041, was draft 039 (02-SU-LST-22).

### OBS-053: A failed company list leaves every role on a dead-end Select a Company page

| Field | Value |
|---|---|
| Date | 2026-12-30 |
| Page / URL | /Account/SelectRetailer |
| Category | Error-handling |
| Impact | Medium |
| Role | super_user, tech_user, master_retailer, sub_retailer_1, sub_retailer_2 |
| Related REQ / TC | REQ-RTL-005, REQ-RTL-008 |
| Status | New |
| Evidence | exploration/screenshots/2026-12-30-rtl-su-login-selectretailer-error-menu.png; drift-report-2026-12-30-rtl.md |

**What we observed:** While `Account/GetAvailableRetailers` returned `Success:false`, every tried role (also Super User and Tech User) was sent to Select a Company with an empty grid and "An unexpected error occurred.". There is no retry or explanation; the user menu toggle has no text (Profile and Sign out are still offered).

**Why it matters:** An outage looks like an account that has no companies, and users who never pick a company see a page that is not meant for them.

**Suggestion:** Show a clear "service unavailable, try again" message and do not route single-company users to Select a Company.

### OBS-054: A first search with no result keeps the "Click search" message on Location Quantities

| Field | Value |
|---|---|
| Date | 2026-12-30 |
| Page / URL | /Inventory/LocationQuantities |
| Category | Usability |
| Impact | Low |
| Role | master_retailer |
| Related REQ / TC | REQ-GRID-002, 04-RTL-MST-09 |
| Status | New |
| Evidence | drift-report-2026-12-30-rtl.md |

**What we observed:** When the first search after opening the page finds nothing (after about 20 s), the grid still says "Click search to find the matching products.". After a search with results, the same no-match search says "There are no products matching your search.".

**Why it matters:** The user cannot tell that the search ran.

**Suggestion:** Show the no-match message on the first empty search too.

### OBS-055: The company list request returns full company records, including empty credential fields

| Field | Value |
|---|---|
| Date | 2026-12-30 |
| Page / URL | POST /Account/GetAvailableRetailers |
| Category | Security hardening |
| Impact | Medium |
| Role | master_retailer, sub_retailer_1, sub_retailer_2 |
| Related REQ / TC | REQ-RTL-016, 03-RTL-SEL-13 (BUG-001) |
| Status | New |
| Evidence | drift-report-2026-12-30-rtl.md |

**What we observed:** The list shows only Code and Name, but each record has 250 fields, including payment and integration password, token and key fields. All credential fields were empty for the QA companies. Sub-retailers receive these records for other companies too (BUG-001).

**Why it matters:** If the fields are filled elsewhere, they would be sent to the browser (compare BUG-009, BUG-026, BUG-037). Unverified.

**Suggestion:** Return only the fields the page needs.

- BUG-DRAFT-040 (2026-12-30): Location Quantities search containing "<" fails; proposed 04-RTL-MST-10.

### OBS-056: Bumpbar queue screen is live but has no written requirement, no station selector and no auto-refresh (2026-12-30)
**What we observed:** /Bumpbar/ShippingBumpBar works for CWC with four queues. No data request repeated in 75 s. BUG-DRAFT-041 (04-BMP-SCR-05): markup in Customer Name search returns "Unexpected error while getting shipments".

### OBS-057: Bumpbar data requests answer for a company whose Bumpbar module is off (2026-12-30)
**What we observed:** sub_retailer_1 sees "This module is not activated" on the screen, but the queue data, count, column configuration and tender requests return 200. No foreign data was shown (REQ-BMP-004, REQ-BMP-007).

### OBS-058: Pressing Enter in a filter sends the search request twice (2026-12-30)
**What we observed:** On Users and on Products (Item Code), one press of Enter sends two identical search requests (CWC, tech_user). No wrong result was seen. Related: BUG-018 (repeated requests).

### OBS-059: The Super User Modules banner says every company can access all modules, but module-off companies are blocked (2027-01-01)

| Field | Value |
|---|---|
| Date | 2027-01-01 |
| Page / URL | /Admin/Details/<id> (Modules tab); /Bumpbar/ShippingBumpBar; /Customers/PendingInvoices; /Orders/Index |
| Category | Misleading text |
| Impact | Medium |
| Role | super_user, master_retailer, sub_retailer_1 |
| Related REQ / TC | REQ-ORD-019, 05-ORD-SHP-02, Q-ORD-019 |
| Status | New |
| Evidence | live read-only check 2027-01-01 |

**What we observed:** The banner reads "For testing purposes, the system is configured to allow access to all modules… no matter what is set, the company can access all modules." Yet Distribu-HQ (Shipping and Bumpbar off) and Evolve (Bumpbar off) get "This module is not activated" on Bumpbar and Pending Shipment Invoices, and Orders has no Add Shipment or In Bump Bar.

**Why it matters:** Testers and support cannot trust the banner when choosing a test company.

**Suggestion:** Correct or remove the banner, or make it true.

### OBS-060: Opening the product Pricing tab sends a save request (2027-01-01)

| Field | Value |
|---|---|
| Date | 2027-01-01 |
| Page / URL | /Inventory/Product/<id> (Pricing tab) |
| Category | Performance / data integrity |
| Impact | Medium |
| Role | tech_user |
| Related REQ / TC | REQ-INV-049, 16-INV-PPR-01, Q-INV-034, CD-19 |
| Status | New |
| Evidence | live read-only check 2027-01-01 |

**What we observed:** The first click on **Pricing** sends `POST /Inventory/ApplyVolumeDiscountToPriceLevel` with the value just loaded (`applyVolumeDiscountToPriceLevels=false`). The request was blocked or stubbed every time.

**Why it matters:** Viewing a page should not write data; a change made by another user in between could be overwritten.

**Suggestion:** Send the request only when the user changes the setting.

### OBS-061: The volume discount grid says "There are no price levels For this Product" (2027-01-01)

| Field | Value |
|---|---|
| Date | 2027-01-01 |
| Page / URL | /Inventory/Product/<id> (Pricing tab) |
| Category | Copy issue |
| Impact | Low |
| Role | tech_user |
| Related REQ / TC | REQ-INV-048, GRID-INV-13; see also BUG-047 |
| Status | New |
| Evidence | live read-only check 2027-01-01 |

**What we observed:** The grid with columns Active, Qty Needed for Discount, Discount and Base Price shows "There are no price levels For this Product" when empty.

**Why it matters:** The grid lists volume discounts, and "For" is capitalised mid-sentence. Same family as the wording errors in BUG-047.

**Suggestion:** For example "There are no volume discounts for this product."

### OBS-062: Convert to Order acts on a quote without asking (2027-01-01)

| Field | Value |
|---|---|
| Date | 2027-01-01 |
| Page / URL | /Orders/Edit/<id> (quote) |
| Category | UX friction |
| Impact | Medium |
| Role | sub_retailer_1 |
| Related REQ / TC | REQ-ORD-027, Q-ORD-027, 06-ORD-QTE-11 (proposed) |
| Status | New |
| Evidence | page code read on 2027-01-01; the button was not clicked |

**What we observed:** Convert to Order sends the conversion at once, while Delete beside it asks for confirmation first.

**Why it matters:** One misclick turns an offer into a live order, and no reverse action was found.

**Suggestion:** Ask for confirmation before converting.
