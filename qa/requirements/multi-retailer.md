# Pomodo Cloud — Master and Sub-Retailers

> **Derived baseline.** Existing application, no external requirement document. Behaviour observed in QA (`BASE_URL`)
> on 2026-12-09 (read-only) plus QA review notes. Source: `qa/automation-plan.md` §2.3, §4.1, §4.5, §4.8, §7.

## 1. Overview

A Master Retailer (company type **HQ**) owns Sub-Retailers (type **Sub**). Test hierarchy:

| Company | Type | Code | Account | Role key |
|---|---|---|---|---|
| Distribu-HQ | HQ | `dishq` | master | `master_retailer` |
| Evolve | Sub | `diswh` | ends "sub2" | `sub_retailer_1` |
| Distribu-Houston | Sub | `dismn` | ends "sub1" | `sub_retailer_2` |

## 2. Sub-retailer activation (QA decision 2026-12-09 — **P0**)

1. Sub-retailers are **inactive by default** until the Master Retailer (Distribu-HQ) enables them.
2. A user of an inactive sub-retailer cannot sign in. The login page shows: *"Your company's account is inactive. If
   you feel this is incorrect, please call tech support."* and stays on the login page.
3. After the Master Retailer enables the sub-retailer, its users can sign in.
4. The place in Distribu-HQ where a sub-retailer is enabled was not found during read-only exploration. **QA
   2026-12-09:** the enable and disable controls are located in Distribu-HQ during Stage 3 live exploration.
5. In the Super User portal, an inactive sub-retailer only appears in the Company Listing with **Active?** = Inactive or Both.

## 3. Company selection at sign-in

1. A sub-retailer user is taken to **Select a Company** (`/Account/SelectRetailer`) after sign-in. The grid shows Code
   and Name (e.g. `diswh` / Evolve) with a **Select** action per row.
2. Choosing **Select** opens the dashboard (**My Pomodo Dashboard**) for that company; the user menu shows
   "Tech Support Evolve".
3. While on Select a Company, the navbar shows only Home, Support and the user menu ("Tech Support Select a Company").
4. The master retailer user goes straight to the dashboard (no company selection observed).

## 4. Data scope

1. The master retailer sees its own company data. **Your Pomodo Account Details** (`/Configuration/Locations`) lists
   only Distribu-HQ (Code, Name, Address, City, State, # of Registers).
2. **Location Quantities** (`/Inventory/LocationQuantities`, Distribu-HQ only) shows quantity columns per location;
   only "Distribu-HQ Qty on Hand / Qty Committed" columns were present.
3. No in-app retailer switcher exists in the master's UI.
4. A sub-retailer must not see another sub-retailer's records (lists, search, direct URL). Testable once Evolve has its
   operational modules (setup prerequisite SETUP-02, QA 2026-12-09) and Distribu-Houston is enabled (P0 flow). Evolve
   creates `QA-AUTO-` records (QA-safe); Distribu-Houston only reads.
5. **R2R Copy Products** (Configuration) offers **Select Retailer to Copy From**, i.e. copying products between related
   retailers (Distribu-HQ and CWC tech user).

## 5. Known state (observed)

1. Evolve (active) has only Home and Support in the navbar; opening `/Inventory/Index` returns HTTP 500 (recorded
   as D1 in the plan; no bug report in this phase).

## 6. Open questions

1. Menu path and control used by the Master Retailer to enable a sub-retailer — to be located in Stage 3 (QA 2026-12-09).
2. Restore rule: Distribu-Houston is disabled again after the activation test with the Distribu-HQ disable control —
   control to be located in Stage 3 (QA 2026-12-09).
3. Should the master see sub-retailer data (e.g. per-location quantities) once subs are active?
4. ~~Which modules should Evolve have for isolation tests?~~ Answered 2026-12-09: operational modules via SETUP-02.
5. Evolve's account number ends "sub2" while it is `sub_retailer_1`; confirm the intended mapping.
6. **Safe data (QA 2026-12-09):** Distribu-HQ (master), Evolve (sub) and Cake & Wedding Cottage (single) are safe for
   `QA-AUTO-` test data creation and cleanup.
