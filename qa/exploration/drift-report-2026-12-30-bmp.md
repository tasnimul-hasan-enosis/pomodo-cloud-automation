# Drift report - Bumpbar - 2026-12-30 (roles: anonymous, tech_user, non_tech_user, master_retailer, sub_retailer_1)

| TC/REQ | Expected (doc) | Actual (live) | Classification | Evidence | Proposed action |
|---|---|---|---|---|---|
| Q-BMP-006 / analysis section 6 | Queue screen not enabled, out of scope | /Bumpbar/ShippingBumpBar is live for CWC: 4 queue tabs with counts (all 0), grids, Shipped filters. No station/display selector | Requirement drift | locator map | Reopen Q-BMP-006; new group 04 in proposal |
| 04-BMP-SCR-05 (proposed) | Search accepts any text | Customer Name `<b>x</b>` or `<x`: "Unexpected error while getting shipments" (HTTP 200, Success false); `<`, `a < b`, quotes and & succeed | Bug | BUG-DRAFT-041 (85%) | Verify draft |
| 04-BMP (screen refresh) | Not specified | No polling: no repeat data request in 75 s idle | Observation | request log | PO to confirm expected refresh |
| 04-BMP (empty state) / REQ-GRID-002 | Informational message | "There are no shipments in this queue." in all queues | Match | snapshot | - |
| REQ-GRID-001 | Header click flips order | Sort direction flips in the request; visible order unverifiable (no rows) | ENVIRONMENT (no data) | request log | Seed shipments |
| 04-BMP (API input) | Invalid values rejected or safe | Status=99, TimePeriodType=99, PageNumber=-1, PageSize 0/100000, unknown sort, foreign CompanyId/RetailerId/LocationId: 200, Success true, 0 items. No leak seen; queues empty so isolation is inconclusive | Observation | API probe | Re-test with data |
| 04-BMP (API) | No server error page | GET /Bumpbar/ShippingBumpbarData returns 500 (POST is the supported verb) | Observation | status only | - |
| 04-BMP (unknown URL) | 404 / safe | /Bumpbar, /Bumpbar/Index, /Bumpbar/NoSuch 404; extra ID segment or locationId/stationId query ignored (200) | Match | status | - |
| REQ-BMP-008 / 01-BMP-CFG-07 | Anonymous redirected | Screen, config, 3 reports and 5 data POSTs all 302 to login | Match | status | - |
| 01-BMP-CFG-02 | Heading "Bumpbar, Delivery Bumpbar" | non_tech_user: heading "Bumpbar Configuration" with form | Requirement drift (same as synced CFG-01) | snapshot | Revise CFG-02 |
| 01-BMP-CFG-03 | HQ: "This option is not valid for HQ" | master_retailer is held on Select a Company, whose list is empty: config, screen and reports all redirect there | ENVIRONMENT | snapshot | Re-check when selection works (seen in RTL run today) |
| master_retailer data POSTs | No data / denial | 200 with Success false "Unexpected error while getting shipments / fetching bumpbar data count / custom order fields"; no data | Observation | API probe | Related to no company selected |
| 01-BMP-CFG-06 / REQ-BMP-007 | sub_retailer_1: defined denial | Direct URL returns 200, title "Bumpbar Configuration" with Configuration side list (form content not captured) | Requirement drift | status + snapshot | PO decision (Q-BMP-004) |
| 03-BMP-NAV-01 | No Bumpbar menu for sub_retailer_1 | No Bumpbar link | Match | snapshot | - |
| REQ-BMP-004 / module gating | Module off: no access | sub_retailer_1 screen shows "This module is not activated...", but data POSTs answer 200 (0 shipments, 4 tenders, column config) | Observation (not module-gated; no foreign data shown) | API probe | PO/dev; compare BUG-033 |
| 02-BMP-DLV-02 | Reports open without error | tech/non_tech: non_tech_user opened My Trips, Bumpbar Activity Log, Bumpbar Status Report, no error. sub_retailer_1 also opens all three by URL | Match (CWC); Observation (sub_retailer_1) | snapshot | Owned by Reports |
| /mini-profiler-resources | Protected | results-index/list answer "unauthorized" to the signed-in user; the profiler timing widget is visible on pages | Observation | status | Disable widget outside dev |

## Suspected defects
- BUG-DRAFT-041: markup in Customer Name search (Shipped queue).

## Not covered
tech_user's own report pages (non_tech_user opened them), Configuration client validation, pagination, exact vs contains and trimming results (no data), In Process search, network-failure behaviour, sub_retailer_2, super_user. No write control was clicked; non-read POSTs were blocked during the signed-in screen probes.

## Follow-up (2026-12-30, read-only, fresh sessions)

| TC/REQ | Result | Classification |
|---|---|---|
| 01-BMP-CFG-06 / REQ-BMP-007 (sub_retailer_1, direct URL `/Configuration/BumpbarConfigure`) | 200, title "Bumpbar Configuration", Configuration side list, heading "Bumpbar, Delivery Bumpbar" and "These modules are not activated. Please call for more details! (814) 288-5034, option 1;". No settings form or values; no data requests (only the profiler's POSTs, blocked). | Defined denial: meets the test case. Supersedes the earlier "form content not captured / Requirement drift" row; no defect, no BUG-DRAFT-042. Q-BMP-004 can be answered with this message |
| 01-BMP-CFG-03 (master_retailer, Distribu-HQ selected, config URL) | 200, heading "This option is not valid for HQ"; no form, no data requests | Match; supersedes the earlier ENVIRONMENT row |
| `/Bumpbar/ShippingBumpBar` (master_retailer, Distribu-HQ) | 200, heading "Bumpbar" + "This module is not activated. Please call for more details! (814) 288-5034, option 1;"; no data requests | Observation: module is off for HQ |
| Select a Company (master_retailer) | The company list loaded (Distribu-HQ, Distribu-Houston, Evolve). The profiler timing widget overlapped the HQ "Select" link and intercepted the click until removed from the DOM | Observation: disable the widget outside dev. Automation must not rely on a plain click while it is shown |

Only Distribu-HQ was selected (session context); Distribu-Houston was not touched.

> ID mapping added 2026-12-30: (BUG-DRAFT-041 is now verified BUG-039 (not `BUG-DRAFT-039`, which is a different, open draft).)
