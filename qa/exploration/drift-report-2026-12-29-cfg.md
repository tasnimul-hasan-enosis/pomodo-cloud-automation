# Drift report — Configuration (CFG), 2026-12-29

Live app: `https://qa.pomodocloud.com` · build Unknown · Google Chrome 159 · 1440x900. Companies used: CWC (tech_user, non_tech_user). Distribu-Houston not used. Read-only unless stated. Test-case proposals: `qa/test-cases/configuration.test-cases.proposed.md`.

| TC/REQ | Expected (doc) | Actual (live) | Classification | Evidence | Proposed action |
|---|---|---|---|---|---|
| REQ-CFG-014 / 07-CFG-PIC-05 | A direct address does not give access to records outside the user's scope | non_tech_user opens `/Configuration/PackageType/100` and `/101`; `PackageTypeData/100` returns RetailerId 57 (CWC is 191); fields are enabled. Save not tested | **Bug** | BUG-DRAFT-024 | New TC 07-CFG-PIC-05 |
| REQ-CFG-027, REQ-GRID-002 / 08-CFG-SDC-04 | Filter text is handled as text or rejected clearly; no stale rows | `<b>x</b>`, `a<b`, `&#1`, `<script>` in **Carrier** and **Package Type** give "An unexpected error occurred..." (HTTP 200, `Success:false`); Package Types keeps the old row. Account Details says "Input is not valid" (02-CFG-COM-06) | **Bug** | BUG-DRAFT-025 | New TC 08-CFG-SDC-04 |
| REQ-CFG-014 / 11-CFG-VIS-09 | Tech-only data is denied to non_tech_user | Page shows the denial, but `POST GetTechUserConfigOptions` answers `Success:true` with all settings flags; `GetApiPartners` is correctly refused | **Bug** | BUG-DRAFT-026 | New TC 11-CFG-VIS-09 |
| REQ-GRID-001 / 02-CFG-COM-10 | Each click flips the order | Payment Types **Type** column: not sorted, identical rows for asc and desc | **Bug** | BUG-DRAFT-027 | New TC 02-CFG-COM-10 |
| REQ-GRID-001 / 09-CFG-POS-02 | Each click flips the order | POS Registers **Sync Active**: descending shows No, Yes, Yes (same as ascending) | **Bug** | BUG-DRAFT-028 | New TC 09-CFG-POS-02 |

## Suspected defects
BUG-DRAFT-024 (S1, 90%), 025 (S4, 90%), 026 (S3, 88%), 027 (S3, 92%), 028 (S3, 92%). No duplicates among verified bugs; BUG-023 is the same input-handling family as 025 on a different screen.

## Additional checks (second pass, 2026-12-29)

| TC/REQ | Expected (doc) | Actual (live) | Classification | Evidence | Proposed action |
|---|---|---|---|---|---|
| REQ-CFG-014 / 02-CFG-COM-11 | Records of other companies / unknown IDs are not returned | `GetTaxGroup/{id}` and `GetCustomField` for unknown or foreign-range IDs return no entity (`Success:false`); own records carry RetailerId 191. `PurchaseOrderStageData/100` returned RetailerId 39 as tech_user (another company) | **Match** (Tax Group, Custom Field); **Bug** (PO stage, same root cause as BUG-DRAFT-024) | live responses | Added to BUG-DRAFT-024; new TC 02-CFG-COM-11 |
| REQ-CFG-027 / 07-CFG-PIC-06, 08-CFG-SDC-05 | Required names are validated with feedback | Shipping Carrier and Tax Group: empty Save does nothing and shows no message. Purchase Order Stage and Transfer Reference: empty Save sends the save request without a name (blocked, server rule unverified). Custom Field: empty Name/Type sent | **Observation** / needs PO answer (Q-CFG-002) | live requests | Blocked TCs |
| REQ-CFG-014 | Non-existing detail IDs handled | PackageType/abc, -1, 999999999, PurchaseOrderStage/abc, TransferStage/abc show a blank editable form with no message; others show a toast. No server error pages; `/DoesNotExist` 404 shows the default ASP.NET page (OBS-043) | **Observation** | live | OBS |

## Triage addition (RUN-20261229T053500)

| TC/REQ | Expected (doc) | Actual (live) | Classification | Evidence | Proposed action |
|---|---|---|---|---|---|
| 06-CFG-CCT-01 / REQ-CFG-008, REQ-CFG-016 | CWC Customer Control lists 7 links; no Account Receivable Options | 8 links: Account Receivable Options is listed as well as Customer Loyalty; the AR page opens (tabs Payment Terms, Statements, Other options; empty grid). Matched the doc on 2026-12-11 | Requirement drift (possibly a per-company module setting, Q-CFG-014) | `screenshots/2026-12-29-cfg-cwc-customer-control-ar.png` | PO/QA to confirm; if intended, revise REQ-CFG-016, SC-CFG-047 and 06-CFG-CCT-01 via /sync-test-cases; if not, restore the CWC setting |
