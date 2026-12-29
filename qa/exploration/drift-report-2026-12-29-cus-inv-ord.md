# Drift report 2026-12-29 — Customers + Inventory + Orders (cross-module)

## Progress / remaining
- Done: HQ New Order -> customer -> quick add (qty boundaries) -> stock commit on Products; BUG-DRAFT-029.
- Test data: order 189154 (Distribu-HQ, must delete), customer QA-AUTO-X1 id 134865 (must deactivate). DCPT600 baseline: On Hand 0, Committed 0.
- Remaining: tax/totals, inactive customer, delete + stock restore, IDOR, cross-role, filters.

| TC/REQ | Expected (doc) | Actual (live) | Classification | Evidence | Proposed action |
|---|---|---|---|---|---|
| 01-ORD-ADD-07 / REQ-ORD-014 | Opening New Order and leaving creates no order | Clicking the tile calls CreateOrder; an order is persisted at once (Open Orders (1)) with no customer or lines | Requirement drift | /Orders/Edit/189154 | PO: confirm; revise step 2. Existing ADD-07 automation may leave an orphan order per run |
| 01-ORD-ADD-08 | Fields TBD | Set Customer (modal), Product Search, quick add (Quantity Ordered, Price, Item Code + Enter); each line is saved immediately; Qty Committed rises, Qty on Hand unchanged | Match (resolves Q-ORD-001 in part) | Orders/Edit | Revise ADD-08 |
| REQ-ORD-014 | unspecified | Quantity 2.5 and 3.7 saved as 1 with success toast | Bug | BUG-DRAFT-029 | Draft |
| REQ-ORD-014 | unspecified | Quantity -5 accepted on a sales order: line ($50.00), order total ($40.00); negative line does not change Qty Committed | Requirement drift (question) | screenshot 2026-12-29-ord-qty-decimal.png | PO: are negative lines (returns) allowed on an Order? |
| REQ-ORD-014 | unspecified | Zero-stock item added with no warning; Qty Available goes negative (-3) | Requirement drift (question) | same | PO: stock policy |
| REQ-ORD-014 | unspecified | Unknown item code + Enter: no message (console errors only; request sends ItemCode=undefined) | Observation | console log | Add feedback |
| Product Search / Set Customer modals | REQ-GRID-002 informative empty state | Before any search the grid says "There are no products/customers ... in the system yet." although data exists | Observation | modals | Reword like Customer List |
| Customer save | — | Company name with `<` rejected "Input is not valid"; quotes, apostrophe, & accepted | Match | toast | — |
| REQ-ORD-014 | unspecified | Shipping -100 saved ("Successfully updated order"), persists after reload, Total = Subtotal - 100 | Bug | BUG-DRAFT-030 | Draft; PO to confirm |
| REQ-ORD-014 / REQ-CUS-015 | Inactive customer not selectable | Inactive QA-AUTO customer: Set Customer search shows "There are no customers matching your search."; after reactivation it is listed | Match | Set Customer modal | New TC 01-ORD-ADD-14 |
| REQ-ORD-014 | unspecified | Deleting the order (confirm "Are you sure you want to delete this order?") restored DCPT600 to On Hand 0 / Committed 0; order listed under Deleted | Match | Products grid | New TC 01-ORD-ADD-15 |
| REQ-ORD-014 | unspecified | Quantity 1,000,000 of a zero-stock item accepted; Qty Available -1000000; no credit-limit warning with Credit Limit $0.00 on a $10M order | Requirement drift (question) | Orders/Edit | PO: stock and credit policy |
| REQ-ORD-014 | unspecified | Total = Subtotal + Shipping (tax $0.00, "No Tax" item); unsaved Shipping change raises the browser leave-page prompt | Match | Orders/Edit | New TC 01-ORD-ADD-16. Tax calculation with a taxed item NOT checked |
| IDOR REQ-CUS-010 / REQ-ORD-014 | No data of other records | Customers/Edit/{134864,100000} and Orders/Edit/{189153,100000}: no data, generic "error occurred" text in a blank form; InventoryEditPurchaseOrder/1000: 404 ASP.NET "Server Error" page. Ownership of 134864/189153 is unknown, so cross-company isolation is only partly proven | Observation | body text | OBS; New TC 01-ORD-ADD-17 |

## Suspected defects
- BUG-DRAFT-029 (01-ORD-ADD-12) decimal quantity saved as 1.
- BUG-DRAFT-030 (01-ORD-ADD-13) negative shipping saved.

## Progress / remaining (update, resume run)
- Done: inactive customer, shipping/totals, delete + stock restore, direct-ID (customer, order).
- Cleanup VERIFIED: orders 189154 and 189155 deleted (Deleted tab), DCPT600 On Hand 0 / Committed 0, customer QA-AUTO-X1 (134865) Active off.
- NOT DONE: cross-role (tech_user, non_tech_user, master_retailer comparison, sub_retailer_1), product edit-by-ID IDOR, known cross-company IDs, taxed-item / tax-exempt / price level / credit rules, location-level and partial multi-item stock, order cancel vs delete, filters with "<", grid sort/search sweep (grid-register), console/network review.

## Pass 2 (cross-module)
| TC/REQ | Expected (doc) | Actual (live) | Classification | Evidence | Proposed action |
|---|---|---|---|---|---|
| IDOR | No other company's data | As CWC tech_user, HQ IDs (customer 134865, product 691678, order 189155, PO 92964): blank forms / generic error / "Support" page, no HQ data | Match | body text | — |
| REQ-INV-009 | plain-text search | "<" in Products Description: "Unexpected error while fetching product data." (HTTP 200) | Bug | BUG-DRAFT-031 | New TC 02-INV-PRD-25 |
| REQ-ORD-005 | plain-text search | "<" in Orders Ref: "Unexpected error occurred while searching for orders" (HTTP 200) | Bug | BUG-DRAFT-032 | New TC 02-ORD-FLT-18 |
| REQ-CUS-005 | — | "<" in Customer List name filter: "Input is not valid" | Match | toast | — |
| BUG-008 | — | PO # still sorts as text (0,1,10,100,101) | known | — | none |

## Progress / remaining (pass 2)
- Done: tech_user nav, IDOR with real IDs, "<" filters, PO # sort.
- Remaining: non_tech_user, sub_retailer_1, tax / price level / credit, multi-item stock, cancel, grid-register rows.
| IDOR (cross-role) | — | CWC non_tech_user has the same Customers/Inventory/Orders pages and add/edit buttons as tech_user; HQ customer by ID gives the generic error | Observation (no RBAC requirement) | nav/buttons | PO: confirm non-tech rights |
| REQ-ORD-014 / REQ-INV-009 | — | sub_retailer_1 (Evolve) opens HQ customer 134865 and product 691678 by ID; DCPT600 is also in Evolve's product list and customers have a "Created At Location" filter (HQ/Houston/Evolve), so sharing appears intended. HQ order 189155 shows no data | Match (catalog); customer sharing not confirmed by a list search | Products grid | PO: confirm customer sharing |
| IDOR write | — | Foreign product ID gives a blank form with Save buttons enabled; saving was NOT tested (would touch another company's record) | Observation | /Inventory/Product/691678 as CWC | Developer check of server-side ownership on save |

## Progress / remaining (after pass 2, final)
- Done: tech_user, non_tech_user, sub_retailer_1 access; IDOR by real IDs; "<" filters; PO # sort. New TC 01-ORD-ADD-18. No data created or changed in pass 2.
- NOT CHECKED: tax / tax-exempt calculation, price level and credit rules, location-level and partial multi-item stock, order cancel, grid-register rows for Order lines / Set Customer / Product Search grids, systematic console review, Orders "<" search as other roles.

## Pass 3
| TC/REQ | Expected (doc) | Actual (live) | Classification | Evidence | Proposed action |
|---|---|---|---|---|---|
| REQ-ORD-014 | unspecified | Order line Qty Available = minus committed, ignores On Hand (2BK: on hand 5, shows -2; 612509LCO: shows -5, product page -3) | Bug | BUG-DRAFT-033 | New TC 01-ORD-ADD-19 |
| REQ-ORD-014 | unspecified | Credit Limit $1.00 on own customer, $60 order accepted with no warning or block | Requirement drift (question) | screenshots/2026-12-29-ord-credit-partial-stock.png | PO: is the limit enforced at order entry or only at tender? Tender not exercised (payment) |
| REQ-ORD-014 | unspecified | Partial multi-item order (5 of 2 on hand, 2 of 5): both lines added, Subtotal = Total = $60.00, committed per item; delete restored Committed 0, On Hand unchanged | Match / policy question | Products grid | New TC 01-ORD-ADD-20 |
| REQ-ORD-014 | unspecified | No cancel action on an open order, only Delete (confirm YES/NO) | Observation | order buttons | PO |
| REQ-GRID-002 | informative empty state | Product Search modal shows "There are no products in the system yet." after a no-match search | Observation (verify before drafting) | modal | GRID-ORD-04 |
| Console | no errors | Only mini-profiler 500 and "Permissions policy violation: unload" | Observation | console | none |

## Blocked / not checked (final)
- Tax vs tax-exempt totals: no taxable item seen on HQ lines ("No Tax"); changing product or tax settings is not allowed. Q-ORD-001.
- Price level pricing: only "Base Price" exists in HQ; creating one is shared configuration.
- Location-level stock: the product page shows a single Qty On Hand; no per-location order stock was checked.
- Cleanup VERIFIED: orders 189154-189156 under Deleted (3); 2BK 5/0, 612509LCO 2/0; customer 134865 inactive, Credit Limit 0.00.

## Self-serve checklist pass (read-only, 2026-12-29)

Full results: `qa/analysis/qa-self-serve-checklist.proposed.md` ("Live findings"). No data was written.

| TC/REQ | Expected (doc) | Actual (live) | Classification | Evidence | Proposed action |
|---|---|---|---|---|---|
| REQ-ORD-008 | "Search All Tabs" button searches across all tabs | On/off toggle; no request on click; the next Search then queries the queues (7 `/Orders/SearchOrders` requests) | Requirement drift | DOM `data-bind="toggle: searchAllTabs"`, class toggle-inactive/active | QA/PO to confirm, then revise the related TCs |
| REQ-CUS-010 / Q-RTL-010 | Sharing between locations not specified | HQ customers are listed for `sub_retailer_1` (Evolve) | Requirement drift (PO question, row 47) | list search totals | PO decision |
| Q-INV-007 | Filter semantics not specified | Products and BatchId trim spaces; PO # and Transfer filters do not; Snapshot Start after End gives an empty result with no message | Observation | live searches | none until Q-INV-007 is closed |
| Q-INV-008 / Q-ORD-008 | Export format not specified | CSV, generated in the browser, all rows of the current result | Match | downloads (deleted) | update the analysis on sync |

Suspected defects: none new confirmed.
