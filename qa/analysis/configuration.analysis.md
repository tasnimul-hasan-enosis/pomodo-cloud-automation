# Requirement Analysis — Configuration (CFG)

| Field | Value |
|---|---|
| Source document(s) | `qa/requirements/configuration.md` (background: `qa/automation-plan.md` §4.3, §4.4, §4.8, §7) |
| Analysed on | 2026-12-09 |
| Analysed by | Claude (analyze-requirements) — reviewed by: _QA name_ |
| Version / revision of source | Derived baseline (observed in QA on 2026-12-09, read-only); no document version |
| Overall readiness | 🟡 Ready with open questions |

## 1. Summary
Configuration (`/Configuration/Index`, "Pomodo Configuration") groups company settings into collapsible sections
(accordions). The CWC tech user sees nine sections; the CWC non-tech user sees eight (no Tech Control, no R2R Copy
Products), and some items depend on the company (Customer Loyalty and Physical Inventory at CWC; Account Receivable
Options at Distribu-HQ; Bumpbar Configuration is "not valid for HQ"). The brief records the visible structure and a
handful of selected pages; validation rules and save behaviour were not observed. Because saves and imports change shared
QA data, automation is read-only unless a test defines a restore step or a sandbox company exists.

## 2. Requirements Inventory
| REQ-ID | Requirement (normalised, testable wording) | Source ref | Priority | Roles affected |
|---|---|---|---|---|
| REQ-CFG-001 | The Configuration page opens at `/Configuration/Index` with the title "Pomodo Configuration" and shows the settings as collapsible sections. | §1 | P0 | tech_user, non_tech_user (CWC), master_retailer (Distribu-HQ), sub_retailer_1 (Evolve, after SETUP-02) |
| REQ-CFG-002 | Each section can be expanded and collapsed; expanding shows its links. (Default open/closed state and single- vs multi-open: Q-CFG-004.) | §1 | P0 | tech_user, non_tech_user, master_retailer |
| REQ-CFG-003 | Every configuration sub-page repeats the section list on the side so the user can navigate to another section. | §1 | P2 | tech_user, non_tech_user, master_retailer |
| REQ-CFG-004 | Section "Company Control" (CWC tech user) lists: Your Pomodo Account Details (`/Configuration/Locations`), Company Details, Tax Groups, Payment Types & Credit Cards, Accounting. | §1.1 | P1 | tech_user (CWC) |
| REQ-CFG-005 | Section "User Control" lists: Users (`/Configuration/Employees`), Custom Data Employees. | §1.2 | P1 | tech_user (CWC) |
| REQ-CFG-006 | Section "Report & Receipt Control" lists: Receipt Control, Report Control. | §1.3 | P2 | tech_user (CWC) |
| REQ-CFG-007 | Section "Order/Sales Control" lists: Order Custom Data, Order Entry, Auto Process, Cloud POS. | §1.4 | P2 | tech_user (CWC) |
| REQ-CFG-008 | At Cake & Wedding Cottage, section "Customer Control" lists eight links: Customer Custom Data, Additional Contact Custom Roles, Customer Portal, Recurring Billing, Additional Customer Config Options, Account Receivable Options, Customer Wizards, Customer Loyalty (checked 2027-01-01, `tech_user`; revised by QA Lead). Distribu-HQ and Evolve are not assumed to match. | §1.5 | P2 | tech_user (CWC) |
| REQ-CFG-009 | Section "Product & Inventory Control" lists: Products Custom Data, Price Levels, Additional Product Config Options, Markups, Purchase Order Stages, Custom Transfer References, Package Types, Product Low Stock Email Notification, Physical Inventory (CWC), Product Quick Add Config, Unit of Measure, Product Wizards, Discount Pricing, R2R Copy Products (tech users only). | §1.6 | P2 | tech_user (CWC) |
| REQ-CFG-010 | Section "Shipping & Delivery Control" lists: Shipping Configuration, Bumpbar Configuration, Shipping Carriers & Methods. | §1.7 | P2 | tech_user (CWC) |
| REQ-CFG-011 | Section "Pomodo POS Control" lists: POS Registers & Sync Options, POS Register Options, POS Home Screen. | §1.8 | P2 | tech_user (CWC) |
| REQ-CFG-012 | Section "Tech Control" (tech users only) lists: Tech User Config Options, Product Import, Product Pricing Import, Product Markup Import, Vendor Import, Customer Import. | §1.9 | P1 | tech_user (CWC), master_retailer (Distribu-HQ) |
| REQ-CFG-013 | `non_tech_user` (CWC) sees eight sections: the Tech Control section and the R2R Copy Products link are not shown; all other sections and links match the tech user's. | §2.1; plan §4.3 | P0 | non_tech_user (CWC) |
| REQ-CFG-014 | Opening a tech-only route directly as `non_tech_user` (e.g. `/Configuration/TechUserOptions`, `/Configuration/ProductImport`) shows the page layout with the message "This option is not valid for current user." and renders no controls; the session stays valid. | §2.1; plan §4.4 | P1 | non_tech_user (CWC) |
| REQ-CFG-015 | For Distribu-HQ, opening Bumpbar Configuration shows the message "This option is not valid for HQ". | §2.2 | P2 | master_retailer |
| REQ-CFG-016 | Company-dependent items: Customer Loyalty and Physical Inventory appear for CWC; at Cake & Wedding Cottage Account Receivable Options now appears together with Customer Loyalty (2027-01-01, see Q-CFG-014). Account Receivable Options appears in Customer Control at Distribu-HQ instead of Customer Loyalty (as observed earlier, not re-checked). Distribu-HQ's Configuration shows nine sections (Tech Control present). | §1.5, §1.6; plan §4.3 | P2 | tech_user (CWC), master_retailer (Distribu-HQ) |
| REQ-CFG-017 | "Your Pomodo Account Details" has the filters Company Code and Company Name, buttons Search and Reset, a grid with columns Code, Name, Address, City, State, # of Registers, and an "Update Company" dialog. For a single retailer the grid lists only its own company. | §3.1; plan §4.5 | P2 | tech_user (CWC), master_retailer |
| REQ-CFG-018 | "Company Details" (Distribu-HQ) shows a heading with the company name; tabs Contact Info, Data Usage, Time Zone, Barcode Printing; Company Email with "Save Company Email"; Company Name; Company Logo; API Info (API Status, Enabled Endpoints, "View the Partner API documentation"). | §3.2 | P2 | master_retailer |
| REQ-CFG-019 | "Users" lists users and opens a user record (detail owned by the RBAC analysis). From CFG: the link opens `/Configuration/Employees`, which the "User Configuration" Home tile also targets. | §3.3 | P2 | tech_user, non_tech_user, master_retailer |
| REQ-CFG-020 | "Tech User Config Options" shows the sections Gift Card (Generate Pomodo Gift Card Numbers, Import Gift Card Numbers), Enable Tender Surcharge, Enable Tender Surcharges with triPOS, file uploads (Enable Inventory / Customer / User / Purchase Order File Uploads, Storage Tier), Enable Generic Upload, Enable Fintech Upload, API partners (Add Partner), Requisition Printing Group and Printers; each section has "Save & Continue" and "Cancel". | §3.4 | P2 | tech_user (CWC) |
| REQ-CFG-021 | "Product Import" shows First Pass, Second Pass, Update Departments & Categories, Update Weighted Avg. Cost, Import Local File and Cancel. Running an import changes shared data (not automated without a sandbox). | §3.5, §4 | P2 | tech_user (CWC) |
| REQ-CFG-022 | "R2R Copy Products" (tech users only) shows the tabs Copy Products, History, Package Type Mapping; "Select Retailer to Copy From"; product filters; and the options Copy Price, Copy Cost, Copy Product, Use Package Type Mappings. | §3.6 | P2 | tech_user (CWC), master_retailer |
| REQ-CFG-023 | "Customer Loyalty" (CWC) shows the tabs Configuration and Products; fields Points Earned, Reward Name/Points; options Active at POS, Active in Cloud, Round-Down / Round-Up, Allow Multiple Redemptions in One Transaction. | §3.7 | P2 | tech_user (CWC) |
| REQ-CFG-024 | "Account Receivable Options" (Distribu-HQ) shows the tabs Payment Terms, Statements, Other options; "Add Payment Terms"; Days Due After This Date / Invoice Date; Footer on Customer Statement; Show Balance Forward. | §3.8 | P2 | master_retailer |
| REQ-CFG-025 | "Bumpbar Configuration" (CWC) opens with the heading "Bumpbar, Delivery Bumpbar". (Content: see the Bumpbar analysis.) | §3.9 | P2 | tech_user (CWC) |
| REQ-CFG-026 | Saving any configuration changes shared QA data: automated tests may save only when the test case defines a restore step. Imports and tender / credit-card settings are not automated without a sandbox company. | §4.1 | P1 | all roles with Configuration |
| REQ-CFG-027 | (Implicit, checklist A/B series) Configuration forms validate input and give feedback on Save / Cancel. Rules and messages are not specified (Q-CFG-002, Q-CFG-007). | §5.2 | P2 | tech_user, master_retailer |
| REQ-CFG-028 | Additional Product Config Options turns **Kit Feature**, **Assembly Feature** and **Enable Modifier Groups/Shared Bar Codes** on or off and saves them | product-catalogue-features.md §2, §3 | P1 | tech_user |
| REQ-CFG-029 | R2R Copy Products copies selected products (with **Copy Price** / **Copy Cost**) from a source retailer after a **Yes** confirmation | product-catalogue-features.md §1 | P1 | tech_user |
| REQ-CFG-030 | R2R Copy Products **History** lists copy jobs; a job can be cancelled while its status is **Pending** | product-catalogue-features.md §1 | P2 | tech_user |
| REQ-CFG-031 | The volume discount wizard creates quantity tiers for the selected products after a preview and a **Yes** confirmation | product-catalogue-features.md §5 | P1 | tech_user |
| REQ-CFG-032 | The volume discount remove wizard removes volume discounts from the selected products after a preview and a **Yes** confirmation | product-catalogue-features.md §5 | P2 | tech_user |
| REQ-CFG-033 | Receipt Control (Orders) has **Print the Line-item Discount Name on Receipts** and **Print Line-item Dollar Amounts on Receipts**, saved with **Save** | product-catalogue-features.md §5 | P2 | tech_user |

## 3. Testable Scenarios
### 3.1 Functional (happy path)
| Scenario ID | REQ-ID(s) | Scenario | Expected outcome |
|---|---|---|---|
| SC-CFG-001 | REQ-CFG-001 | As `tech_user`, open Configuration from the navbar. | URL `/Configuration/Index`; title "Pomodo Configuration"; sections are listed. |
| SC-CFG-002 | REQ-CFG-001 | As `master_retailer`, open Configuration. | Page opens with the same title; nine sections (including Tech Control). |
| SC-CFG-003 | REQ-CFG-002 | As `tech_user`, expand and collapse each section in turn. | Each section's links become visible on expand and hidden on collapse. |
| SC-CFG-004 | REQ-CFG-003 | Open "Your Pomodo Account Details" and then use the side section list to open another section. | The side list is present on the sub-page and navigates to the chosen section. |
| SC-CFG-005 | REQ-CFG-004 | As `tech_user`, expand Company Control. | Exactly the five links listed in REQ-CFG-004; "Your Pomodo Account Details" targets `/Configuration/Locations`. |
| SC-CFG-006 | REQ-CFG-005 | Expand User Control. | Links Users (`/Configuration/Employees`) and Custom Data Employees. |
| SC-CFG-007 | REQ-CFG-006 | Expand Report & Receipt Control. | Links Receipt Control, Report Control. |
| SC-CFG-008 | REQ-CFG-007 | Expand Order/Sales Control. | Links Order Custom Data, Order Entry, Auto Process, Cloud POS. |
| SC-CFG-009 | REQ-CFG-008, REQ-CFG-016 | Expand Customer Control as `tech_user` (CWC). | The eight links listed in REQ-CFG-008, including Account Receivable Options and Customer Loyalty. |
| SC-CFG-010 | REQ-CFG-009 | Expand Product & Inventory Control as `tech_user`. | The fourteen links listed in REQ-CFG-009 including Physical Inventory and R2R Copy Products. |
| SC-CFG-011 | REQ-CFG-010 | Expand Shipping & Delivery Control. | Links Shipping Configuration, Bumpbar Configuration, Shipping Carriers & Methods. |
| SC-CFG-012 | REQ-CFG-011 | Expand Pomodo POS Control. | Links POS Registers & Sync Options, POS Register Options, POS Home Screen. |
| SC-CFG-013 | REQ-CFG-012 | Expand Tech Control as `tech_user`. | Links Tech User Config Options, Product Import, Product Pricing Import, Product Markup Import, Vendor Import, Customer Import. |
| SC-CFG-014 | REQ-CFG-012, REQ-CFG-016 | Expand Tech Control as `master_retailer`. | The Tech Control section is present (nine sections). |
| SC-CFG-015 | REQ-CFG-013 | As `non_tech_user`, list sections. | Eight sections; Tech Control absent; R2R Copy Products absent in Product & Inventory Control; other links as for `tech_user`. |
| SC-CFG-016 | REQ-CFG-016 | As `master_retailer`, expand Customer Control. | "Account Receivable Options" is listed instead of "Customer Loyalty". |
| SC-CFG-017 | REQ-CFG-004..REQ-CFG-012 | Open every link of every section (read-only open, no save) as `tech_user`. | Each page loads under the layout without an error page (HTTP 500 / stack trace). Implicit smoke. |
| SC-CFG-018 | REQ-CFG-017 | Open "Your Pomodo Account Details"; search by Company Code, by Company Name; click Reset. | The grid shows the user's own company with columns Code, Name, Address, City, State, # of Registers; Reset clears the filters. |
| SC-CFG-019 | REQ-CFG-017 | Open "Update Company" from the grid, then cancel without saving. | A dialog opens and closes with no data change. |
| SC-CFG-020 | REQ-CFG-018 | As `master_retailer`, open Company Details and switch between the four tabs. | Heading shows the company name; tabs Contact Info, Data Usage, Time Zone, Barcode Printing show their content; API Info shows API Status, Enabled Endpoints and the documentation link. |
| SC-CFG-021 | REQ-CFG-018, REQ-CFG-026 | Change Company Email, click "Save Company Email", reload, then restore the original value. | New e-mail persists after reload (G4); original value restored. **Restore required; run only if QA agrees (Q-CFG-001).** |
| SC-CFG-022 | REQ-CFG-019 | Click the Users link and the "User Configuration" Home tile. | Both open `/Configuration/Employees`. |
| SC-CFG-023 | REQ-CFG-020 | Open "Tech User Config Options" as `tech_user` (read-only). | The listed sections and controls are visible, each with "Save & Continue" and "Cancel". |
| SC-CFG-024 | REQ-CFG-021 | Open "Product Import" as `tech_user` (do NOT import). | First Pass, Second Pass, Update Departments & Categories, Update Weighted Avg. Cost, Import Local File, Cancel are visible. |
| SC-CFG-025 | REQ-CFG-022 | Open "R2R Copy Products" as `tech_user` (do NOT copy). | Tabs Copy Products, History, Package Type Mapping and "Select Retailer to Copy From", filters and the four options are visible. |
| SC-CFG-026 | REQ-CFG-023 | Open "Customer Loyalty" as `tech_user` (CWC). | Tabs Configuration and Products; fields and options per REQ-CFG-023 visible. |
| SC-CFG-027 | REQ-CFG-024 | Open "Account Receivable Options" as `master_retailer`. | Tabs Payment Terms, Statements, Other options; the listed controls are visible. |
| SC-CFG-028 | REQ-CFG-025 | Open "Bumpbar Configuration" as `tech_user` (CWC). | Heading "Bumpbar, Delivery Bumpbar". |
| SC-CFG-029 | REQ-CFG-020, REQ-CFG-027 | In Tech User Config Options change a harmless value, click "Cancel". | Behaviour of Cancel (changes discarded, navigation) per Q-CFG-007; no data saved. |
| SC-CFG-030 | REQ-CFG-026 | Define the restore rule for each saving TC (value changed, saved, verified after reload, restored). | Original state restored and verified in the same test (finally/afterEach). |

### 3.2 Negative
| Scenario ID | REQ-ID(s) | Scenario | Expected outcome |
|---|---|---|---|
| SC-CFG-040 | REQ-CFG-013 | As `non_tech_user`, look for the Tech Control section. | Not present. |
| SC-CFG-041 | REQ-CFG-013 | As `non_tech_user`, look for R2R Copy Products in Product & Inventory Control. | Not present. |
| SC-CFG-042 | REQ-CFG-014 | As `non_tech_user`, open `/Configuration/TechUserOptions` directly. | The layout renders with "This option is not valid for current user."; no form controls. |
| SC-CFG-043 | REQ-CFG-014 | As `non_tech_user`, open `/Configuration/ProductImport` directly. | Same message; no First Pass / Second Pass / Import Local File controls. |
| SC-CFG-044 | REQ-CFG-014 | As `non_tech_user`, open the R2R Copy Products route directly. | Expected same denial; route not captured in the brief (Q-CFG-005) so the scenario is blocked until it is. |
| SC-CFG-045 | REQ-CFG-015 | As `master_retailer`, open Bumpbar Configuration. | The message "This option is not valid for HQ" is shown. |
| SC-CFG-046 | REQ-CFG-016 | As `master_retailer`, check Customer Control and Product & Inventory Control. | No Customer Loyalty link; no Physical Inventory link (CWC only). |
| SC-CFG-047 | REQ-CFG-016 | As `tech_user` (CWC), check Customer Control. | "Account Receivable Options" is listed together with "Customer Loyalty" (Q-CFG-014). |
| SC-CFG-048 | REQ-CFG-001 | Unauthenticated, open `/Configuration/Index` directly (C2). | Not shown; redirect to sign-in. |
| SC-CFG-049 | REQ-CFG-001 | As `sub_retailer_1` (Evolve), open `/Configuration/Index` directly. | Evolve has no Configuration in its navbar. Direct-URL behaviour not specified (Q-CFG-009); not asserted. |
| SC-CFG-050 | REQ-CFG-017 | Search "Your Pomodo Account Details" with a Company Code that does not exist. | Empty result. Empty-state wording not specified (Q-CFG-008). |
| SC-CFG-051 | REQ-CFG-017 | Search with special characters / `<script>` text in Company Name (A6). | No script execution; grid shows no match; page stays usable. |
| SC-CFG-052 | REQ-CFG-027 | Clear Company Email and save (sandbox only; A1). | Validation behaviour per Q-CFG-002 (not asserted). |
| SC-CFG-053 | REQ-CFG-027 | Enter an invalid e-mail format in Company Email and save (sandbox only; A2). | Validation behaviour per Q-CFG-002 (not asserted). |
| SC-CFG-054 | REQ-CFG-014 | As `non_tech_user`, check that the navbar and Home tile "User Configuration" still work. | Opens `/Configuration/Employees` (non-tech sees Configuration but not tech-only items). |

### 3.3 Edge / boundary
| Scenario ID | REQ-ID(s) | Scenario | Expected outcome |
|---|---|---|---|
| SC-CFG-060 | REQ-CFG-002 | Refresh and Back/Forward on Configuration after expanding a section (D1, D2). | Page re-renders without error; expanded state per Q-CFG-004. |
| SC-CFG-061 | REQ-CFG-002 | Operate the accordions with the keyboard only (F1). | Sections can be expanded/collapsed with the keyboard; focus visible. Accessible role/state not specified (Q-CFG-010). |
| SC-CFG-062 | REQ-CFG-017 | Whitespace-only and padded values in the Company Code / Name filter (A5). | Whitespace-only treated as empty or no match; padded value behaviour per Q-CFG-008. |
| SC-CFG-063 | REQ-CFG-017 | Case-insensitive and partial Company Name search (G2). | Partial / case-insensitive behaviour not specified (Q-CFG-008); exploratory. |
| SC-CFG-064 | REQ-CFG-020, REQ-CFG-026 | Double-click "Save & Continue" (A8). | Single save; no duplicate effect. **Sandbox company only (Q-CFG-001).** |
| SC-CFG-065 | REQ-CFG-020 | Navigate away from a modified, unsaved Tech User Config Options form (A10). | Unsaved-changes behaviour per Q-CFG-007 (not asserted). |
| SC-CFG-066 | REQ-CFG-001 | Check page titles and heading hierarchy across the sub-pages (F7). | Each sub-page has a meaningful title/heading; the Bumpbar heading "Bumpbar, Delivery Bumpbar" matches. |
| SC-CFG-067 | REQ-CFG-003 | Narrow viewport (768 px / 375 px): side section list and accordions (E1, E3). | Usable without horizontal scroll. Only if mobile is in scope (Q-CFG-011). |
| SC-CFG-068 | REQ-CFG-018 | Company Name / Company Email at maximum length and with Unicode (A3, A6). | Limits and handling per Q-CFG-002; sandbox only. |
| SC-CFG-069 | REQ-CFG-026 | Same configuration form open in two sessions of the same user, both saving (C8). | Last-write behaviour not specified (Q-CFG-012); sandbox only. |
| SC-CFG-070 | REQ-CFG-013 | Permission change by Super User / tech user while a non-tech session is open (permission caching). | Whether the change is applied immediately: deferred to RBAC `@cascade` tests. |
| SC-CFG-071 | REQ-CFG-013 | Link count baseline: count of links shown to `tech_user` vs `non_tech_user`. | Difference is exactly R2R Copy Products plus the six Tech Control links (7 links); total counts per Q-CFG-003. |

## 4. Coverage Checklist Cross-Check
| Checklist item | Applies? | Covered by requirement? | Added scenario / question |
|---|---|---|---|
| A1 Required fields | Yes (all forms) | No | SC-CFG-052; Q-CFG-002 |
| A2 Format validation (e-mail) | Yes | No | SC-CFG-053; Q-CFG-002 |
| A3 Length limits | Yes | No | SC-CFG-068; Q-CFG-002 |
| A4 Numeric boundaries | Yes (Points Earned, Days Due, tender surcharge) | No | Q-CFG-002 (no scenario until rules are known) |
| A5 Whitespace | Yes | No | SC-CFG-062 |
| A6 Special chars / Unicode | Yes | No | SC-CFG-051, SC-CFG-068 |
| A8 Double-submit | Yes | No | SC-CFG-064 (sandbox) |
| A9 Server-side validation errors | Yes | No | Q-CFG-002 |
| A10 Unsaved-changes warning | Yes | No | SC-CFG-065; Q-CFG-007 |
| B1 Empty state | Yes (account search) | No | SC-CFG-050; Q-CFG-008 |
| B2 Loading state | Low | No | Not scheduled |
| B3 Error state | Yes | Partially (REQ-CFG-014/015 messages) | SC-CFG-017 (no 500 pages) |
| B6 Success feedback after save | Yes | No | Q-CFG-007 |
| B7 Disabled vs hidden controls | Yes (tech-only items hidden; HQ message) | Yes (REQ-CFG-013..015) | SC-CFG-040..047 |
| C1 Role sees permitted menus | Yes | Yes (REQ-CFG-013) | SC-CFG-015, SC-CFG-040, SC-CFG-041; matrix in RBAC |
| C2 Direct URL denial | Yes | Yes (REQ-CFG-014) | SC-CFG-042..044, SC-CFG-048; Q-CFG-005, Q-CFG-009 |
| C3 IDOR | Low (Account Details lists own company) | No | Covered in RTL |
| C4/C5 Session | Yes (redirect to sign-in when expired) | No | SC-CFG-048 |
| C8 Concurrent edit | Yes | No | SC-CFG-069; Q-CFG-012 |
| D1 Back/forward | Yes | No | SC-CFG-060 |
| D2 Deep links / refresh | Yes | No | SC-CFG-060 |
| D3 404 page | Yes | No | Covered in HOME (Q-HOME-011) |
| D4 Active nav item | Yes (side list) | No | Q-CFG-010 |
| E1 Responsive | Unknown | No | SC-CFG-067; Q-CFG-011 |
| F1 Keyboard | Yes | No | SC-CFG-061 |
| F2 Labels | Yes (many forms) | No | Checked during `/explore-live-app`; Q-CFG-010 |
| F5 Dialogs (Update Company) | Yes | No | SC-CFG-019 plus focus checks |
| F7 Page titles / headings | Yes | Partially | SC-CFG-066 |
| G1 Create / update reflected | Yes (config saves) | Partially (REQ-CFG-026) | SC-CFG-021, SC-CFG-030 |
| G2 Search | Yes (Account Details) | Partially (REQ-CFG-017) | SC-CFG-018, SC-CFG-063 |
| G4 Persistence after refresh / re-login | Yes | No | SC-CFG-021 |
| H1 Upload | Yes (Company Logo, Import Local File, Import Gift Card Numbers) | No | Not automated (shared data); Q-CFG-001 |
| H2 Export | Not seen on selected pages | — | — |
| I4 Console errors | Yes | No | Known baseline noise (see HOME Risks) |
| J1 Spelling / terminology | Yes | No | "Pomodo" vs "Pomodo POS"; not scheduled |
| J4 Notifications | Yes (Product Low Stock Email Notification) | No | Not scheduled; needs mail sink (Q-CFG-013) |

## 5. Ambiguities & Missing Details
| Q-ID | REQ-ID | Question / gap | Why it matters (risk) | Assumption made (if any) | Owner | Status |
|---|---|---|---|---|---|---|
| Q-CFG-001 | REQ-CFG-026 | Is there a sandbox company where configuration saves, uploads and imports are allowed? Which settings may be changed and restored in CWC / Distribu-HQ? | Saves and imports change shared QA data and can break other suites (tender, credit-card and import settings are high-risk). | Answered: Cake & Wedding Cottage, Distribu-HQ and Evolve are safe for saves with restore and `QA-AUTO-` data with cleanup. Still open: how an import is reverted; tender/credit-card settings stay manual. | PO / DevOps | Partly answered 2026-12-09 |
| Q-CFG-002 | REQ-CFG-027 | Validation rules for configuration forms (required fields, formats, limits, messages)? | A-series validation cannot be asserted; wrong assumptions give false failures. | None; validation scenarios do not assert messages. | PO | Partly answered 2027-01-01: client-side rules and Purchase Order Stage behaviour recorded; candidates CD-14, CD-15. Server rules for Company Details (Company Email, address): Skipped—needs approval (`drift-report-2027-01-01-validation.md`) |
| Q-CFG-003 | REQ-CFG-004..012 | The plan reports 53 links for the tech user (incl. Tech Control and R2R), but the brief lists 46 (5+2+2+4+7+14+3+3+6). Which list is correct, and what is the complete list for Distribu-HQ? | Exact link-list assertions would fail or miss items. | Brief list used as baseline; counts not asserted. | PO / QA | Answered 2026-12-30 (QA audit): 46 links at CWC and 45 at HQ matched live; 53 is not confirmed; CWC has since gained Account Receivable Options (`drift-report-2026-12-11.md:17`, `drift-report-2026-12-29-cfg.md:28`) |
| Q-CFG-004 | REQ-CFG-002 | Which sections are open by default, can several be open at once, and is the expanded state kept after refresh/navigation? | Accordion tests (`accordion` component) depend on the answer. | Not asserted. | PO | Answered 2026-12-30 (QA audit): all sections collapsed on load and reload; several can be open (`configuration.locators.md:233`, `drift-report-2026-12-11.md:15`) |
| Q-CFG-005 | REQ-CFG-014 | What is the direct route of R2R Copy Products and of the other Tech Control pages (Product Pricing Import, Product Markup Import, Vendor Import, Customer Import)? Do all show "This option is not valid for current user." for `non_tech_user`? | Only two routes were verified; the others cannot be tested for denial. | Only TechUserOptions and ProductImport asserted. | QA | Answered 2026-12-30 (QA audit): R2R and Tech Control routes recorded, all with the same denial (`configuration.locators.md:179-181`) |
| Q-CFG-006 | REQ-CFG-013 | Is the Tech/Non-Tech difference controlled per user (user record roles) rather than per tier? `non_tech_user` sees an Inventory Snapshot item that `tech_user` does not. | Visibility baselines might be per named user; changing a user would change the expected result. | Baseline per named user (as observed). | PO | Open |
| Q-CFG-007 | REQ-CFG-027 | What feedback appears after "Save & Continue" / "Save Company Email" (toast, banner, redirect), what exactly does "Cancel" do, and is there an unsaved-changes warning? | B6/A10 and Cancel scenarios (SC-CFG-029, SC-CFG-065) cannot be asserted. | None. | PO | Partly answered 2027-01-01: Cancel and no unsaved-changes warning (2026-12-11); success messages seen on some saves, none on Purchase Order Stage (candidate CD-16). Any clear success message is acceptable. Save Company Email feedback not observed: Skipped—needs approval (`drift-report-2027-01-01-validation.md`) |
| Q-CFG-008 | REQ-CFG-017 | Account Details search: empty-state wording, partial/case-insensitive match, whitespace handling, page size? | G2/B1 expected results. | Not asserted. | PO | Answered 2026-12-30 (QA audit): partial, case-insensitive, trimmed; spaces only = all rows; empty-state row shown; page size not verified (`configuration.locators.md:81-83`) |
| Q-CFG-009 | REQ-CFG-001 | What should happen when a user without Configuration in the navbar (Evolve) opens `/Configuration/Index` directly? | C2 expectation for `sub_retailer_1` (Evolve currently has no modules; suspected defects D1/D6, risk only). | Answered for Evolve: Configuration is enabled by SETUP-02, so the page is expected to open. | PO | Answered 2026-12-09 |
| Q-CFG-010 | REQ-CFG-002, REQ-CFG-003 | Do accordion headers and the side list expose accessible roles/states (button, aria-expanded, current page)? | F1/F2/D4; the Super User Modules tab already shows missing roles (D4 in the plan), so the same pattern is a risk. | None. | Dev | Answered 2026-12-30 (QA audit): accordion headers are buttons with `aria-expanded`; Enter works, Space does not (OBS-022) |
| Q-CFG-011 | all | Is mobile/tablet use in scope? | E-series coverage. | Desktop only. | PO | Closed 2026-12-21: duplicate of Q-HOME-015 (desktop web application; mobile/tablet not tested) |
| Q-CFG-012 | REQ-CFG-026 | What is the behaviour when two sessions edit the same configuration (last write wins, warning)? | C8; concurrent sessions are allowed (HOME). | Not asserted. | PO | Open |
| Q-CFG-013 | REQ-CFG-009 | How can Product Low Stock Email Notification and Customer Portal e-mails be verified (mail sink / mailbox)? | J4 requires a test mailbox. | Not scheduled. | PO / DevOps | Open |
| Q-CFG-014 | REQ-CFG-016 | Are the company differences (Customer Loyalty vs Account Receivable Options, Physical Inventory, Bumpbar) driven by company type (HQ/Single/Sub) or by per-company module enablement? | Decides which company is a valid test target and whether they apply to future companies. | Per company as observed (QA 2026-12-09). | PO | Open |
| Q-CFG-015 | REQ-CFG-022 | R2R Copy Products is "tech users only" in the brief, yet the plan lists it as available at Distribu-HQ too. Confirm for `master_retailer`. | Scope of REQ-CFG-022 for HQ. | Included for both; flagged. | QA | Partly answered 2026-12-11 (page reachable for `master_retailer`) |
| Q-CFG-016 | REQ-CFG-018 | Company Details no longer shows Company Name, Company Logo or API Info (Web Info), yet Tech User Config Options → API refers to "Company Details > Web Info > API Info". Removed, module-gated, or a defect (CFG-D1)? | Decides whether 02-CFG-COM-08 steps are restored. | Only the four tabs are asserted. | PO | Open (raised 2026-12-11) |
| Q-CFG-017 | REQ-CFG-020 | Were the Gift Card and Requisition Printing Group sections of Tech User Config Options intentionally removed (page now has 5 tabs)? | 10-CFG-TEC-03 scope. | Only the five tabs are asserted. | PO | Open (raised 2026-12-11) |
| Q-CFG-018 | REQ-CFG-022 | Which company/source retailer can be used so R2R Copy Products shows its copy options (none is offered at CWC or Distribu-HQ)? | 07-CFG-PIC-03 step 3 and 07-CFG-PIC-04 cannot be completed. | Only the retailer selector is asserted. | PO / QA | Open (raised 2026-12-11) |
| Q-CFG-019 | REQ-CFG-029, 030 | R2R copy job: what do **Copy Price** / **Copy Cost** overwrite, what happens to an item code that already exists, what does **Cancel** undo, and how are copied products removed? | A copy job cannot be tested without a clean-up rule | None; copy TCs stay blocked | PO | Open |
| Q-CFG-020 | REQ-CFG-031, 032 | Volume discount wizard: tier validation (duplicate or descending quantities, discount type and limits), does Remove delete every tier, and can a run be undone? Live label is "Remove Volume Discounts **from** Products", the brief says "for Products". | Bulk price change on many products | Live label is asserted | PO | Open |

## 6. Out of Scope / Not Testable
- Executing any import (Product, Product Pricing, Product Markup, Vendor, Customer, Gift Card numbers) and R2R copy operations — change shared data; not automated without a sandbox (Q-CFG-001).
- Changing Tender Surcharge, triPOS, Payment Types & Credit Cards and Accounting settings — payment-related shared configuration; not automated without a sandbox.
- Saving configuration in general — only with a defined restore step (REQ-CFG-026).
- Users page grid, user record sections and roles — owned by the RBAC analysis.
- Bumpbar Configuration behaviour and Delivery Bumpbar reports — owned by the Bumpbar analysis.
- Company Logo upload and file-upload feature toggles' effect on other modules — shared data / third-party storage; not automated.
- Sections and links not seen for any test company (e.g. items visible at Williamsburg Beverage) — not enabled for test companies (QA 2026-12-09).
- Contents of Configuration pages not opened in discovery (e.g. Tax Groups, Receipt Control, Report Control, Order Entry, Shipping Carriers & Methods, POS pages): only link presence is in scope until they are explored.

## 7. Risks & Test Approach Notes
- **Returns (2027-01-01):** Receipt Control has a **Footer Return** text; its printed effect is unverified (no return record; `qa/requirements/orders-return.md` §5).
- **Shared data:** configuration saves, imports and tender / credit-card settings change shared QA data. Saving tests need a restore step in `finally`/`afterEach` and a sandbox company ideally (Q-CFG-001); imports and tender/credit-card settings are Manual only or sandbox only.
- **Baseline fragility:** the link lists are a snapshot of one day's observation (plan lists 53 links, the brief 46 — Q-CFG-003). Prefer asserting the differences (Tech Control, R2R, Customer Loyalty vs AR Options, Physical Inventory, Bumpbar message) over full link counts, or drive the list from a data file.
- **Company scoping:** CWC (`tech_user`, `non_tech_user`) is the main target; Distribu-HQ (`master_retailer`) for Company Details, Account Receivable Options and the "not valid for HQ" message. Evolve has no Configuration (navbar shows Home and Support only; suspected defects D1/D6 are risks only).
- **Per-user visibility:** the tech/non-tech difference is probably set on the user record. Tests asserting `non_tech_user` visibility depend on that user's roles not being changed by other suites (RBAC cascade tests run serially and restore).
- **Permission caching** is unverified; tests that change permissions and then check the other user must reload/re-login and run in the `serial-state` project.
- **Accessibility:** the accordion widget and the side list may lack roles/state (same pattern as suspected defects D4/D5); locators may need justified CSS fallbacks, to be captured in exploration, not invented.
- **Environment:** the QA certificate issue (`ignoreHTTPSErrors`) and slow pages apply; use event-based waits.
- **Recommended next step:** `/create-test-cases` for `configuration` (groups: 01-CFG-PAG page/accordions, 02-CFG-COM Company Control, 03-CFG-USR User Control, … 09-CFG-TEC Tech Control, plus a visibility group for tech vs non-tech).
