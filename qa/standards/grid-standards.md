# Data-grid standards

Applies to every table-style data grid in the web application (Company Listing, Users, Inventory
Products, Orders …). Grid instances and their coverage are tracked in [grid-register.md](grid-register.md).
Test cases for these requirements list the REQ-ID below in their `Requirements` row, together with the
REQ-ID of the page they belong to.

Status: **draft for QA-team review** (created 2026-12-11). Wording marked *(observed)* is taken from the
live QA environment, not from a client document, and may be corrected by the product owner.

---

## REQ-GRID-001 — Column-header sorting

A grid column whose header is a sort link sorts the grid's data by that column.

| Clause | Requirement |
|---|---|
| **001-a Toggle** | Clicking a sortable header sorts by that column. Clicking the same header again flips the column to the **opposite** of its current order: `asc → desc → asc`. The test never assumes the first click is ascending: it reads the current order, clicks, and expects the opposite. A column that is not sorted yet may start in either direction. The direction after the first click is then the reference for the second click. |
| **001-b Order** | The visible rows are in the stated order *(observed rules below)*. Sorting never loses, duplicates or adds rows: the "Showing X - Y of N" label keeps the same N and the same page size. |
| **001-c Types** | Text columns sort case-insensitively in the server's SQL collation order: letters and digits compare in code order, and **hyphens are ignored** *(observed: `Distribu-Houston` before `Distribu-HQ`, `cwc+test@…` before `cwc-squeen`; Vendors Account Number `4105290` before `410-529-0200`, `CAK070` before `CAK-4260`)*. Number columns sort by value, not as text *(observed: `150, 300`; `2, 3, 4, 5` then `10, 9, 7, 5` descending)*. Date columns sort by instant. Blank values sort together at the low end *(observed: blanks first on ascending)*. Text that looks numeric stays text when the column is text *(observed: Reward Name `$10 Reward` before `$5 Reward`)*. |
| **001-d Scope** | Sorting keeps the active filters and the letter-bar selection and returns to the first page or keeps the current page consistently. *Decided 2026-12-11 (Q-SU-015 closed): whether the order persists when paging is not asserted; tests cover the first page of a sort only.* |
| **001-e Non-sortable columns** | A column that is not sortable (action columns such as **Edit**, **Select**; computed or icon columns) renders its header **without** a sort link, and clicking it changes nothing. Each non-sortable column is listed in the register, so "not sortable" is a recorded decision and not an accident. |

**Verifiability.** The direction is read from the header's sort icon (`fa-sort-<type>-asc|desc`, visible only on the column the grid is
sorted by), and the rows are cross-checked whenever the visible page holds at least two distinct values. A column whose
values are blank or identical stays *icon-only*: the register says so, and the check never reports it as row-verified.
Server latency can be long (Location Quantities ≈ 20–25 s per request), so waits follow the grid refresh, not a fixed delay.

**Out of scope.** Multi-column sorting, server-side collation beyond the observed rules, drag-to-reorder.

## REQ-GRID-002 — Empty-grid informational message

A grid that has no data rows shows an informational message instead of a blank body.

| Clause | Requirement |
|---|---|
| **002-a Message present** | When the grid shows zero data rows it shows exactly one message row (single cell, non-blank text) and no stale data rows. A bare header row is a defect. |
| **002-b Reason** | The text tells the user why the grid is empty. Three situations are distinguished and may share a message: *waiting for a search* (grids that load only after **Search**), *no match* for the current filters, *nothing exists yet* (the grid has no data at all). |
| **002-c Recovery** | The message disappears and the data rows appear as soon as a search or filter returns data. The "Showing X - Y of N" label is not shown for an empty result. |
| **002-d Consistency** | The message text is recorded per grid in the register and asserted exactly by its test case, so a wording change is noticed. |

*(observed 2026-12-11)* messages in use: `There are no retailers matching your search.`,
`There are no locations matching your search.`, `There are no users matching your search.`,
`There are no products matching your search.`, `There are no reward levels in the system yet.`,
`Click search to find the matching products.`, `Click Search to find the matching groups.`

Known deviations (kept as findings until fixed or confirmed intended): OBS-009 (Retailer Groups keeps the
"Click Search…" text after a zero-result search) is checked against 002-b/002-c in the Retailer Groups row of the
register. OBS-024 (a rejected search keeps the previous rows) is a separate stale-data finding.

---

## Test-case pattern (one per grid)

| Test case | Requirements row | Checks |
|---|---|---|
| `<NN>-<AREA>-<SUB>-NN — <Grid> columns sort and toggle` | `REQ-<AREA>-…, REQ-GRID-001` | For every verifiable sortable column: click flips to the opposite order, twice (`asc → desc → asc` or the reverse). For every non-sortable column: header has no sort link. |
| An empty-result test case of the page (new, or the existing no-match test with `REQ-GRID-002` added through `/sync-test-cases`) | `REQ-<AREA>-…, REQ-GRID-002` | Zero rows, message row with the registered text, no range label, no stale rows. |

Automation uses `DataGridComponent` (`src/components/data-grid.component.ts`) only.

---

## Proposed app-wide standards (pending PO answers, pm-questions rows 84-94 and 33)

**Not in force.** Nothing here is asserted by a test until the product owner approves it.

| Proposal | PM row | Proposed rule |
|---|---|---|
| B1 | 84 | A failed load stops the spinner, re-enables the button, shows "Something went wrong while loading. Please try again." and clears old or empty-state text. |
| B2 | 85 | A search with no match, including the first one: "There are no <items> matching your search." |
| B3 | 86 | Before a search: "Click Search to find matching <items>."; never empty-state text. |
| B4 | 87 | No records at all: "There are no <items> yet." |
| B5 | 88 | One "Reset" control restores the default filters and the opening state. |
| B6 | 89 | Text filters trim, ignore case and match partially (except exact ID/code fields, if any); number filters reject letters with a message. |
| B7 | 90 | Rejected input: "Please check your search values.", naming the field where possible. |
| B8 | 91 | Typed dates are kept and validated (or the box is pick-only); Start after End is blocked with a message. |
| B9 | 92 | "This option is not available for your account." / "This option is not available for HQ." / "This module is not activated." |
| B10 | 93 | A successful save shows "<Item> saved." |
| B11 | 94 | Delete or deactivate asks for confirmation; leaving unsaved changes warns. |
| B12 | 33 | A report with no data shows "There is no data for these criteria." |

B3 is stricter than **REQ-GRID-002-b** (which lets the three situations share a message) and will supersede it if the product owner approves.
