# Drift report — 2026-12-30 (RTL, multi-retailer)

Stage 3, focus `multi-retailer`, read-only (no record or setting was changed). Playwright MCP, isolated browser contexts,
about 19:52–20:10 UTC on 2026-12-29 (2026-12-30 local).

**Exploration is blocked.** Every role tried (`super_user`, `tech_user`, `master_retailer`, `sub_retailer_1`,
`sub_retailer_2`; `non_tech_user` not tried) signs in and lands on `/Account/SelectRetailer` with an empty grid and the alert
"An unexpected error occurred.". `POST /Account/Login` returns 302; `POST /Account/GetAvailableRetailers` returns HTTP 200
with `"Success":false`. One retry about 10 minutes later (20:06 UTC, `master_retailer`) gave the same result. The last
local evidence of a working app is `RUN-20261229T190900` (30 passed, 6 failed, 19:09–19:13 UTC).

| TC/REQ | Expected (doc) | Actual (live) | Classification | Evidence | Proposed action |
|---|---|---|---|---|---|
| 03-RTL-SEL-05 / REQ-RTL-005 | Not signed in, `/Account/SelectRetailer` shows the login page and no company list | Redirected to `/Account/Login?ReturnUrl=%2FAccount%2FSelectRetailer`; no list | Match | live 20:00 UTC, anonymous context | none |
| 01-RTL-ENA-04 step 2 (signed-out part only) | `/` shows the signed-out Welcome page with a Login link | "Welcome to Your Pomodo Cloud!" with one **Login** link | Match | live, anonymous context (no refused inactive login preceded it) | none |
| 03-RTL-SEL-01, -02, -07, -08, -10 / REQ-RTL-005, -006 | Sub-retailer goes straight to My Pomodo Dashboard | `sub_retailer_1` and `sub_retailer_2` land on Select a Company with the error; `/`, `/Inventory/Index`, `/Configuration/Locations` redirect back to it | ENVIRONMENT | `screenshots/2026-12-30-rtl-sub1-login-selectretailer-error.png`, `screenshots/2026-12-30-rtl-sub1-fresh-context-selectretailer-error.png` | Restore QA, then re-explore |
| 03-RTL-SEL-04, -09, -11, -12 / REQ-RTL-008, -011 | Master Retailer sees rows `dishq`, `dismn`, `diswh`, each with Select | Headers **Code**, **Name** only, no rows, error alert | ENVIRONMENT | `screenshots/2026-12-30-rtl-hq-login-selectretailer-error.png` | Re-explore |
| 03-RTL-SEL-13 / REQ-RTL-016 (BUG-001) | No other company is offered to a sub-retailer | No row at all because the list request fails; this does **not** show that BUG-001 is fixed | ENVIRONMENT | as above | Keep BUG-001 open; re-verify |
| 01-RTL-ENA-12, 02-RTL-HIE-01..03 / REQ-RTL-003, -004, -015 | Super User reads toggles, listing filters, types and codes | `super_user` lands on Select a Company; `/Admin/Index` and `/Admin/Details/283` redirect there | ENVIRONMENT | `screenshots/2026-12-30-rtl-su-login-selectretailer-error-menu.png` | Re-explore |
| 04-RTL-MST-01..09 / REQ-RTL-009, -010, -013, REQ-GRID-001/002 | Account Details, Location Quantities, R2R Copy Products | Not reachable | ENVIRONMENT | as above | Re-explore |
| 01-RTL-ENA-10, -11 / REQ-RTL-001 | No enable control for retailer users | Not reachable | ENVIRONMENT | as above | Re-explore |
| 05-RTL-ISO-01..03, -05 / REQ-RTL-012, -014 | Sub-retailer isolation; Evolve Inventory renders | Not reachable | ENVIRONMENT | as above | Re-explore |

Not run at all (state changes, outside a read-only pass): 01-RTL-ENA-01..09, -13 toggle steps, 03-RTL-SEL-12 unlink setup,
05-RTL-ISO-01 record creation.

Before the next run, confirm that Distribu-Houston is still at its baseline (Active, Enabled, linked). This pass could not
read it.

## Suspected defects
None drafted. The outage affects every tried role and its cause is unknown (a backend, session or database failure is a
hypothesis, not verified), so it is recorded as ENVIRONMENT. If Dev confirms the environment was healthy, draft it as a P0
login defect from the screenshots above. UX of the failed state: OBS-053.

## Counts
Match 2 · Requirement drift 0 · Bug 0 · Observation 1 (OBS-053) · ENVIRONMENT 7 rows.

## Re-run after the outage (resolved about 10:10 local, 2026-12-30)

`master_retailer` sees `dishq`, `dismn`, `diswh` again. The ENVIRONMENT rows and counts above describe the outage only.
Read-only; scope was switched HQ -> Evolve -> HQ; no record or setting was saved.

| TC/REQ | Expected (doc) | Actual (live) | Classification | Evidence | Proposed action |
|---|---|---|---|---|---|
| 04-RTL-MST-08 / REQ-GRID-001 (BUG-005) | Columns sort in order and toggle | Item Code asc: `ALP430-F, GJO60465, 021802021413, 054H-BLK`; Description asc: `3.25 oz, 9", 9", All Purpose, Mint, 5 oz, #2` (out of order). Descending looked ordered. Department toggles; one value per page. Category, Sub Category, Product Type, Pkg Type not run | Bug (known) | live, request `PrimarySortAscending=true` | BUG-005 still reproduces; no new draft |
| 04-RTL-MST-10 (proposed) | A search containing `<` returns results or the no-match message | `<b>x</b>` in Item Code and `a < b` in Description: HTTP 200 `Success:false`, toast "An unexpected error occurred while fetching the location quantities products grid data." | Bug | `screenshots/2026-12-30-rtl-locqty-markup-040.png` | BUG-DRAFT-040 |
| 04-RTL-MST-09 / REQ-GRID-002 | An empty result shows an informational message | After earlier results: "There are no products matching your search." When the **first** search finds nothing, the grid keeps "Click search to find the matching products." (2 of 2) | Observation | `screenshots/2026-12-30-rtl-locqty-nomatch-after-results.png` | OBS-054 |
| REQ-RTL-010 | Surrounding spaces do not hide a match | Item Code `  P325  ` returns 1 row, P325 | Match | live | none |
| 04-RTL-MST-03 / REQ-RTL-010 | Three quantity columns per company, incl. Qty Available | With HQ selected (and for `sub_retailer_1` after a search): only Qty on Hand and Qty Committed. With Evolve selected by the HQ login: all three | Requirement drift | live headers | QA to confirm whether Qty Available depends on grid options or company settings |
| REQ-RTL-012 | A sub-retailer does not see another sub-retailer's records | `sub_retailer_1` (Evolve) Location Quantities shows Distribu-HQ and Distribu-Houston quantity columns (1054 products) | Requirement drift | `screenshots/2026-12-30-rtl-sub1-locqty-sibling-columns.png` | PO decision: is sibling stock meant to be visible to a sub-retailer? |
| REQ-RTL-016 (BUG-001) | Sub-retailer cannot list other companies | `POST /Account/GetAvailableRetailers` returns `dishq`, `dismn`, `diswh` to both sub-retailer sessions, as full 250-field company records (credential-named fields present, all empty in QA) | Bug (known) | API probe | BUG-001 still open; see OBS-055 |
| REQ-RTL-012 / -009 | Account Details data is limited to the own hierarchy | `POST /Configuration/LocationsData`: CWC gets `cwc`, Evolve `diswh` (also with `Code=dishq`), Houston `dismn`, HQ the three companies | Match | API probe | 05-RTL-ISO-06 (proposed) |
| 03-RTL-SEL-05 | Signed-out requests get no data | `GetAvailableRetailers`, `LocationsData`, `LocationQuantitiesProductsGridData`, `/Configuration/Locations`, `/Inventory/LocationQuantities`: 302 to Login, empty body | Match | anonymous context | 05-RTL-ISO-07 (proposed) |
| REQ-RTL-012 | Retailer and HQ users cannot open the Super User portal | `/Admin/Index` and `/Admin/Details/282` return the Login page for HQ, CWC, Evolve and Houston sessions | Match | API probe | none |
| REQ-RTL-012 | Location Quantities follows user rights | CWC session gets "This option is not valid for current user." | Match | API probe | none |
| 04-RTL-MST-01, -02 / REQ-RTL-009 | Three companies; search stays in the hierarchy | 3 rows; `dis`, `is` (contains), `DISHQ` (case-insensitive), `  dishq  ` (trimmed), `Houston`, `evol` work; `cwc`, `Cake`, `<b>`: "There are no locations matching your search."; Reset restores 3 rows | Match | live | 04-RTL-MST-11 (proposed) |
| REQ-GRID-001 (Account Details) | Sort and toggle | Code and Name asc/desc correct; # of Registers unverifiable (all 0). Paging not testable (3 rows) | Match | live | none |
| 03-RTL-SEL-07, -11; 04-RTL-MST-05 / REQ-RTL-008, -011 | Change Location/Company switches scope and persists | HQ -> Evolve: navbar "Tech Support Evolve", Account Details lists only Evolve; persists on reload and Back; switching to HQ restores 3 rows | Match | live | none |
| 01-RTL-ENA-12 / REQ-RTL-003 | Distribu-Houston is Enabled and Active | `/Admin/Details/283` as `super_user`: **Enabled** and **Active** toggles both on (read only; nothing clicked). Same on 282 | Match | `screenshots/2026-12-30-rtl-su-houston-status.png` | none |

Not covered: a fresh `sub_retailer_2` sign-in (an existing session was used), `non_tech_user`, R2R Copy Products
(04-RTL-MST-06, -07), record-level isolation by ID (05-RTL-ISO-01..03 need a record to be created), 05-RTL-ISO-05.
The Account Details "Update Company" dialog is filled from the grid data (no by-ID GET request), so there is no ID to tamper with there.

### Suspected defects (re-run)
- BUG-DRAFT-040 (new, 85%): markup-like text breaks the Location Quantities search.
- BUG-005 and BUG-001 still reproduce (no duplicates drafted).

### Counts (re-run)
Match 9 · Requirement drift 2 · Bug 3 (1 new, 2 known) · Observation 1.

> ID mapping added 2026-12-30: (BUG-DRAFT-040 is now verified BUG-038.)
