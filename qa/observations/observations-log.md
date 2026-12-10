# Observations Log

Non-bug findings from live exploration — UX friction, copy issues, accessibility suggestions,
performance impressions and improvement ideas. Format: `templates/observation.template.md`.
Real defects go through the bug flow (`qa/bugs/`), not here.

| Summary | Count |
|---|---|
| New | 13 |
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
