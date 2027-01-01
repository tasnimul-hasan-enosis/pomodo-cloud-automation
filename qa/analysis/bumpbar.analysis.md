# Requirement Analysis — Pomodo Cloud Bumpbar

| Field | Value |
|---|---|
| Source document(s) | `qa/requirements/bumpbar.md` (derived baseline; background `qa/automation-plan.md` §4.3, §4.8, §7) |
| Analysed on | 2026-12-09 |
| Analysed by | Claude (analyze-requirements) — reviewed by: _QA name_ |
| Version / revision of source | Derived baseline from read-only live exploration 2026-12-09 (no external version) |
| Overall readiness | 🟡 Ready with open questions |

## 1. Summary
Update 2026-12-30: CWC has a top-level **Bumpbar** module (`/Bumpbar/ShippingBumpBar`); other test companies do not. Bumpbar also appears as **Configuration → Shipping & Delivery
Control → Bumpbar Configuration** (`/Configuration/BumpbarConfigure`, CWC heading now "Bumpbar Configuration") for CWC (Cake &
Wedding Cottage), as the **Reports → Delivery Bumpbar** category (My Trips, Activity Log, Status Report), and as entries
in the Super User Modules list. For Distribu-HQ, Bumpbar Configuration shows "This option is not valid for HQ". The
Bumpbar queue screen is covered read-only (REQ-BMP-009). The configuration
fields and their effect are unknown, so coverage is limited to presence, access and page-open checks.

## 2. Requirements Inventory
Priority: P0 = release-blocking smoke, P1 = core flow, P2 = secondary, P3 = low.
Company scope: **CWC** = Cake & Wedding Cottage (`tech_user`, `non_tech_user`); **HQ** = Distribu-HQ (`master_retailer`).

| REQ-ID | Requirement (normalised, testable wording) | Source ref | Priority | Roles affected |
|---|---|---|---|---|
| REQ-BMP-001 | CWC: Configuration → Shipping & Delivery Control → Bumpbar Configuration opens `/Configuration/BumpbarConfigure` with heading "Bumpbar Configuration" (was "Bumpbar, Delivery Bumpbar" until 2026-12-15) | §1.1 | P1 | tech_user, non_tech_user |
| REQ-BMP-002 | HQ: Bumpbar Configuration shows "This option is not valid for HQ" and no configuration controls | §1.2 | P1 | master_retailer |
| REQ-BMP-003 | CWC: Reports → Delivery Bumpbar lists My Trips, Activity Log, Status Report, and each opens its parameter/result page (detail covered by REQ-RPT-010/014) | §1.1 | P2 | tech_user, non_tech_user |
| REQ-BMP-004 | A top-level **Bumpbar** navbar entry is shown only to users of a company with the module (CWC: tech_user, non_tech_user); master_retailer and sub_retailer_1 have none (revised 2026-12-30, matches 03-BMP-NAV-01) | §1.1, plan §4.3 | P2 | all retailer roles |
| REQ-BMP-005 | Super User company Modules tab: Shipping & Delivery Control contains Bumpbar and Delivery Bumpbar; Reports contains Bumpbar Activity Log* and Bumpbar Status Report* (`*` = module not yet available) | §1.4 | P3 | super_user |
| REQ-BMP-006 | Bumpbar Configuration page content: fields, saving and their effect on Delivery Bumpbar are not defined (Q-BMP-001); page must at least load without error and Cancel/leave must not change data | §2.1 | P2 | tech_user, non_tech_user |
| REQ-BMP-007 | `sub_retailer_1` (Evolve) has no Configuration entry and therefore no Bumpbar Configuration; direct-URL behaviour is undefined (Q-BMP-004) | plan §4.3 | P3 | sub_retailer_1 |
| REQ-BMP-008 | Unauthenticated access to `/Configuration/BumpbarConfigure` redirects to the login page (implicit; observed pattern for `/Admin/Index`) | checklist C2/C5, plan §4.4 | P2 | anonymous |
| REQ-BMP-009 | CWC: **Bumpbar** (`/Bumpbar/ShippingBumpBar`) shows the Pending, In Process, Shipped and On Hold queues with counts; search, Reset, empty state and sorting work read-only (added 2026-12-30, QA approved) | live exploration 2026-12-30 | P2 | tech_user, non_tech_user |
| REQ-BMP-010 | A shipment moves Pending → (**Bump**) In Process → (Tracking Number + **Complete Shipment**) Shipped from the **Shipment Details** modal; **Complete Shipment** is disabled while Tracking Number is empty (client code, 2027-01-01). | `orders-shipment.md`; live code | P1 | tech_user (CWC) |
| REQ-BMP-011 | On a Shipped shipment the Bumpbar **Tender** button is offered only when **Allow Tender in Shipped Tab** is enabled and saved (CWC currently off). | `orders-shipment.md`; live | P1 | tech_user (CWC) |
| REQ-BMP-012 | **Tender** → `$` shortcut on a tender type → **Submit** creates an invoice; **Print** prints it. | `orders-shipment.md` | P1 | tech_user (CWC) |

## 3. Testable Scenarios
### 3.1 Functional (happy path)
| Scenario ID | REQ-ID(s) | Scenario | Expected outcome |
|---|---|---|---|
| SC-BMP-001 | REQ-BMP-001 | tech_user: Configuration → Shipping & Delivery Control → Bumpbar Configuration | `/Configuration/BumpbarConfigure` opens with heading "Bumpbar, Delivery Bumpbar" |
| SC-BMP-002 | REQ-BMP-001 | non_tech_user: same path | Same page and heading (per-user menu role could differ, Q-BMP-003) |
| SC-BMP-003 | REQ-BMP-003 | CWC: Reports → Delivery Bumpbar, open My Trips, Activity Log, Status Report in turn | Each opens without error (parameters per Q-RPT-001) |
| SC-BMP-004 | REQ-BMP-006 | Open Bumpbar Configuration, observe fields, leave without saving | Page loads; no data changed (read-only; field list recorded in exploration) |
| SC-BMP-005 | REQ-BMP-005 | super_user: open a company Modules tab, locate Bumpbar items | Shipping & Delivery Control shows Bumpbar and Delivery Bumpbar; Reports shows the two starred Bumpbar items (presence only; enablement effect not testable, plan §4.4) |

### 3.2 Negative
| Scenario ID | REQ-ID(s) | Scenario | Expected outcome |
|---|---|---|---|
| SC-BMP-006 | REQ-BMP-002 | master_retailer opens Bumpbar Configuration (menu or `/Configuration/BumpbarConfigure`) | Message "This option is not valid for HQ"; no controls rendered |
| SC-BMP-007 | REQ-BMP-004 | Check navbar for all four retailer roles | No Bumpbar entry for any role |
| SC-BMP-008 | REQ-BMP-007 | sub_retailer_1: direct URL `/Configuration/BumpbarConfigure` | No unhandled 500/stack trace; defined denial per Q-BMP-004 |
| SC-BMP-009 | REQ-BMP-008 | Anonymous request to `/Configuration/BumpbarConfigure` | Redirected to login |
| SC-BMP-010 | REQ-BMP-001 | Server/network failure while opening Bumpbar Configuration | Friendly error; no half-rendered page |

### 3.3 Edge / boundary
| Scenario ID | REQ-ID(s) | Scenario | Expected outcome |
|---|---|---|---|
| SC-BMP-011 | REQ-BMP-001 | Refresh and Back/Forward on the Bumpbar Configuration page | Page reloads with heading intact |
| SC-BMP-012 | REQ-BMP-006 | Unsaved changes (if the form allows edits) then navigate away | Warning or silent discard per app behaviour (Q-BMP-001) |
| SC-BMP-013 | REQ-BMP-001, 003 | tech_user and non_tech_user compare access to Bumpbar Configuration and Delivery Bumpbar reports | Same result unless user record roles differ (Q-BMP-003) |
| SC-BMP-014 | REQ-BMP-009 | Queue screen: four queues with counts, Shipped filters and Reset, sorting, empty message, markup in Customer Name (read-only; never move, tender, print or save) | Queues and filters work without error |

## 4. Coverage Checklist Cross-Check
| Checklist item | Applies? | Covered by requirement? | Added scenario / question |
|---|---|---|---|
| A1-A10 Form validation | Possibly (config form fields unknown) | No | Q-BMP-001; add scenarios once fields are known |
| B3 Error state | Yes | No | SC-BMP-010 |
| B7 Disabled vs hidden | Yes ("not valid for HQ" vs absent menu) | Yes (REQ-BMP-002, 004) | SC-BMP-006, 007 |
| C1 Role sees permitted menus | Yes | Yes (REQ-BMP-001, 002, 004) | SC-BMP-001, 002, 006, 007 |
| C2 Direct URL denial | Yes | Partial (REQ-BMP-007, 008) | SC-BMP-008, 009, Q-BMP-004 |
| C3 IDOR | Not applicable (no record IDs observed) | n/a | None |
| C5 Session timeout | Yes | Partial | SC-BMP-009 |
| D1 Back/forward | Yes | No | SC-BMP-011 |
| D2 Deep links | Yes (`/Configuration/BumpbarConfigure`) | Yes | SC-BMP-011 |
| D4 Active nav item | Marginal | No | Not scoped |
| E1-E5 Responsive | Yes | No | Q-BMP-005 |
| F1/F2/F7 Keyboard, labels, headings | Yes | Partial (heading "Bumpbar, Delivery Bumpbar") | SC-BMP-001; rest in test-case design |
| G1/G4 Save persists | Unknown | No | Q-BMP-001 |
| I4 Console errors | Yes | No | Filter known noise (plan §4.5) |
| J1 Terminology ("Bumpbar" vs "Delivery Bumpbar") | Yes | Partial | Q-BMP-002 |

## 5. Ambiguities & Missing Details  ⚠️
| Q-ID | REQ-ID | Question / gap | Why it matters (risk) | Assumption made (if any) | Owner | Status |
|---|---|---|---|---|---|---|
| Q-BMP-001 | REQ-BMP-006 | What fields does Bumpbar Configuration have, are they saved, and what effect do they have on Delivery Bumpbar (Trips, Activity Log, Status Report)? | Without it only page-open tests are possible; saving settings may alter live delivery behaviour | Read-only: open and leave, never save | PO | Partly answered 2027-01-01 (`orders-shipment.md`): **Allow Tender in Shipped Tab** + **Save** offers Tender on Shipped shipments. Other fields and the effect on Delivery Bumpbar reports still open. Observed 2026-12-30: an unsaved edit is discarded without warning |
| Q-BMP-002 | REQ-BMP-001, 003 | Relationship between "Bumpbar Configuration" (heading "Bumpbar, Delivery Bumpbar") and Reports → Delivery Bumpbar, and the Super User list entries "Bumpbar Activity Log*"/"Bumpbar Status Report*" (not yet available) versus the live Delivery Bumpbar reports | Naming/ownership of modules is inconsistent; hard to tell which are in scope | Treat live Configuration page + three reports as the scope | PO | Open |
| Q-BMP-003 | REQ-BMP-001, 003 | Is access per user (user record Menu Roles/Specific Roles) so non_tech_user could lack Bumpbar Configuration? Observed: Configuration identical to tech except Tech Control and R2R Copy Products | RBAC baseline for non_tech | Same access as tech_user | PO | Open |
| Q-BMP-004 | REQ-BMP-007, 008 | Expected behaviour for direct URL to Bumpbar Configuration for sub_retailer_1 and anonymous users (sub_retailer_1 Inventory returns HTTP 500, D1) | C2 expectations undefined; possible repeat of unhandled error | Assert only no 500/stack trace and no data | PO | Answered 2026-12-30 (QA audit): anonymous is redirected to login; sub_retailer_1 gets 200 with "These modules are not activated" and no form (`drift-report-2026-12-30-bmp.md:13,33`) |
| Q-BMP-005 | all | Mobile/tablet usage in scope? (plan Q7); a delivery bumpbar suggests kitchen/dispatch screens | Responsive coverage | Desktop only | PO | Closed 2026-12-21: duplicate of Q-HOME-015 (desktop web application; mobile/tablet not tested) |
| Q-BMP-006 | out-of-scope | Should a Bumpbar queue screen be enabled for a test company? (brief Q2) | Whole operating flow (queue, bump, status) is untested | Out of scope (QA 2026-12-09) | PO | Answered 2026-12-30: the queue screen is live for CWC (`drift-report-2026-12-30-bmp.md:5`); read-only coverage added as REQ-BMP-009 (QA approved) |
| Q-BMP-007 | REQ-BMP-010, 012 | Validation rules: Tracking Number format and uniqueness (field max length is 50); partial or over-tender; zero-total shipment (live code asks for "No charge"); can a tendered invoice be voided? | Only happy path and the empty-tracking gate can be specified. | Happy path plus empty-tracking gate. | PO | Open |
| Q-BMP-008 | REQ-BMP-011 | Does **Allow Tender in Shipped Tab** gate only Bumpbar? Live code shows **Tender** on Pending Shipment Invoices for any untendered Shipped-status shipment regardless. How does a shipment reach Pending Shipment Invoices (**Show Move to Complete**, **Auto Move to Complete**, and the unused "Move to Pending Invoice" label)? | Expected results after completion and after tender. | Setting gates Bumpbar only; observe the status on an approved run. | PO + Dev | Open |
## 6. Out of Scope / Not Testable
- Bumpbar queue actions other than Bump, Complete Shipment and Tender (hold, move, tags, packing list). Bump/Complete/Tender moved into scope 2027-01-01 (REQ-BMP-010..012) as approval-gated state changes.
- Effect of enabling/disabling Bumpbar modules per company — QA banner makes all modules accessible (plan §4.4); not testable until the override is removed.
- Delivery Bumpbar report content (trips, status, activity) — needs Bumpbar usage data; see Reports analysis.
- Bumpbar for `sub_retailer_1` / `sub_retailer_2` (no modules / inactive company).

## 7. Risks & Test Approach Notes
- **Very small testable surface:** the feature is a configuration page, three report entries and Super User list items; do not overstate coverage. Reports portion is owned by the Reports analysis to avoid duplicate tests.
- **Read-only discipline:** Bumpbar Configuration may alter delivery behaviour; tests open and leave only, no save (Q-BMP-001).
- **Per-company scoping:** run the Configuration positive path for CWC users; HQ gets only the "not valid for HQ" check.
- **Naming drift:** "Bumpbar", "Delivery Bumpbar", "Bumpbar Configuration" are used interchangeably; assert exact observed strings only.
- **Locators:** selectors from a live snapshot in Stage 3 (heading text is from plan evidence).
