# Requirement Analysis — Pomodo Cloud Reports

| Field | Value |
|---|---|
| Source document(s) | `qa/requirements/reports.md` (derived baseline; background `qa/automation-plan.md` §4.3, §4.8, §7) |
| Analysed on | 2026-12-09 |
| Analysed by | Claude (analyze-requirements) — reviewed by: _QA name_ |
| Version / revision of source | Derived baseline from read-only live exploration 2026-12-09 (no external version) |
| Overall readiness | 🟡 Ready with open questions |

## 1. Summary
The Reports hub (`/MyHub/Index`, title "Pomodo Reports") groups 37 reports into 9 categories and is available to the
CWC (Cake & Wedding Cottage) tech and non-tech users and to Distribu-HQ's master retailer. Only the catalogue was
observed; report parameters, default date ranges, output formats and Custom Reports per company were not explored, so
report execution is mostly a question list. The Home tile **POS Z Reports** opens `/MyHub/ZReports` ("Z Report").
`sub_retailer_1` has no Reports entry.

## 2. Requirements Inventory
Priority: P0 = release-blocking smoke, P1 = core flow, P2 = secondary, P3 = low.
Company scope: **CWC** = Cake & Wedding Cottage (`tech_user`, `non_tech_user`); **HQ** = Distribu-HQ (`master_retailer`).

| REQ-ID | Requirement (normalised, testable wording) | Source ref | Priority | Roles affected |
|---|---|---|---|---|
| REQ-RPT-001 | Navbar **Reports** opens `/MyHub/Index` with page title "Pomodo Reports" for CWC tech_user, CWC non_tech_user and HQ master_retailer | §1.1 | P0 | tech_user, non_tech_user, master_retailer |
| REQ-RPT-002 | CWC tech_user and non_tech_user see the same 9 categories: Sales Reports, Customer Reports, Inventory Reports, E-mail Reports, POS Reports, User Reports, Accounting Reports, Delivery Bumpbar, Custom Reports | §1.2, §1.3 | P0 | tech_user, non_tech_user |
| REQ-RPT-003 | Sales Reports lists: Detailed Sales By Invoices, Detailed Product Sales, Product Sales By Date, Customer Product Sales By Date, Sales Tax, Product Qty Sold Current Year & Last 2 Years, Department Sales Report, Category Sales Report | §1.2 | P1 | tech_user, non_tech_user, master_retailer |
| REQ-RPT-004 | Customer Reports lists: Customer List, Customer Tender, Customer Sales Totals By Month/Year | §1.2 | P1 | tech_user, non_tech_user, master_retailer |
| REQ-RPT-005 | Inventory Reports lists: Product List, Inventory Value Report, Product Reorder Report, Vendor Reorder Report, Detailed Transfers Report, Detailed Purchase Orders Report, Vendor List, Barcode Report, Package Family Report | §1.2 | P1 | tech_user, non_tech_user, master_retailer |
| REQ-RPT-006 | E-mail Reports lists: Em@il Reports | §1.2 | P2 | tech_user, non_tech_user, master_retailer |
| REQ-RPT-007 | POS Reports lists: Transactions, No Sale Report, X Reports, Z Reports | §1.2 | P1 | tech_user, non_tech_user, master_retailer |
| REQ-RPT-008 | User Reports lists: Time Clock | §1.2 | P2 | tech_user, non_tech_user, master_retailer |
| REQ-RPT-009 | Accounting Reports lists: Cloud Invoice Batch, POS Batch | §1.2 | P2 | tech_user, non_tech_user, master_retailer |
| REQ-RPT-010 | Delivery Bumpbar lists: My Trips, Activity Log, Status Report (CWC has Bumpbar Configuration enabled; HQ shows the same catalogue per brief, see Q-RPT-004) | §1.2 | P2 | tech_user, non_tech_user, master_retailer |
| REQ-RPT-011 | HQ: Custom Reports lists RMS HQ Time Clock, PA Distributor's Monthly Report, PA Schedule A, PA Schedule B, PA Schedule C, PA 31 Gallon Report. CWC Custom Reports contents are not documented (Q-RPT-002) | §1.2 | P2 | master_retailer |
| REQ-RPT-012 | The category list shows 37 reports in total across the 9 categories (catalogue captured for Distribu-HQ) | §1.2, plan §4.8 | P1 | master_retailer |
| REQ-RPT-013 | The Home tile **POS Z Reports** opens `/MyHub/ZReports` with heading/title "Z Report" and the same category navigation as the Reports hub | §1.4 | P1 | tech_user, non_tech_user, master_retailer |
| REQ-RPT-014 | Selecting a report from the hub opens that report's parameter page (parameters not explored, Q-RPT-001) | §2.1 | P0 | tech_user, non_tech_user, master_retailer |
| REQ-RPT-015 | Running a report with valid parameters produces results and/or an export (formats and defaults not specified, Q-RPT-001) | §2.1 | P1 | tech_user, non_tech_user, master_retailer |
| REQ-RPT-016 | Report data respects the signed-in company: no other company's data appears in any report | §2.2 | P1 | tech_user, non_tech_user, master_retailer |
| REQ-RPT-017 | After SETUP-02 (QA 2026-12-09) `sub_retailer_1` (Evolve) has a **Reports** navbar entry and `/MyHub/Index` opens its report hub without a server error. Observed 2026-12-09 before setup: no Reports entry (Home and Support only). | plan §4.3 | P2 | sub_retailer_1 |
| REQ-RPT-018 | Unauthenticated access to `/MyHub/Index` or `/MyHub/ZReports` redirects to the login page (implicit; pattern observed for `/Admin/Index` with ReturnUrl) | checklist C2/C5, plan §4.4 | P1 | anonymous |
| REQ-RPT-019 | Reports hub category navigation (tabs/sections) switches the visible report list without full data loss; control type is not specified (Q-RPT-005) | §1.2 | P2 | tech_user, non_tech_user, master_retailer |
| REQ-RPT-020 | With the module on, **Volume Discount Pricing** is listed under Inventory Reports and filters by **Show Only Products with Volume Discount**; column options are saved | product-catalogue-features.md §5 | P2 | tech_user |

## 3. Testable Scenarios
### 3.1 Functional (happy path)
| Scenario ID | REQ-ID(s) | Scenario | Expected outcome |
|---|---|---|---|
| SC-RPT-001 | REQ-RPT-001 | For each of tech_user, non_tech_user, master_retailer click Reports in the navbar | `/MyHub/Index` loads with title "Pomodo Reports" |
| SC-RPT-002 | REQ-RPT-002 | CWC tech_user and non_tech_user: list categories | Exactly the 9 categories, in the same set for both roles |
| SC-RPT-003 | REQ-RPT-003 | Open Sales Reports | 8 reports listed with the exact names |
| SC-RPT-004 | REQ-RPT-004 | Open Customer Reports | 3 reports listed |
| SC-RPT-005 | REQ-RPT-005 | Open Inventory Reports | 9 reports listed |
| SC-RPT-006 | REQ-RPT-006, 008, 009 | Open E-mail, User and Accounting categories | Em@il Reports; Time Clock; Cloud Invoice Batch and POS Batch listed |
| SC-RPT-007 | REQ-RPT-007 | Open POS Reports | Transactions, No Sale Report, X Reports, Z Reports listed |
| SC-RPT-008 | REQ-RPT-010 | Open Delivery Bumpbar | My Trips, Activity Log, Status Report listed |
| SC-RPT-009 | REQ-RPT-011 | HQ: open Custom Reports | 6 custom reports listed |
| SC-RPT-010 | REQ-RPT-012 | HQ: count reports across all categories | 37 |
| SC-RPT-011 | REQ-RPT-013 | Click Home tile POS Z Reports | `/MyHub/ZReports` opens titled "Z Report" with the category navigation |
| SC-RPT-012 | REQ-RPT-014 | Open each of the 37 reports (data-driven, read-only) and note the landing page | A parameter page (or defined result) opens for each; no error page |
| SC-RPT-013 | REQ-RPT-015 | Run one report per category with default parameters (e.g. Product List, Customer List, Vendor List) | Results or empty-result message appear (formats per Q-RPT-001) |
| SC-RPT-014 | REQ-RPT-016 | master_retailer and tech_user run Product List / Customer List | Only own-company rows (no cross-company names) |
| SC-RPT-015 | REQ-RPT-019 | Switch between all 9 categories | Each shows its own reports; hub does not reload to an error |
| SC-RPT-016 | REQ-RPT-002, 011 | non_tech_user vs tech_user report catalogue comparison | Identical sets (per brief) |

### 3.2 Negative
| Scenario ID | REQ-ID(s) | Scenario | Expected outcome |
|---|---|---|---|
| SC-RPT-017 | REQ-RPT-017 | sub_retailer_1: navbar check and direct `/MyHub/Index` | No Reports entry; direct URL outcome per Q-RPT-009 (at minimum no unhandled 500 or data) |
| SC-RPT-018 | REQ-RPT-018 | Anonymous request to `/MyHub/Index` and `/MyHub/ZReports` | Redirected to login |
| SC-RPT-019 | REQ-RPT-015 | Run a date-based report with start date after end date | Rejected or empty with a defined message (wording per Q-RPT-001) |
| SC-RPT-020 | REQ-RPT-015 | Run a report with a required parameter left blank / invalid format | Validation message (rules per Q-RPT-001) |
| SC-RPT-021 | REQ-RPT-016 | Edit report URL/ID query values to another company's record (IDOR) | Other company's data not shown |
| SC-RPT-022 | REQ-RPT-006 | Em@il Reports: attempt to send without recipient (if a form exists) | Validation message; no email sent (Q-RPT-008) |
| SC-RPT-023 | REQ-RPT-015 | Server error / network drop while generating | Friendly error, UI recoverable (no stuck spinner) |

### 3.3 Edge / boundary
| Scenario ID | REQ-ID(s) | Scenario | Expected outcome |
|---|---|---|---|
| SC-RPT-024 | REQ-RPT-015 | Date range covering no data (e.g. HQ with 0 orders) | Empty-state message, not an error (wording Q-RPT-011) |
| SC-RPT-025 | REQ-RPT-015 | Very large date range / all-time | Completes or is bounded; behaviour and time per Q-RPT-003 |
| SC-RPT-026 | REQ-RPT-015 | Single-day range and same start/end date | Includes that day |
| SC-RPT-027 | REQ-RPT-015 | Special characters / `<script>` in free-text parameters (e.g. item description) | Escaped in output; no error |
| SC-RPT-028 | REQ-RPT-015 | Export a report with Unicode customer names | Correct encoding in file |
| SC-RPT-029 | REQ-RPT-001, 019 | Refresh, Back/Forward after switching category and opening a report | Hub reloads without error; navigation state per app behaviour |
| SC-RPT-030 | REQ-RPT-015 | Rapid double-click on Run/Export | One result/one download |
| SC-RPT-031 | REQ-RPT-015 | Report timezone: sale near midnight vs company timezone | Date bucketing follows the company time zone (rule per Q-RPT-001) |

## 4. Coverage Checklist Cross-Check
| Checklist item | Applies? | Covered by requirement? | Added scenario / question |
|---|---|---|---|
| A2 Format validation (dates) | Yes | No | SC-RPT-019, 020, Q-RPT-001 |
| A4 Numeric boundaries | Marginal (qty/amount params) | No | Q-RPT-001 |
| A6 Special chars | Yes (free-text params) | No | SC-RPT-027 |
| A8 Double-submit | Yes (Run/Export) | No | SC-RPT-030 |
| A9 Server-side validation | Yes | No | SC-RPT-019, 020 |
| B1 Empty state | Yes | No | SC-RPT-024, Q-RPT-011 |
| B2 Loading state | Yes (generation time) | No | SC-RPT-025, Q-RPT-003 |
| B3 Error state | Yes | No | SC-RPT-023 |
| B5 Large data sets | Yes | No | SC-RPT-025 |
| C1 Menus per role | Yes | Yes (REQ-RPT-001, 002, 017) | SC-RPT-001, 002, 017 |
| C2 Direct URL denial | Yes | Partial (REQ-RPT-017, 018) | SC-RPT-017, 018, Q-RPT-009 |
| C3 IDOR / other company data | Yes | Yes (REQ-RPT-016) | SC-RPT-014, 021 |
| C5 Session timeout | Yes | Partial | SC-RPT-018 |
| C8 Two tabs | Marginal | No | Not scoped |
| D1 Back/forward | Yes | No | SC-RPT-029 |
| D2 Deep links / refresh | Yes (`/MyHub/Index`, `/MyHub/ZReports`) | Yes | SC-RPT-029 |
| D4 Active nav item | Yes (category tab state) | Partial (REQ-RPT-019) | SC-RPT-015, Q-RPT-005 |
| D5 External links | Marginal | No | Not applicable; Q-RPT-007 on how reports open |
| E1-E5 Responsive / cross-browser | Yes | No | Q-RPT-013 |
| F1 Keyboard | Yes (category tabs, report links) | No | Add during test-case design |
| F7 Page titles / headings | Yes | Yes (REQ-RPT-001, 013: "Pomodo Reports", "Z Report") | SC-RPT-001, 011 |
| G2/G3 Search/sort/filter | Unknown (report parameter pages) | No | Q-RPT-001 |
| G5 Date/number/currency format | Yes | No | SC-RPT-031, Q-RPT-001 |
| H2 Download / export | Yes | Partial (REQ-RPT-015) | SC-RPT-028, Q-RPT-001 |
| I1 Page load time | Yes | No | Q-RPT-003 |
| I3 Offline mid-action | Yes | No | SC-RPT-023 |
| I4 Console errors | Yes | No | Filter known noise (plan §4.5) |
| J1 Terminology | Yes (names like "Em@il Reports") | Yes, verbatim names | SC-RPT-003..009 |
| J4 Emails | Yes (Em@il Reports) | No | Q-RPT-008 |

## 5. Ambiguities & Missing Details  ⚠️
| Q-ID | REQ-ID | Question / gap | Why it matters (risk) | Assumption made (if any) | Owner | Status |
|---|---|---|---|---|---|---|
| Q-RPT-001 | REQ-RPT-014, 015 | Parameters, mandatory fields, default date ranges, validation messages, result layout and export formats (PDF/CSV/XLSX) per report | Report execution has no expected results; cannot write assertions beyond "page opens" | Assertions limited to catalogue and page opening | PO | Partly answered 2027-01-01: no required or length-limited parameters except Year on Customer Sales Totals ("Please enter a valid year to generate the report."); times use the HQ time zone; export formats recorded 2026-12-29. Start after End is candidate CD-17. Still open: URL parameters, parameters of reports not activated at HQ (`drift-report-2027-01-01-validation.md`) |
| Q-RPT-002 | REQ-RPT-011 | Which reports are expected per company (Custom Reports differ by company); what are CWC's Custom Reports? | Wrong expected list per company | CWC custom list not asserted; HQ list asserted | PO | Open |
| Q-RPT-003 | REQ-RPT-015 | Is report generation time bounded (performance expectation)? | No pass/fail threshold; heavy reports may time out in QA | None; use generous timeouts, record durations | PO | Open |
| Q-RPT-004 | REQ-RPT-002, 010, 012 | The catalogue (37 reports) was captured for Distribu-HQ (brief §1.3) but plan §4.3 lists Reports as "not opened" for master and shows 9 categories for CWC. Is the 37-report list valid for both CWC and HQ? Delivery Bumpbar reports show while Bumpbar Configuration is "not valid for HQ" - intended? | Per-company expected lists may be wrong | Same 9 categories for CWC; full list asserted for HQ and CWC until exploration says otherwise | QA lead | Open |
| Q-RPT-005 | REQ-RPT-019 | Are categories tabs or collapsible sections? Is a category preselected on load? | Locator/role strategy and expected default state | None | QA lead | Answered 2026-12-30 (QA audit): categories are collapsible, several can stay open, none is open on first load (`reports.locators.md:9`, `drift-report-2026-12-30-audit.md`) |
| Q-RPT-006 | REQ-RPT-013 | `/MyHub/ZReports` "same category navigation": is POS Reports/Z Reports preselected? Does it show the same 37 reports? | Expected state of the page | Only title and category navigation asserted | PO | Partly answered 2026-12-30 (QA audit): `/MyHub/ZReports` preselects POS Reports; at HQ it shows "This module is not activated", so its report list is not verified (`drift-report-2026-12-30-audit.md`) |
| Q-RPT-007 | REQ-RPT-014 | Do reports open in the same tab, new tab or a popup/iframe? | Test must handle the right page/context | Detect in exploration | QA lead | Partly answered 2026-12-30 (QA audit): four reports open in an embedded viewer on the same page (`reports.locators.md:42,56`); "all reports" not verified |
| Q-RPT-008 | REQ-RPT-006 | What do Em@il Reports do (schedule/send)? Can a test send mail safely? | Real emails sent to real recipients | Not executed; open-page check only | PO | Open |
| Q-RPT-009 | REQ-RPT-017 | Expected behaviour when sub_retailer_1 (or any user without Reporting menu role) opens `/MyHub/Index` directly | C2 scenarios have no expected outcome | Answered for Evolve: Reports is enabled by SETUP-02. Still open for users without the Reporting menu role. | PO | Closed 2026-12-21: out of scope — answered for Evolve (01-RPT-HUB-08, SETUP-02); a user without the Reporting menu role is not tested and follows Q-RBAC-017 |
| Q-RPT-010 | REQ-RPT-002 | Is Reports visibility driven by the user's Menu Role "Reporting" (user record) and could non_tech_user differ from tech_user? Observed: identical | RBAC matrix baseline | Observed identical; per-user data-driven | PO | Open |
| Q-RPT-011 | REQ-RPT-015 | Empty-result wording for reports with no data; are there test companies with sales data (HQ has 0 orders)? | Report content tests need data; HQ reports may all be empty | None | QA lead | Partly answered 2027-01-01: an empty range shows $0.00 totals and no message: candidate CD-18. Still open: a test company with verified sales data (`drift-report-2027-01-01-validation.md`) |
| Q-RPT-012 | REQ-RPT-016 | How is company scoping verified for master_retailer: do reports include sub-retailer data (e.g. Detailed Sales)? (plan §5 Q4 still open) | Data isolation expectation | Own company only | PO | Open |
| Q-RPT-013 | all | Is Reports used on tablet/mobile (`mobile` project, plan Q7)? | Responsive scenarios scope | Desktop only | PO | Closed 2026-12-21: duplicate of Q-HOME-015 (desktop web application; mobile/tablet not tested) |
| Q-RPT-014 | REQ-RPT-020 | **Volume Discount Pricing** report: expected columns and values, and which company can have the module on for testing? The module is off at CWC, Distribu-HQ and Evolve. | The report cannot be verified | None; report TCs stay blocked | PO | Open |

## 6. Out of Scope / Not Testable
- Numerical correctness of report content (sales totals, tax, tender) — no source of truth or seed data; see Q-RPT-001, Q-RPT-011.
- Reports for `sub_retailer_1` (no entry) and `sub_retailer_2` (company inactive).
- Reports labelled "Bumpbar Activity Log*" / "Bumpbar Status Report*" in the Super User Modules list ("not yet available") — see Bumpbar analysis.
- Sending e-mails from Em@il Reports and printing — not safely testable.
- Reports not available for the test companies: any additional Custom Reports for other companies (e.g. Williamsburg Beverage) — not enabled for test companies (QA 2026-12-09).

## 7. Risks & Test Approach Notes
- **Returns (2027-01-01):** Sales Tax help states taxable sales are "less returns", and Vendor Reorder has a **Show Returns** column option; neither is verifiable without a return record (`qa/requirements/orders-return.md` §5).
- **Catalogue vs company:** brief says the list was captured for Distribu-HQ and CWC "sees the same 9 categories"; make the expected report list data-driven per company and confirm in Stage 3 (Q-RPT-004).
- **Read-only feature:** reports do not change data, so tests are safe in shared QA; Em@il Reports and any "Save/Schedule" action must be excluded.
- **Report execution is the highest uncertainty:** with parameters unknown, only catalogue/navigation/open-page tests are P0/P1; execution tests wait for exploration.
- **Performance/timeouts:** heavy reports may exceed default timeouts; use per-test timeouts and web-first assertions.
- **Empty data at HQ:** Orders had 0 records; HQ sales reports likely return empty states.
- **Console noise:** filter `unload` permissions-policy and mini-profiler 500 (plan §4.5).
- **Locators:** all selectors come from a live snapshot in Stage 3; category control type unknown.
