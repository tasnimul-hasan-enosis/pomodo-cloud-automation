# Pomodo Cloud — Master and Sub-Retailers

> **Derived baseline.** Existing application, no external requirement document. Behaviour observed in QA (`BASE_URL`)
> on 2026-12-09 (read-only) plus QA review notes; revised 2026-12-10 per QA decisions (Q-RTL-014, Q-RTL-015, Q-RTL-016, company selection). Source: `qa/automation-plan.md` §2.3, §4.1, §4.5, §4.8, §7.

## 1. Overview

A Master Retailer (company type **HQ**) owns Sub-Retailers (type **Sub**). Test hierarchy:

| Company | Type | Code | Account | Role key |
|---|---|---|---|---|
| Distribu-HQ | HQ | `dishq` | master | `master_retailer` |
| Evolve | Sub | `diswh` | ends "sub2" | `sub_retailer_1` |
| Distribu-Houston | Sub | `dismn` | ends "sub1" | `sub_retailer_2` |

## 2. Sub-retailer activation and linking (QA decisions 2026-12-09 / 2026-12-10 — **P0**)

Two separate Super User controls exist (QA decision Q-RTL-016, 2026-12-10):

1. **Company activation (Active / Enabled):** a sub-retailer is active only while its **own** Status toggles are on —
   Super User → Company Listing → open the sub-retailer (e.g. Distribu-Houston `/Admin/Details/283`) → **Details** tab →
   **Status** → **Active** and **Enabled** → **Save**. To deactivate it, switch both off and save.
2. A user of an inactive sub-retailer (Active and Enabled off) cannot sign in. The login page shows: *"Your company's
   account is inactive. If you feel this is incorrect, please call tech support."* and stays on the login page. An
   inactive sub-retailer appears in the Super User Company Listing only with **Active?** = Inactive or Both.
3. After the sub-retailer is activated again (Active and Enabled on, saved), its users can sign in.
4. **Linking to the Master Retailer (Sub Retailers):** on the HQ's company page — Distribu-HQ (`/Admin/Details/282`) →
   **Details** tab → right-hand **Sub Retailers** section — the Super User toggles each sub-retailer and clicks
   **Save & Continue** (or **Save**). A linked sub-retailer is listed on the Master Retailer's **Select a Company** with a
   **Select** button. Unlinking (toggle off + save) **only** removes it from the Master Retailer's **Select a Company**:
   the sub-retailer stays **Active** in the Company Listing and its own users can still sign in (expected).
5. The Distribu-HQ portal itself has no link, unlink, enable or disable control (Stage 3, 2026-12-10).
6. **QA baseline since 2026-12-10 (Q-RTL-015):** Distribu-Houston is **active** (Active and Enabled on) and **linked** to
   Distribu-HQ (with Evolve). A `@cascade` (serial-state) test may change either control temporarily and must restore
   the recorded state in a guaranteed `try/finally` / `afterEach`.

## 3. Company selection at sign-in (revised 2026-12-10, QA decision)

1. **Select a Company** (`/Account/SelectRetailer`) is shown only to a **Master Retailer (HQ)** user, and only while at
   least one sub-retailer is linked to that HQ. It lists the HQ and every linked sub-retailer (today `dishq`, `dismn`,
   `diswh`), each with **Select**; **Select** opens **My Pomodo Dashboard** for that company.
2. A Master Retailer with no linked sub-retailer goes straight to **My Pomodo Dashboard**.
3. A sub-retailer user (`sub_retailer_1`, `sub_retailer_2`) signs in straight to **My Pomodo Dashboard** for its own
   company (user menu "Tech Support Evolve" / "Tech Support Distribu-Houston"); no **Select a Company** step.
4. A sub-retailer user must not be able to reach another company through `/Account/SelectRetailer` (security
   requirement; QA 2026-12-10: currently `sub_retailer_1` can select Distribu-HQ and Distribu-Houston there — defect).

## 4. Data scope

1. **Revised 2026-12-10 (QA decision, REQ-RTL-009):** with its sub-retailers linked, the master retailer's **Your Pomodo
   Account Details** (`/Configuration/Locations`) lists all three companies — Distribu-Houston, Distribu-HQ, Evolve
   (Code, Name, Address, City, State, # of Registers) — and nothing outside the Distribu-HQ hierarchy.
2. **Revised 2026-12-10 (QA decision, REQ-RTL-010):** **Location Quantities** (`/Inventory/LocationQuantities`) shows
   "<Company> Qty on Hand / Qty Committed / Qty Available" columns for each linked company (Distribu-Houston, Evolve,
   Distribu-HQ).
3. **Revised 2026-12-10 (QA decision, REQ-RTL-011):** the master's user menu has **Change Location/Company**, which opens
   **Select a Company** to switch between Distribu-HQ and its linked sub-retailers.
4. A sub-retailer must not see another sub-retailer's records (lists, search, direct URL). Testable once Evolve has its
   operational modules (setup prerequisite SETUP-02, QA 2026-12-09) and Distribu-Houston is enabled (P0 flow). Evolve
   creates `QA-AUTO-` records (QA-safe); Distribu-Houston only reads.
5. **R2R Copy Products** (Configuration) offers **Select Retailer to Copy From**, i.e. copying products between related
   retailers (Distribu-HQ and CWC tech user).

## 5. Known state (observed)

1. Evolve (active) had only Home and Support in the navbar on 2026-12-09, before SETUP-02 (its modules are configured
   per company by the Super User); opening `/Inventory/Index` returns HTTP 500 (recorded
   as D1 in the plan; no bug report in this phase).

## 6. Open questions

1. ~~Menu path and control used to enable a sub-retailer~~ Answered 2026-12-10 (Q-RTL-014): Super User **Sub Retailers** toggle on Distribu-HQ's Details tab.
2. ~~Restore rule~~ Answered 2026-12-10 (Q-RTL-015): baseline is active; after a temporary deactivation in `@cascade` the
   toggle is re-selected and saved in a guaranteed cleanup.
3. ~~Should the master see sub-retailer data?~~ Answered 2026-12-10: yes for Account Details and Location Quantities (§4.1, §4.2).
7. ~~Does the **Sub Retailers** toggle change Distribu-Houston's Status/login?~~ Answered 2026-12-10 (Q-RTL-016): no — it only
   links/unlinks for the HQ's Select a Company; activation is the sub-retailer's own Active/Enabled toggles (§2).
4. ~~Which modules should Evolve have for isolation tests?~~ Answered 2026-12-09: operational modules via SETUP-02.
5. Evolve's account number ends "sub2" while it is `sub_retailer_1`; confirm the intended mapping.
6. **Safe data (QA 2026-12-09):** Distribu-HQ (master), Evolve (sub) and Cake & Wedding Cottage (single) are safe for
   `QA-AUTO-` test data creation and cleanup.
