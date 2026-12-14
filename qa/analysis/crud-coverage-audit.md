# CRUD coverage audit — Slices 1–7

Date: 2026-12-14 · Scope: Create / Update / Delete (or deactivate) coverage of Slices 1–6, with a short Slice 7 note.
Policy change (user, 2026-12-14): the QA environment is dedicated, so full CRUD with isolated `QA-AUTO-` data and cleanup is allowed.
Source: read-only audit of `qa/test-cases/`, `qa/analysis/`, `tests/` (the "read-only slice" wording in the Inventory and Customers spec headers was a scope choice, not a QA rule).

## Conventions that already exist (reuse them)

- Prefix `QA-AUTO-<runId or Date.now()>-<suffix>`; safe companies: Cake & Wedding Cottage, Distribu-HQ, Evolve (Distribu-Houston only for the enable/restore flow).
- Cleanup: per-test `afterEach` / `try…finally` that restores and verifies (e.g. `options-global-settings.spec.ts`, `users-and-roles.spec.ts` `pendingRestore`, `houston-state.ts` helpers). No global sweep for stale `QA-AUTO-` records exists yet (promised in the automation plan §2.3) — a candidate follow-up.
- Tests that mutate shared state carry `@cascade` and run in the serial-state phase.
- The UI has no delete for retailer groups; deactivation is the convention.

## Coverage by slice

| Slice | Create | Update | Delete / deactivate | Skipped / not written, and why |
|---|---|---|---|---|
| 1 Super User | Group create covered (05-SU-OPT-02/05); company create only opens the form (03-SU-DET-02) | Modules save + restore covered; retailer status covered; company edit not covered (03-SU-DET-08) | Group deactivate covered in cleanup | 03-SU-DET-05 (Q-SU-009), 03-SU-DET-08, 04-SU-MOD-04 (Q-SU-004), 02-SU-LST-11 (Q-SU-008), 02-SU-LST-19 (Q-SU-007) |
| 2 Multi-retailer | none (isolation tests need a created record) | Activate/deactivate/link with restore covered (01-RTL-ENA-*) | n/a | 01-RTL-ENA-08/10, 02-RTL-HIE-03, 04-RTL-MST-07, 05-RTL-ISO-01..03 (record type undecided; now unblocked by Customers create) |
| 3 Home & Navigation | none in scope | Profile edit deliberately not tested (shared accounts) | none | 05-HOME-VTM-01 (Virtual Terminal Process not pressed) |
| 4 RBAC | Add User not covered (04-RBAC-USR-09, Q-RBAC-014) | User edit + restore covered (04-RBAC-USR-10); module cascade covered | Disable web login / deactivate not covered (04-RBAC-USR-12, Q-RBAC-015) | 05-RBAC-CAS-02..05, 04-RBAC-USR-08/09/11/12 |
| 5 Configuration | no create TCs (Payment Terms etc.) | Toggle save + restore covered (12-CFG-SAV-05); Company Email save not covered (12-CFG-SAV-01, Q-CFG-007) | none | 12-CFG-SAV-03/04/07, 10-CFG-TEC-05 (import, manual only), 07-CFG-PIC-03 |
| 6 Inventory | **none covered** — product, quick add, PO, transfer, buy down, vendor, department, snapshot, physical inventory | **none** (price save 04-INV-PRC-04) | **none** | Every data-changing TC is unwritten, blocked on Q-INV-001/002/009/011/012/013/014/019/025/026; Q-INV-001 is stale — the plan §2.3 already approves `QA-AUTO-` data with teardown |
| 7 Customers | see the Customers results in the run summary | | | |

## Ranked CRUD gaps (value first)

1. 04-RBAC-USR-12, 05-RBAC-CAS-02/04 — disable web login / permission change, restore (reuse `users-and-roles` pattern on the CWC `non_tech_user`).
2. 08-INV-VND-02, 10-INV-DPT-02, 07-INV-BDN-02 — first Inventory create / deactivate / remove flows; mark Q-INV-001 answered.
3. 03-INV-QAD-04/-07, 02-INV-PRD-14/-15 — product create, duplicate, empty (needs Quick Add mapping, Q-INV-025).
4. Customers create/edit/deactivate (done in Slice 7) → then 05-RTL-ISO-01..03 isolation tests.
5. 12-CFG-SAV-01 — Company Email save + restore.
6. 02-SU-LST-11 (needs a page-object way to assign companies to groups), 03-SU-DET-08, 04-SU-MOD-04.
7. 05-INV-PO-03/-02, 06-INV-TRF-03, 04-INV-PRC-04 — need a cleanup decision (cancel vs delete) and a price-change policy first.
8. Not suitable: 10-CFG-TEC-05 import, 11-INV-SNP-03 Email PDF (manual only), 02-SU-LST-19 Reset Cache, 13-INV-PHY-03 (data), profile edit.

## Follow-ups proposed (not done in this pass)

- Re-label the "read-only" headers/callouts of Slice 6 and answer Q-INV-001 / Q-CUS-002 formally, then schedule the Inventory CRUD slice.
- Add a global `QA-AUTO-` sweep (teardown) as planned in the automation plan §2.3.
