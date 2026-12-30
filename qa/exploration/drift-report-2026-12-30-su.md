# Drift report 2026-12-30 - Super User Portal (Stage 3)

| TC/REQ | Expected (doc) | Actual (live) | Classification | Evidence | Proposed action |
|---|---|---|---|---|---|
| 06-SU-ACC-07 (new) | Retailer roles cannot read other companies' users | `POST /Retailer/GetEmployees/[ID]` and `GetEmployeeList` return other companies' users | **Bug** | BUG-DRAFT-036 (redacted log) | Add TC |
| 06-SU-ACC-08 (new) | Retailer roles cannot read other companies' registers/accounting | Registers with product keys, accounting departments and settings returned for another company ID | **Bug** | BUG-DRAFT-037 (redacted log) | Add TC |
| 03-SU-DET-10 (new) | Password data is never sent to the browser | `POST /Admin/RetailerData/[ID]` sends password hashes, security stamps and some POS passwords | **Bug** | BUG-DRAFT-038 (redacted log) | Add TC |

## Suspected defects
- BUG-DRAFT-036, 037, 038 (above).
- Note: the listing screenshots of the previous pass (`2026-12-30-su-listing-*.png`) are under a read-denied path for the agent, so the listing behaviour was re-reproduced live (rows below).
| 02-SU-LST-22 (new) | A failed listing search shows an error and Search stays usable | Aborted or 500 `POST /Admin/IndexData`: no message, stale grid, Search stays disabled until Reset or reload | **Bug** | BUG-DRAFT-039 | Add TC |
| 02-SU-LST-10 | Special characters handled safely | `<b`, `<script>`, `&#x`, `<b` in Account Number: 200 with message "Input is not valid", previous grid stays; `<`, `a < b`, `%`, 3000 characters: empty state; `O'`: 4 matches | Match / **Observation** (stale grid) | screenshot 2026-12-30-su-listing-markup-name.png | OBS |
| 02-SU-LST-07/08 | Partial and lower-case filters | Contains and case-insensitive; leading/trailing spaces trimmed (`  dishq  ` finds Distribu-HQ) | Match | live | none |
| 02-SU-LST-07 | Id filter | `99999999999`: empty state; `-1`: full list, no message | **Observation** | live | OBS |
| 02-SU-LST-21 (REQ-GRID-001) | Headers toggle order | Name, Account Number, Type, Company Code, Available Registers, # of Users Allotted, Purchased Space, POS Version, Last Sync Date toggle; three POS device columns blank on the visible page (unverifiable) | Match | live | none |
| 02-SU-LST-20 | No load errors; one request per action | Double click on Search sends 1 request; console errors seen only from intentionally aborted requests and profiler block | Match | live | none |
| 02-SU-LST-18 | Filters after reload | A page reload clears the filters and shows the full list | **Observation** | live | none |
| 03-SU-DET-05 | Add form blocks empty save | "Company Name is required.", no POST sent (all POSTs were intercepted) | Match | screenshot 2026-12-30-su-add-empty-save.png | none |
| 03-SU-DET-06 | Unknown company id handled | `/Admin/Details/999999999`, `abc`, `-1`, empty: 200, empty form, no "not found" message, no stack trace | Match (no stack trace) / **Observation** | live | OBS |
| 03-SU-DET-03 / self-serve Item 5 | CWC Users tab | 7 of 7 active users; the Tech Support login (`tech_user`) is **not** listed. Server data marks it `HiddenTechLogin=true` with no roles; visible roles include Admin and Manager; most rows show no role | Match (answers Item 5: hidden by flag) / **Observation** | live, read-only | OBS |
| 06-SU-ACC-04 | Anonymous access blocked | 5 `/Admin` pages and 8 data endpoints: 302 to `/Account/Login`, 0 bytes (guessed retailer-group/message routes: 404) | Match | live | extend TC (06-SU-ACC-09) |
| 06-SU-ACC-01..03 | Retailer roles blocked from the portal | `tech_user`, `non_tech_user`, `master_retailer`, `sub_retailer_1`: 5 `/Admin` pages 302 to login, no `/Admin` menu link. Admin data POSTs 302 (re-run for `tech_user`, `master_retailer`; `non_tech_user`, `sub_retailer_1` in the BUG-DRAFT-036/037 logs) | Match (retailer APIs: see Bugs above). `master_retailer` was probed before selecting a company | live | add TC 06-SU-ACC-09 |

> ID mapping added 2026-12-30: (BUG-DRAFT-036, 037 and 038 are now verified BUG-035, BUG-036 and BUG-037.)
