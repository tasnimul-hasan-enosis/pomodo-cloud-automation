# Pomodo Cloud test cases

Source analysis: `qa/analysis/super-user-portal.analysis.md` · Last synced with live app: 2027-01-01 (product catalogue test cases applied after QA approval) · Owner: QA

## Group 01 - Login and portal navigation

Source: `qa/requirements/super-user-portal.md`, §1, §2.1, §2.2, §6. Group precondition: Super User credentials available; the QA environment is reachable.

### 01-SU-NAV-01 - Super User lands on System Administration after login

| Field | Value |
| --- | --- |
| Role | Super User (`super_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Account/Login` |
| Precondition | Not signed in. |
| Requirements | REQ-SU-001 |
| Priority | P0 |
| Tags | @regression @smoke @su |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Open the standard login page and sign in as Super User. | The browser lands on `/Admin/Index` and the page title is **System Administration**. |
| 2 | Check that the retailer dashboard is not shown. | **My Pomodo Dashboard** is not displayed. |

### 01-SU-NAV-02 - Portal navbar links open their pages

| Field | Value |
| --- | --- |
| Role | Super User (`super_user`, credentials from .env) |
| Environment | `BASE_URL` |
| Precondition | Signed in as Super User on `/Admin/Index`. |
| Requirements | REQ-SU-002 |
| Priority | P1 |
| Tags | @regression @smoke @su |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Read the navbar. | **Home**, **Options**, **Global Settings** and a user menu labelled with the signed-in user's name are shown. |
| 2 | Click **Options**. | URL is `/Admin/Options`. |
| 3 | Click **Global Settings**. | URL is `/Admin/GlobalSettings`. |
| 4 | Click **Home**. | URL is `/Admin/Index`. |

### 01-SU-NAV-03 - Inactivity Warning keeps or ends the Super User session

> Revised 2026-12-09 per review: Q-SU-013 answered by live exploration — the page script logs out after 240 idle minutes and shows the warning at minute 239; the test drives time with Playwright `page.clock` (install before navigation) instead of waiting. The warning modal has no dialog role and keeps `aria-hidden="true"` (OBS-007), so its buttons are located inside `#inactive-warning-modal` with `includeHidden`.

| Field | Value |
| --- | --- |
| Role | Super User (`super_user`, credentials from .env) |
| Environment | `BASE_URL` |
| Precondition | Signed in as Super User in a fresh page with `page.clock` installed before navigating to `/Admin/Index`. |
| Requirements | REQ-SU-001 |
| Priority | P3 |
| Tags | @regression @su |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Advance the clock by 3 h 59 min (`runFor('03:59:00')`, then a few seconds for the fade-in). | The **Inactivity Warning** modal shows "You will be logged out in 1 minute due to inactivity. Any unsaved data will be lost." with **Resume** and **Log Out**. |
| 2 | Click **Resume**. | The modal closes and the user stays on `/Admin/Index`. |
| 3 | Advance the clock by 3 h 59 min again and click **Log Out** in the modal. | The session ends and the signed-out **Welcome to Your Pomodo Cloud!** page (`/`) is shown. |

## Group 02 - Company Listing

Source: `qa/requirements/super-user-portal.md`, §3.1-§3.7. Group precondition: Signed in as Super User on `/Admin/Index`; the listing is slow (~6.5 s), so allow extended load time; use the stable companies Distribu-HQ, Evolve and Distribu-Houston (code `dis`).

### 02-SU-LST-01 - Listing shows 10 rows per page and a matching range label

| Field | Value |
| --- | --- |
| Role | Super User (`super_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Admin/Index` |
| Precondition | Default filters (Active? = Active). |
| Requirements | REQ-SU-004 |
| Priority | P1 |
| Tags | @regression @smoke @su |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Open **Home** and read the grid and the "Showing X - Y of N" label. | 10 rows are shown and the label reads "Showing 1 - 10 of N" with N matching the total. |
| 2 | Go to the next page with the paging links. | The label reads "Showing 11 - 20 of N" and the rows differ from page 1. |
| 3 | Go back to page 1. | The first-page rows and label are shown again. |

### 02-SU-LST-02 - Last and first page paging boundaries

| Field | Value |
| --- | --- |
| Role | Super User (`super_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Admin/Index` |
| Precondition | Default filters. |
| Requirements | REQ-SU-004 |
| Priority | P2 |
| Tags | @regression @su |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Go to the last page of the listing. | At most 10 rows are shown, the label reads "Showing X - N of N" and no next page is available. |
| 2 | Go to page 1 and inspect the previous-page control. | The previous control is disabled or absent (record which). |

### 02-SU-LST-03 - Filter area shows all filters and buttons

| Field | Value |
| --- | --- |
| Role | Super User (`super_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Admin/Index` |
| Precondition | Default filters. |
| Requirements | REQ-SU-005 |
| Priority | P1 |
| Tags | @regression @su |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Inspect the filter area. | Filters **Id**, **Name**, **Account Number**, **Company Code**, **Active?** and **Group Names** are present with labels. |
| 2 | Inspect the buttons. | **Search**, **Reset** and **Add** are present. |

### 02-SU-LST-04 - Search by company code with Active? = Both

> Revised 2026-12-09 per review: live order is by Name (Distribu-Houston, Distribu-HQ, Evolve), so the Type column reads Sub, HQ, Sub (was: HQ, Sub, Sub).

| Field | Value |
| --- | --- |
| Role | Super User (`super_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Admin/Index` |
| Precondition | None. |
| Requirements | REQ-SU-006, REQ-SU-011 |
| Priority | P1 |
| Tags | @regression @smoke @su |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Enter `dis` in **Company Code**, set **Active?** to Both and click **Search**. | Exactly three companies are listed: Distribu-HQ (Type HQ, `dishq`), Evolve (Type Sub, `diswh`) and Distribu-Houston (Type Sub, `dismn`); the label reads "Showing 1 - 3 of 3". |
| 2 | Read the **Type** column. | In the default Name order the values are **Sub** (Distribu-Houston), **HQ** (Distribu-HQ), **Sub** (Evolve); every row's type is one of **Single**, **HQ**, **Sub**. |

### 02-SU-LST-05 - Default Active? filter hides the inactive company

> Revised 2026-12-10 per review: Distribu-Houston is Active by QA decision (enabled from Distribu-HQ); the inactive reference company is now read from live data (REQ-SU-007).

| Field | Value |
| --- | --- |
| Role | Super User (`super_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Admin/Index` |
| Precondition | Distribu-HQ, Evolve and Distribu-Houston are Active (QA 2026-12-10). At least one inactive company exists (49 on 2026-12-10). Read-only. |
| Requirements | REQ-SU-007 |
| Priority | P1 |
| Tags | @regression @smoke @su |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Confirm **Active?** is **Active** by default, enter `dis` in **Company Code** and click **Search**. | Distribu-HQ, Evolve and Distribu-Houston are listed. |
| 2 | Click **Reset**, set **Active?** to Inactive, click **Search** and note the Company Code of the first row. | At least one company is listed. |
| 3 | Click **Reset**, keep **Active?** = Active, enter that Company Code and click **Search**. | The inactive company is not listed. |

### 02-SU-LST-06 - Active? = Inactive lists only the inactive company

> Revised 2026-12-10 per review: Distribu-Houston is Active by QA decision (enabled from Distribu-HQ); the inactive reference company is now read from live data (REQ-SU-007).

| Field | Value |
| --- | --- |
| Role | Super User (`super_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Admin/Index` |
| Precondition | As `02-SU-LST-05`. Read-only. |
| Requirements | REQ-SU-007 |
| Priority | P2 |
| Tags | @regression @su |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Enter `dis` in **Company Code**, set **Active?** to Inactive and click **Search**. | No company is listed; the grid shows "There are no retailers matching your search." |
| 2 | Enter the inactive Company Code read in `02-SU-LST-05` step 2, keep **Active?** = Inactive and click **Search**. | That company is listed. |

### 02-SU-LST-07 - Search by Id, Name and Account Number

| Field | Value |
| --- | --- |
| Role | Super User (`super_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Admin/Index` |
| Precondition | Known company Distribu-HQ (Id 282); its Account Number is read from live data. |
| Requirements | REQ-SU-006 |
| Priority | P1 |
| Tags | @regression @su |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Enter `282` in **Id** only and click **Search**. | Distribu-HQ is listed and non-matching companies are absent. |
| 2 | Click **Reset**, enter `Distribu-HQ` in **Name** only and click **Search**. | Distribu-HQ is listed and non-matching companies are absent. |
| 3 | Click **Reset**, enter the Distribu-HQ account number in **Account Number** only and click **Search**. | Distribu-HQ is listed and non-matching companies are absent. |

### 02-SU-LST-08 - Name filter accepts lower-case and partial values

| Field | Value |
| --- | --- |
| Role | Super User (`super_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Admin/Index` |
| Precondition | None. |
| Requirements | REQ-SU-006 |
| Priority | P3 |
| Tags | @regression @su |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Enter `distribu` in **Name** and click **Search**. | Distribu-HQ is listed. |
| 2 | Enter `DISTRIBU` in **Name** and click **Search**. | Distribu-HQ is listed. |
| 3 | Enter `  Distribu-HQ  ` (leading/trailing spaces) in **Name** and click **Search**. | Distribu-HQ is listed (spaces tolerated). |

### 02-SU-LST-09 - Search with no match shows an empty result

> Revised 2026-12-11 per review: REQ-GRID-002 added (empty-grid message). The expected result now asserts the live wording "There are no retailers matching your search.", no data rows and no "Showing X - Y of N" label (GRID-SU-01).

| Field | Value |
| --- | --- |
| Role | Super User (`super_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Admin/Index` |
| Precondition | None. |
| Requirements | REQ-SU-006, REQ-GRID-002 |
| Priority | P2 |
| Tags | @regression @su |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Enter `zzzz-no-such` in **Company Code**, set **Active?** to Both and click **Search**. | No data rows are listed; one message row shows "There are no retailers matching your search."; no "Showing X - Y of N" label is shown; no error is shown. |

### 02-SU-LST-10 - Filter values with special characters are handled safely

| Field | Value |
| --- | --- |
| Role | Super User (`super_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Admin/Index` |
| Precondition | None. |
| Requirements | REQ-SU-006 |
| Priority | P2 |
| Tags | @regression @su |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Enter `<script>alert(1)</script>` in **Name** and click **Search**. | No script executes, the value is rendered as text and no HTTP 500 occurs. |
| 2 | Enter `' OR 1=1 --` in **Name** and click **Search**. | No error occurs and the result is not the full company list. |

### 02-SU-LST-11 - Group Names filter restricts the listing

> Clarification needed: Q-SU-008 — whether multiple selected groups combine with OR or AND.
>
> Revised 2026-12-09 per review: QA approved creating and deleting a `QA-AUTO-` retailer group (QA has no retailer groups; the test creates one and deletes it in teardown).
>
> Revised 2026-12-09 per review: precondition changed — no group exists in QA, so the test must create one and delete it in teardown.

| Field | Value |
| --- | --- |
| Role | Super User (`super_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Admin/Index` |
| Precondition | A retailer group `QA-AUTO-<runId>-GRP` containing Distribu-HQ is created in setup (pending approval). Restore: delete the group. |
| Requirements | REQ-SU-008 |
| Priority | P2 |
| Tags | @regression @su |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Click **Select Group Names** and select one group. | The group is shown as selected. |
| 2 | Click **Search**. | Only companies belonging to that group are listed. |

### 02-SU-LST-12 - Letter bar filters by first character

> Revised 2026-12-09 per review: Q-SU-005 answered by live exploration — the letter bar filters by company **Name** (letter D listed 16 companies such as Damion Campbell, Deli Demo, Demo Company; their codes do not start with D).

| Field | Value |
| --- | --- |
| Role | Super User (`super_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Admin/Index` |
| Precondition | None. |
| Requirements | REQ-SU-009 |
| Priority | P2 |
| Tags | @regression @su |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Click letter **D** on the letter bar. | Only companies whose **Name** starts with D are listed. |
| 2 | Click **All**. | The full listing is shown again. |

### 02-SU-LST-13 - Letter bar 0-9 shows digit-prefixed companies or an empty state

| Field | Value |
| --- | --- |
| Role | Super User (`super_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Admin/Index` |
| Precondition | None. |
| Requirements | REQ-SU-009 |
| Priority | P3 |
| Tags | @regression @su |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Click **0-9** on the letter bar. | Only companies starting with a digit are listed, or an empty state is shown; no error. |

### 02-SU-LST-14 - Combined filters return the intersection

> Revised 2026-12-10 per review: precondition updated; Distribu-Houston is Active by QA decision. Steps and expected result unchanged.
> Revised 2026-12-09 per review: Q-SU-005 answered (letter bar = Name), so the Name variant of the expected result applies.

| Field | Value |
| --- | --- |
| Role | Super User (`super_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Admin/Index` |
| Precondition | Distribu-HQ, Evolve and Distribu-Houston exist (Active? = Both makes their status irrelevant). |
| Requirements | REQ-SU-006, REQ-SU-007, REQ-SU-009 |
| Priority | P2 |
| Tags | @regression @su |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Click letter **D**, enter `dis` in **Company Code**, set **Active?** to Both and click **Search**. | The result is the intersection of all filters: Distribu-HQ and Distribu-Houston are listed and Evolve is not. |

### 02-SU-LST-15 - Grid columns are present

| Field | Value |
| --- | --- |
| Role | Super User (`super_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Admin/Index` |
| Precondition | Default filters. |
| Requirements | REQ-SU-010 |
| Priority | P2 |
| Tags | @regression @su |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Read the grid header. | Columns **Name**, **Account Number**, **Type**, **Company Code**, **Available Registers**, **POS Version(s) Used**, **Last Sync Date**, **POS TriPOS Version(s)**, **POS PIN Pad and Firmware Version(s)**, **POS Standalone PIN Pad**, **# of Users Allotted**, **Purchased Space (GB)** are present. |

### 02-SU-LST-18 - Reset clears the filters

> Revised 2026-12-09 per review: Q-SU-006 answered by live exploration — Reset clears the inputs, restores **Active?** = Active and reloads the full listing.

| Field | Value |
| --- | --- |
| Role | Super User (`super_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Admin/Index` |
| Precondition | None. |
| Requirements | REQ-SU-012 |
| Priority | P2 |
| Tags | @regression @su |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Enter `dis` in **Company Code**, set **Active?** to Both and click **Search**. | The filtered result is shown. |
| 2 | Click **Reset**. | **Company Code** is empty, **Active?** is **Active** and the full listing is shown again ("Showing 1 - 10 of N" with N > 3). |

### 02-SU-LST-19 - Reset Cache completes without error

> Clarification needed: Q-SU-007 — which cache Reset Cache clears and whether it is safe in the shared QA environment; do not run until answered.

| Field | Value |
| --- | --- |
| Role | Super User (`super_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Admin/Index` |
| Precondition | Scope of the cache is unknown. Restore: none known. |
| Requirements | REQ-SU-013 |
| Priority | P3 |
| Tags | @regression @su @cascade |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Click **Reset Cache** on Home. | The action completes without an error message; the listing still loads. |

### 02-SU-LST-20 - Company Listing loads without errors

> Clarification needed: Q-SU-010 — accepted load time for the listing is not defined; no threshold is asserted.

| Field | Value |
| --- | --- |
| Role | Super User (`super_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Admin/Index` |
| Precondition | Default filters. |
| Requirements | REQ-SU-025 |
| Priority | P3 |
| Tags | @regression @su |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Open **Home** and wait for the listing. | The grid renders and no error page or message is shown; the load time is recorded. |

### 02-SU-LST-21 - Company Listing columns sort and toggle

> Revised 2026-12-11 per review: new TC — grid standard REQ-GRID-001 (qa/standards/grid-standards.md), one sort TC per grid. Replaces 02-SU-LST-16 and 02-SU-LST-17 (deleted, setup phase): Q-SU-015 is closed — column types are text, number and date; whether the order persists on the next page is not asserted. Register row GRID-SU-01 (qa/standards/grid-register.md).

| Field | Value |
| --- | --- |
| Role | Super User (`super_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Admin/Index` |
| Precondition | Default filters (Active? = Active). The three POS PIN pad / TriPOS columns hold no values in QA and are not asserted. |
| Requirements | REQ-SU-010, REQ-GRID-001 |
| Priority | P2 |
| Tags | @regression @su |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | For each of **Name** (text), **Account Number** (text), **Type** (text), **Company Code** (text), **Available Registers** (number), **POS Version(s) Used** (text), **Last Sync Date** (date), **# of Users Allotted** (number), **Purchased Space (GB)** (number): read the current order of the column, click its header and wait for the grid to refresh. | The column shows the opposite of its previous order (from an unsorted column either direction is accepted); its sort icon shows that direction; the rows are in that order wherever the visible page holds at least two distinct values; the "Showing X - Y of N" total is unchanged. |
| 2 | Click the same header again. | The column flips to the opposite order again (asc → desc → asc, or desc → asc → desc). |

### 02-SU-LST-22 - Failed listing search shows an error and Search stays usable

> Added 2026-12-30 per review: new TC from Stage 3 exploration.

| Field | Value |
| --- | --- |
| Role | Super User (`super_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Admin/Index` |
| Precondition | Signed in. The search request is made to fail by request interception (no data is changed). |
| Requirements | REQ-SU-006 |
| Priority | P2 |
| Tags | @regression @su |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Type `Evolve` in **Name**, make the search request fail and click **Search**. | A message says that the search failed. |
| 2 | Restore the request and click **Search** again. | **Search** is enabled, **Name** still holds `Evolve` and the grid shows **Evolve**. |

## Group 03 - Company details

Source: `qa/requirements/super-user-portal.md`, §3.8, §4.1-§4.3. Group precondition: Signed in as Super User; read-only checks use Distribu-HQ (Id 282).

### 03-SU-DET-01 - Open a company detail page from the listing

| Field | Value |
| --- | --- |
| Role | Super User (`super_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Admin/Index` |
| Precondition | None. |
| Requirements | REQ-SU-014, REQ-SU-017 |
| Priority | P1 |
| Tags | @regression @smoke @su |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Search `dis` in **Company Code** and click the company name **Distribu-HQ**. | The URL is `/Admin/Details/<id>` and the page heading shows **Distribu-HQ**. |

### 03-SU-DET-02 - Add opens an empty new-company form

| Field | Value |
| --- | --- |
| Role | Super User (`super_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Admin/Index` |
| Precondition | Do not save the form. |
| Requirements | REQ-SU-014 |
| Priority | P1 |
| Tags | @regression @su |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Click **Add**. | The URL is `/Admin/Details/0` and an empty **General Information** form is shown. |

### 03-SU-DET-03 - Detail page shows all 13 tabs

| Field | Value |
| --- | --- |
| Role | Super User (`super_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Admin/Details/282` |
| Precondition | Distribu-HQ. |
| Requirements | REQ-SU-015 |
| Priority | P1 |
| Tags | @regression @smoke @su |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Read the tab list. | Tabs **Details**, **Contact Info**, **Users**, **Modules**, **Currency**, **Accounting**, **Misc Config**, **Sync Account**, **Registers**, **Imports**, **Credit Cards**, **R2R Copy Product**, **Messages** are present in this order. |
| 2 | Click each tab in turn. | Each tab opens its panel without error. |

### 03-SU-DET-04 - Details tab shows General Information fields

> Revised 2026-12-09 per review: live labels — **Retailer Group Names** (was: Group Names), Status group also has **Info**.

| Field | Value |
| --- | --- |
| Role | Super User (`super_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Admin/Details/282` |
| Precondition | Distribu-HQ. |
| Requirements | REQ-SU-016 |
| Priority | P1 |
| Tags | @regression @su |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Open the **Details** tab. | **General Information** shows **Account #**, **Name**, **Company Code**, **Description**, **Company Type** (HQ), **Retailer Group Names** (with **Select Group Names**), **Status** with the **Enabled**, **Active** and **Info** buttons, and **Company Image (Displayed only on receipts)** with **Choose File**. |
| 2 | Check required markers. | **Name**, **Company Code** and **Company Type** are marked with an asterisk. |

### 03-SU-DET-05 - Add form blocks saving with empty required fields

> Revised 2027-01-01 per review: Q-SU-009 — required fields observed; the browser blocks the save, so no company is created.

| Field | Value |
| --- | --- |
| Role | Super User (`super_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Admin/Details/0` |
| Precondition | Add form open and empty. Restore: confirm no company was created (search by the entered values). |
| Requirements | REQ-SU-016 |
| Priority | P2 |
| Tags | @regression @su @cascade |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Leave **Name**, **Company Code** and **Company Type** empty and click **Save**; then fill them one at a time, saving after each of the first two. | Each time a clear message names a missing required field and no company is created. |

### 03-SU-DET-06 - Non-existent company id is handled without a stack trace

> Revised 2027-01-01 per review: Q-SU-012 — a not-found message is now shown.

| Field | Value |
| --- | --- |
| Role | Super User (`super_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Admin/Details/999999999` |
| Precondition | None. |
| Requirements | REQ-SU-014 |
| Priority | P3 |
| Tags | @regression @su |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Open `/Admin/Details/999999999` (do not save). | A clear "company not found" message is shown; no company data, stack trace or server path. |

### 03-SU-DET-07 - Reload of the detail page keeps the same company

| Field | Value |
| --- | --- |
| Role | Super User (`super_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Admin/Details/282` |
| Precondition | Distribu-HQ. |
| Requirements | REQ-SU-014 |
| Priority | P3 |
| Tags | @regression @su |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Reload the page. | The page reloads without error and the heading still shows **Distribu-HQ**. |

### 03-SU-DET-08 - Unsaved edit is not persisted when leaving the page

> Clarification needed: unsaved-change handling (warning or silent discard) is undefined; the observed behaviour is recorded.
>
> Revised 2026-12-09 per review: Q-SU-003 answered — Cake & Wedding Cottage is a QA-safe company.

| Field | Value |
| --- | --- |
| Role | Super User (`super_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Admin/Details/<id>` (Cake & Wedding Cottage; id recorded in Stage 3) |
| Precondition | Cake & Wedding Cottage (QA-safe). Restore: verify the original Name is unchanged. |
| Requirements | REQ-SU-016 |
| Priority | P3 |
| Tags | @regression @su @cascade |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Edit **Name** without saving, then click **Home**. | The warning behaviour is recorded; no data is saved. |
| 2 | Reopen the company. | The original **Name** is shown. |

### 03-SU-DET-09 - Company Users grid columns sort and toggle

> Revised 2026-12-11 per review: new TC — grid standard REQ-GRID-001 (qa/standards/grid-standards.md), one sort TC per grid. Register row GRID-SU-02 (qa/standards/grid-register.md).

| Field | Value |
| --- | --- |
| Role | Super User (`super_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Admin/Details/<id>` (Cake & Wedding Cottage; id recorded in Stage 3), **Users** tab |
| Precondition | Cake & Wedding Cottage has several users (7 on 2026-12-11). Read-only. |
| Requirements | REQ-SU-015, REQ-GRID-001 |
| Priority | P2 |
| Tags | @regression @su |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Open the **Users** tab. For each of **Last Name** (text), **First Name** (text), **User Name** (text), **User Number** (number): read the current order, click the header and wait for the grid to refresh. | The column shows the opposite of its previous order (from an unsorted column either direction is accepted); its sort icon shows that direction; the rows are in that order wherever the visible page holds at least two distinct values; the "Showing X - Y of N" total is unchanged. |
| 2 | Click the same header again for each column. | The column flips to the opposite order again (asc → desc → asc, or desc → asc → desc). |
| 3 | Check the **Roles** header. | It is shown without a sort link and clicking it changes nothing (REQ-GRID-001-e). |

### 03-SU-DET-10 - Company page does not receive user password data

> Added 2026-12-30 per review: new TC from Stage 3 exploration.

| Field | Value |
| --- | --- |
| Role | Super User (`super_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Admin/Index` |
| Precondition | Signed in. Read-only: nothing is saved and no credential value is logged. |
| Requirements | REQ-SU-003 |
| Priority | P0 |
| Tags | @regression @su |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Open **Distribu-HQ** from the listing and inspect the company data received by the page. | No user record holds a password hash, security stamp or point-of-sale password. |

### 03-SU-DET-11 - R2R Copy Product tab offers the retailer controls

| Field | Value |
| --- | --- |
| Role | Super User (`super_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Admin/Details/{CWC id}` |
| Precondition | Signed in. Read-only: do not save. |
| Requirements | REQ-SU-027, REQ-GRID-002 |
| Priority | P2 |
| Tags | @regression @su |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Open the Cake & Wedding Cottage details and the **R2R Copy Product** tab. | The heading **Copy Products Configuration** is shown with **Products Available From**, **Products Available To**, **Retailer Search**, **Select All (Selected: 0)** and **Remove Selected**. |
| 2 | Inspect **Products Available From Retailers**. | Columns **Name**, **Account Number**, **Type**, **Company Code**; with no retailer the text "There are no retailers in the system yet." is shown. |

### 03-SU-DET-12 - Add and remove an R2R source retailer

> Clarification needed: Q-SU-019. Steps use the labels of the brief where they were not seen live.

| Field | Value |
| --- | --- |
| Role | Super User (`super_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Admin/Details/{CWC id}` |
| Precondition | Changes data. CWC only, never Distribu-HQ. Needs approval for each run; ALLOW_HOUSTON_MUTATION does not cover it and no other gate exists yet. Remove the added retailer. Never add or select Distribu-Houston. |
| Requirements | REQ-SU-027 |
| Priority | P1 |
| Tags | @regression @su @cascade |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Click **Retailer Search**, search by ID, **Select** a safe retailer and click **Add selected retailers**. | The retailer is listed under **Products Available From**. |
| 2 | Select it and click **Remove Selected**. | The list is as before. |

## Group 04 - Modules tab

Source: `qa/requirements/super-user-portal.md`, §5.1-§5.5. Group precondition: Signed in as Super User on a company detail page, Modules tab. State-changing TCs use Cake & Wedding Cottage (QA-safe, QA 2026-12-09), run serially in `serial-state`, never remove the SETUP-01 selection (Orders) and restore the original selection.

### 04-SU-MOD-01 - Modules tab lists sections and Save Modules

| Field | Value |
| --- | --- |
| Role | Super User (`super_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Admin/Details/282` |
| Precondition | Distribu-HQ, Modules tab, read only. |
| Requirements | REQ-SU-018, REQ-SU-019 |
| Priority | P1 |
| Tags | @regression @smoke @su |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Open the **Modules** tab. | Sections Reports, Core Modules, Inventory, Products & Inventory, Company Control, User Control, Order/Sales Control, Customer Control, Shipping & Delivery Control, Desktop Pos, Business Monitor, Warehouse, Support, Package Types, Cloud Credit Cards, Age Verification, E-Commerce are listed. |
| 2 | Find items marked `*`. | They are labelled "Module not yet available". |
| 3 | Look for the save button. | **Save Modules** is visible. |

### 04-SU-MOD-02 - QA override banner is shown on the Modules tab

| Field | Value |
| --- | --- |
| Role | Super User (`super_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Admin/Details/282` |
| Precondition | Distribu-HQ, Modules tab, read only. |
| Requirements | REQ-SU-021 |
| Priority | P2 |
| Tags | @regression @su |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Open the **Modules** tab and read the banner. | It reads "For testing purposes, the system is configured to allow access to all modules. You can still save changes here, but no matter what is set, the company can access all modules." |

### 04-SU-MOD-03 - Save Modules persists the selection

> Revised 2026-12-09 per review: Q-SU-003 answered — runs on Cake & Wedding Cottage (QA-safe).
>
> Revised 2026-12-09 per review: Q-SU-004 answered by live exploration — **Save Modules** redirects to the Company Listing (`/Admin/Index`) without a success message; persistence is verified by reopening the company. Module items are toggles inside their section (e.g. **Core Modules → Warehouse**); their state is the `active` class (no checkbox role).

| Field | Value |
| --- | --- |
| Role | Super User (`super_user`, credentials from .env) |
| Environment | `BASE_URL` |
| Precondition | Cake & Wedding Cottage (QA-safe) with its original module selection recorded. Change an item other than **Orders** (SETUP-01). Restore: re-select the original items and click **Save Modules**; verify after reload. |
| Requirements | REQ-SU-020 |
| Priority | P1 |
| Tags | @regression @su @writes-cwc |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Open the Cake & Wedding Cottage **Modules** tab and toggle one module item that is not **Core Modules → Orders** (e.g. **Core Modules → Warehouse**). | The item shows the changed state. |
| 2 | Click **Save Modules**. | The browser returns to the Company Listing (`/Admin/Index`); no error is shown. |
| 3 | Reopen Cake & Wedding Cottage and its **Modules** tab. | The changed selection persists. |
| 4 | Restore the original selection, click **Save Modules**, reopen the **Modules** tab. | The original selection is shown. |

### 04-SU-MOD-04 - Save Modules with all items of one section de-selected

> Clarification needed: Q-SU-004 — whether the app accepts this or shows a rule violation is undefined.
>
> Revised 2026-12-09 per review: Q-SU-003 answered — runs on Cake & Wedding Cottage (QA-safe).

| Field | Value |
| --- | --- |
| Role | Super User (`super_user`, credentials from .env) |
| Environment | `BASE_URL` |
| Precondition | Cake & Wedding Cottage (QA-safe); use a section that does not contain **Orders** (SETUP-01). Restore: re-select all items of the section and save. |
| Requirements | REQ-SU-020 |
| Priority | P2 |
| Tags | @regression @su @cascade |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | De-select every item of one section and click **Save Modules**. | The save succeeds or a clear rule violation message is shown. |
| 2 | Restore the original selection and save. | The original selection is shown after reload. |

### 04-SU-MOD-05 - Double-click on Save Modules saves once

> Revised 2026-12-09 per review: Q-SU-003 answered — runs on Cake & Wedding Cottage (QA-safe).

| Field | Value |
| --- | --- |
| Role | Super User (`super_user`, credentials from .env) |
| Environment | `BASE_URL` |
| Precondition | Cake & Wedding Cottage (QA-safe), Modules tab, selection unchanged. Restore: verify the original selection after the test. |
| Requirements | REQ-SU-020 |
| Priority | P3 |
| Tags | @regression @su @writes-cwc |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Double-click **Save Modules**. | One save occurs; no duplicate or error message. |
| 2 | Reload the **Modules** tab. | The selection is consistent and no error is shown. |

### 04-SU-MOD-06 - Module items are keyboard operable and expose their checked state

| Field | Value |
| --- | --- |
| Role | Super User (`super_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Admin/Details/282` |
| Precondition | Distribu-HQ, Modules tab, no change saved. |
| Requirements | REQ-SU-018 |
| Priority | P3 |
| Tags | @regression @su |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Use only the keyboard (Tab) on the **Modules** tab. | Each module item is focusable and operable with the keyboard. |
| 2 | Inspect an item's accessible role and state. | The item exposes a checkbox-like role and a checked/unchecked state. |

### 04-SU-MOD-07 - Disabling a module removes it from the retailer navbar

> Revised 2026-12-09 per review: live exploration confirmed the effect in the enabling direction (Core Modules → Orders added **Orders** to the CWC navbar after a fresh sign-in).
>
> Revised 2026-12-09 per review: Q-SU-002 answered — Modules tab toggles control visibility; Q-SU-003 answered — Cake & Wedding Cottage is QA-safe. Priority raised P2 → P1.

| Field | Value |
| --- | --- |
| Role | Super User (`super_user`, credentials from .env) then Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` |
| Precondition | Cake & Wedding Cottage (QA-safe); the module under test is visible in the CWC navbar and is not **Orders** (SETUP-01). Restore: re-enable the module, save and verify it is back in the navbar. |
| Requirements | REQ-SU-022 |
| Priority | P1 |
| Tags | @regression @su @writes-cwc |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | As Super User search **Cake & Wedding Cottage**, open the **Modules** tab, de-select one module and click **Save Modules**. | The selection is saved. |
| 2 | As the Tech User of Cake & Wedding Cottage sign in (fresh session) and read the navbar. | The module entry for the disabled module is not shown. |
| 3 | As Super User re-select the module and click **Save Modules**; sign in again as the Tech User. | The module entry is shown again. |

### 04-SU-MOD-08 - Discount modules are listed on the Modules tab

| Field | Value |
| --- | --- |
| Role | Super User (`super_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Admin/Details/{CWC id}` |
| Precondition | Signed in. Read-only: do not save. |
| Requirements | REQ-SU-028 |
| Priority | P2 |
| Tags | @regression @su |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Open the CWC **Modules** tab. | **Discount Pricing** is listed under Products & Inventory and **Volume Discount Pricing** under Reports. Do not save. |

### 04-SU-MOD-09 - Enabling Volume Discount Pricing adds the report

> Clarification needed: Q-SU-018. Steps use the labels of the brief where they were not seen live.

| Field | Value |
| --- | --- |
| Role | Super User (`super_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Admin/Details/{CWC id}` |
| Precondition | Changes data. CWC only, never Distribu-HQ. Needs approval for each run; ALLOW_HOUSTON_MUTATION does not cover it and no other gate exists yet. Record every module state first; Save Modules writes all of them. |
| Requirements | REQ-SU-028, REQ-RPT-020 |
| Priority | P2 |
| Tags | @regression @su @cascade |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Turn on **Volume Discount Pricing** and click **Save Modules & Continue**. | The module stays on. |
| 2 | Sign in as the CWC tech user and open Inventory Reports. | **Volume Discount Pricing** is listed. |
| 3 | Restore the recorded module states. | The report is no longer listed. |

## Group 05 - Options and Global Settings

Source: `qa/requirements/super-user-portal.md`, §6.1, §6.2. Group precondition: Signed in as Super User; view-only checks, no global action is clicked.

### 05-SU-OPT-01 - Retailer Groups tab shows filters and grid

| Field | Value |
| --- | --- |
| Role | Super User (`super_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Admin/Options` |
| Precondition | None. |
| Requirements | REQ-SU-023 |
| Priority | P2 |
| Tags | @regression @smoke @su |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Open **Options**. | Tabs **Retailer Groups** and **Messages** are shown. |
| 2 | Read the **Retailer Groups** tab. | Filters **Group Name** and **Active? Enabled?**, buttons **Search**, **Clear Filter**, **Add**, and a grid with **Group Name**, **Active**, **Retailer Count**, **Edit** are present. |

### 05-SU-OPT-02 - Retailer Groups filter and Clear Filter

> Revised 2026-12-09 per review: QA approved creating and deleting a `QA-AUTO-` retailer group with cleanup.
>
> Revised 2026-12-09 per review: precondition changed — no group exists in QA; the empty grid keeps the text "Click Search to find the matching groups." even after a search (OBS-009).

| Field | Value |
| --- | --- |
| Role | Super User (`super_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Admin/Options` |
| Precondition | QA has no retailer groups (0 for Active and Both on 2026-12-09); a group `QA-AUTO-<runId>-GRP` is created in setup (pending approval). Restore: delete the group. |
| Requirements | REQ-SU-023 |
| Priority | P2 |
| Tags | @regression @su |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Enter a known group name in **Group Name** and click **Search**. | Only matching groups are listed. |
| 2 | Click **Clear Filter**. | The full list is restored. |

### 05-SU-OPT-03 - Options Messages tab opens

> Revised 2027-01-01 per review: Q-SU-011 — the tab shows message filters and a grid; only opening is asserted.

| Field | Value |
| --- | --- |
| Role | Super User (`super_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Admin/Options` |
| Precondition | None. |
| Requirements | REQ-SU-023 |
| Priority | P3 |
| Tags | @regression @su |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Click the **Messages** tab. | The tab opens without error. |

### 05-SU-OPT-04 - Global Settings shows the gift card portal action

> Clarification needed: Q-SU-011 — effect of the action is unknown; view only, the action is never clicked.

| Field | Value |
| --- | --- |
| Role | Super User (`super_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Admin/GlobalSettings` |
| Precondition | Do not click the action. |
| Requirements | REQ-SU-024 |
| Priority | P2 |
| Tags | @regression @su |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Open **Global Settings**. | The page shows the **Enable Gift Card Check Balance Portal** action. |

### 05-SU-OPT-05 - Retailer Groups grid columns sort and toggle

> Revised 2026-12-11 per review: new TC — grid standard REQ-GRID-001 (qa/standards/grid-standards.md), one sort TC per grid. Register row GRID-SU-05 (qa/standards/grid-register.md). Setup approved 2026-12-11: temporary `QA-AUTO-` groups, cleaned up in a `finally` (the UI has no delete, so they are deactivated).

| Field | Value |
| --- | --- |
| Role | Super User (`super_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Admin/Options`, **Retailer Groups** tab |
| Precondition | Setup creates three groups `QA-AUTO-<runId>-GRP-B`, `-A`, `-C` (in that order). Restore: deactivate all three. |
| Requirements | REQ-SU-023, REQ-GRID-001 |
| Priority | P2 |
| Tags | @regression @su |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Click **Search** with **Active? Enabled?** = Active. For each of **Group Name** (text), **Active** (text), **Retailer Count** (number): read the current order, click the header and wait for the grid to refresh. | The column shows the opposite of its previous order (from an unsorted column either direction is accepted); its sort icon shows that direction; the rows are in that order wherever the visible page holds at least two distinct values; the "Showing X - Y of N" total is unchanged. **Active** and **Retailer Count** hold identical values for the new groups, so only their sort icon is asserted. |
| 2 | Click the same header again for each column. | The column flips to the opposite order again (asc → desc → asc, or desc → asc → desc). |
| 3 | Check the **Edit** header. | It is shown without a sort link (REQ-GRID-001-e). |

### 05-SU-OPT-06 - Retailer Groups search with no match shows an informational message

> Revised 2026-12-11 per review: new TC — grid standard REQ-GRID-002 (qa/standards/grid-standards.md), one sort TC per grid. Register row GRID-SU-05 (qa/standards/grid-register.md). Known deviation OBS-009: the live app keeps "Click Search to find the matching groups." after a zero-result search, so this TC fails until the product is fixed (known-defects practice, assertion stays).

| Field | Value |
| --- | --- |
| Role | Super User (`super_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Admin/Options`, **Retailer Groups** tab |
| Precondition | No active group exists (the `QA-AUTO-` groups of other TCs are inactive). |
| Requirements | REQ-SU-023, REQ-GRID-002 |
| Priority | P2 |
| Tags | @regression @su |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Enter `zzzz-no-such` in **Group Name**, keep **Active? Enabled?** = Active and click **Search**. | No data rows are shown; one message row shows "There are no groups matching your search."; no "Showing X - Y of N" label is shown; no error is shown. |

## Group 06 - Portal access control

Source: `qa/requirements/super-user-portal.md`, §2.3, §8.3. Group precondition: Retailer roles signed in on the retailer app; the Super User portal must never render for them.

### 06-SU-ACC-01 - Tech User cannot open the System Administration portal

> Clarification needed: Q-SU-001 — intended outcome (redirect to login vs access denied) is unconfirmed; the portal not being rendered is the asserted rule.

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Admin/Index` |
| Precondition | Signed in as Tech User. |
| Requirements | REQ-SU-003 |
| Priority | P1 |
| Tags | @regression @smoke @su |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Open `/Admin/Index` directly. | The portal content is not shown. Observed: redirect to the login page with `ReturnUrl=%2FAdmin%2FIndex`. |
| 2 | Open `/`. | The retailer session is still valid and **My Pomodo Dashboard** is shown. |

### 06-SU-ACC-02 - Non-Tech User cannot open the System Administration portal

> Clarification needed: Q-SU-001 — intended outcome (redirect vs access denied) is unconfirmed.

| Field | Value |
| --- | --- |
| Role | Non-Tech User — Cake & Wedding Cottage (`non_tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Admin/Index` |
| Precondition | Signed in as Non-Tech User. |
| Requirements | REQ-SU-003 |
| Priority | P1 |
| Tags | @regression @su |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Open `/Admin/Index` directly. | The portal content is not shown. Observed: redirect to the login page with `ReturnUrl=%2FAdmin%2FIndex`. |
| 2 | Open `/`. | The retailer session is still valid and **My Pomodo Dashboard** is shown. |

### 06-SU-ACC-03 - Tech User cannot open other portal routes

> Clarification needed: Q-SU-001 — only `/Admin/Index` was observed; behaviour of the other routes is undefined.

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` |
| Precondition | Signed in as Tech User. |
| Requirements | REQ-SU-003 |
| Priority | P1 |
| Tags | @regression @su |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Open `/Admin/Options`. | No portal content or data is rendered. |
| 2 | Open `/Admin/GlobalSettings`. | No portal content or data is rendered. |
| 3 | Open `/Admin/Details/282`. | No company data is rendered. |

### 06-SU-ACC-04 - Unauthenticated user cannot open the portal

| Field | Value |
| --- | --- |
| Role | Super User (`super_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Admin/Index` |
| Precondition | Not signed in. Sign in and out as Super User to run the Back check. |
| Requirements | REQ-SU-003 |
| Priority | P1 |
| Tags | @regression @su |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Open `/Admin/Index` while not signed in. | The login page is shown; no portal data. |
| 2 | Sign in as Super User, sign out, then press the browser Back button. | Portal data is not shown; the login page is displayed. |

### 06-SU-ACC-07 - Retailer roles cannot read another company's users

> Added 2026-12-30 per review: new TC from Stage 3 exploration.

| Field | Value |
| --- | --- |
| Role | Non-Tech User (`non_tech_user`, credentials from .env); repeat for `tech_user` and `sub_retailer_1` |
| Environment | `BASE_URL` |
| Precondition | Signed in. Read-only. Companies: Cake & Wedding Cottage, Distribu-HQ, Evolve only. |
| Requirements | REQ-SU-003 |
| Priority | P0 |
| Tags | @regression @su |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Repeat the company users request of the own company with another company's id. | The request is refused and no user data is returned. |

### 06-SU-ACC-08 - Retailer roles cannot read another company's registers or accounting settings

> Added 2026-12-30 per review: new TC from Stage 3 exploration.

| Field | Value |
| --- | --- |
| Role | Sub Retailer 1 (`sub_retailer_1`, credentials from .env); repeat for `master_retailer` |
| Environment | `BASE_URL` |
| Precondition | Signed in. Read-only. Target company: Cake & Wedding Cottage. |
| Requirements | REQ-SU-003 |
| Priority | P0 |
| Tags | @regression @su |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Request the register list and the accounting department settings with the other company's id. | Each request is refused; no register, product key or setting is returned. |

### 06-SU-ACC-09 - Portal pages and data requests are refused without Super User rights

> Added 2026-12-30 per review: new TC from Stage 3 exploration.

| Field | Value |
| --- | --- |
| Role | Not signed in, then `tech_user`, `non_tech_user`, `master_retailer`, `sub_retailer_1` (credentials from .env) |
| Environment | `BASE_URL` |
| Precondition | Read-only requests only. |
| Requirements | REQ-SU-003 |
| Priority | P0 |
| Tags | @regression @su |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Without following redirects, request `/Admin/Index`, `/Admin/Details/191`, `/Admin/Details/0`, `/Admin/Options` and `/Admin/GlobalSettings`. | Each answers with a redirect to `/Account/Login` (or 401/403) and no portal data. |
| 2 | Send the portal data requests (listing, company data, module groups, accounting). | Same refusal, with an empty body. |

## Group 07 - QA setup prerequisites

Source: `qa/requirements/super-user-portal.md`, §5.5-§5.7; `qa/automation-plan.md` §2.4. Group precondition: Signed in as Super User. These TCs apply persistent QA configuration (QA decision 2026-12-09) idempotently: they save only when a required module is missing and are **not** restored. They run in the `setup` project before every suite.

### 07-SU-SET-01 - SETUP-01: Orders is enabled for Cake & Wedding Cottage

> Revised 2026-12-09 per review: item label confirmed as **Core Modules → Orders**; Save Modules redirects to `/Admin/Index`. SETUP-01 was applied on 2026-12-09 09:38 UTC and verified (CWC navbar shows the Orders dropdown).

| Field | Value |
| --- | --- |
| Role | Super User (`super_user`, credentials from .env) then Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` |
| Precondition | Cake & Wedding Cottage exists and is active. Restore: none (persistent prerequisite). |
| Requirements | REQ-SU-026, REQ-SU-022 |
| Priority | P0 |
| Tags | @regression @smoke @su @setup |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Search the Company Listing for **Cake & Wedding Cottage** and open it. | The company detail page opens. |
| 2 | Open the **Modules** tab and read the item **Orders** in the **Core Modules** section. | The current state of **Core Modules → Orders** is shown (selected = `active` class / check icon). |
| 3 | If it is not selected, click it and click **Save Modules**; reopen the company's **Modules** tab. | The browser returns to `/Admin/Index` after saving; **Core Modules → Orders** is selected after reopening. If it was already selected, nothing is saved. |
| 4 | Sign in as the Tech User of Cake & Wedding Cottage (fresh session) and read the navbar. | **Orders** is shown in the navbar as a dropdown containing **Orders** (`/Orders/Index`) and **Virtual Terminal**. |

### 07-SU-SET-02 - SETUP-02: Operational modules are enabled for Evolve

> Revised 2026-12-10 per review: Q-SU-017 resolved — expected workflow: the Master Retailer (Distribu-HQ) enables the sub-retailer; after that `sub_retailer_1` sees the operational modules and goes straight to the dashboard (no Select a Company). Required Company Control items listed explicitly.
>
> Revised 2026-12-09 per review: exact Modules-tab items recorded (Core Modules → Customers, Inventory, Orders; Reports section items; Company Control items for Configuration).

| Field | Value |
| --- | --- |
| Role | Super User (`super_user`, credentials from .env) then Sub Retailer 1 — Evolve (`sub_retailer_1`, credentials from .env) |
| Environment | `BASE_URL` |
| Precondition | Evolve (Sub of Distribu-HQ, id 284) exists, is active and is enabled by Distribu-HQ (Master Retailer workflow, QA 2026-12-10). Required items: **Core Modules → Customers**, **Core Modules → Inventory**, **Core Modules → Orders**, at least one **Reports** item, and the **Company Control** items Company Details, Locations, Taxes, Tender Types & Credit Cards, Accounting (Configuration). Restore: none (persistent prerequisite). |
| Requirements | REQ-SU-026, REQ-SU-022 |
| Priority | P0 |
| Tags | @regression @smoke @su @setup |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Search the Company Listing for **Evolve** and open it. | The company detail page opens. |
| 2 | Open the **Modules** tab; select each required module that is not yet selected and click **Save Modules**; reload the tab. | All required modules are selected after reload. Nothing is saved if all were already selected. |
| 3 | Sign in as the Sub Retailer 1 user (select Evolve if **Select a Company** is shown) and read the navbar. | **Inventory**, **Customers**, **Orders**, **Reports** and **Configuration** are shown in addition to Home and Support. |
| 4 | Open **Inventory**. | The Inventory page renders; no server error (HTTP 500) is shown. |

### 07-SU-SET-03 - Setup is idempotent on a second run

| Field | Value |
| --- | --- |
| Role | Super User (`super_user`, credentials from .env) |
| Environment | `BASE_URL` |
| Precondition | 07-SU-SET-01 and 07-SU-SET-02 have run. Restore: none. |
| Requirements | REQ-SU-026 |
| Priority | P2 |
| Tags | @regression @su @setup |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Run the SETUP-01 and SETUP-02 checks again. | All required modules are already selected; **Save Modules** is not clicked and no other module selection changes. |
