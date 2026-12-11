# Pomodo Cloud — Known defects

Defects that automated tests currently expose, recorded so that a red result is not mistaken for a
test problem. **Not bug reports:** per the QA decision of 2026-12-10, no `/triage-failures` run and
no formal bug report (`qa/bugs/`) is produced in this phase. Test assertions stay unchanged; the
affected tests keep failing until the product is fixed.

Status values:
- **Confirmed** — reproduced on more than one occasion (live exploration and/or repeated automated
  runs), with recorded evidence.
- **Needs reproduction** — observed once; must be reproduced before it is treated as confirmed.

| ID | Severity | Area | Summary | Status | Affected test case | Since |
|---|---|---|---|---|---|---|
| D4 / D9 | S3 - Medium | Super User → company → Modules tab | Module items are not keyboard-operable and expose no role or checked state | Confirmed | `04-SU-MOD-06` | 2026-12-09 |
| D11 | S3 - Medium | Super User → company → Modules tab | Double-clicking **Save Modules** sends two save requests (no double-submit guard) | Confirmed (2026-12-10) | `04-SU-MOD-05` | 2026-12-09 |
| D12 | S3 - Medium | Inventory → Location Quantities | First click on **Item Code** / **Description** shows the ascending icon but the rows are not in order (`BUG-005`) | Confirmed (2026-12-11) | `04-RTL-MST-08` | 2026-12-11 |
| D13 | S4 - Low | Super User → Options → Retailer Groups | A search with no match keeps "Click Search to find the matching groups." (`BUG-006`, OBS-009) | Confirmed (2026-12-11) | `05-SU-OPT-06` | 2026-12-09 |
| D14 | S3 - Medium | Inventory → Products, Quick Add, Price Check, Buy Down, Vendors | A search with no match keeps the "click search" text (Vendors: "no vendors in the system yet") (`BUG-007`) | Confirmed (2026-12-11) | `02-INV-PRD-13`, `03-INV-QAD-10`, `04-INV-PRC-08`, `07-INV-BDN-05`, `08-INV-VND-04` | 2026-12-11 |
| D15 | S3 - Medium | Inventory → Purchase Orders | **PO #** sorts as text (0, 1, 10, 100 …); PO # is numeric (`BUG-008`) | Confirmed (2026-12-11) | `05-INV-PO-06` | 2026-12-11 |
| D16 | S2 - High | Inventory → Location Quantities (Distribu-HQ) | Search intermittently fails after ≈25–32 s with "An unexpected error occurred while fetching the location quantities products grid data." (`BUG-DRAFT-009`, INV-D2; kept as a draft, not reproduced on 2026-12-11 14:xx UTC in 3 re-runs and 3 manual searches) | Needs reproduction | `12-INV-LQT-01`, `04-RTL-MST-08`, `04-RTL-MST-09` | 2026-12-10 |

---

## D4 / D9 — Modules tab items are not keyboard-operable and expose no state

- **Where:** `/Admin/Details/<id>` → **Modules** tab (seen on Distribu-HQ, id 282, and Cake & Wedding
  Cottage, id 191), signed in as `super_user`.
- **Expected (REQ-SU-018, `04-SU-MOD-06`):** each module item can be reached with Tab, toggled with
  Space, and exposes a checkbox-like role with a checked/unchecked state.
- **Actual:** items are `<a class="toggle-active">` elements without `href`. They are not in the Tab
  order, Space does nothing, they have no checkbox/switch role, and their state is only the CSS class
  `active` (selected and unselected items both show a check icon).
- **Severity:** S3 - Medium — impaired, workaround exists (mouse users are unaffected; an internal
  admin screen, not a customer-facing flow).
- **Status: Confirmed.** Evidence:
  1. Live exploration 2026-12-09 — accessibility snapshot in
     `qa/exploration/super-user-company-detail.locators.md` (drift report rows D4 and D9,
     `qa/exploration/drift-report-2026-12-09.md`).
  2. Automated run RUN-20261209T104151 — `04-SU-MOD-06` failed on the first attempt and on the
     retry; first error "module item receives keyboard focus". Videos:
     `test-results/features-super-user-module-17b03--expose-their-checked-state-chromium/video.mp4`
     (and `…-chromium-retry1/video.mp4`).
  3. Write-automation verification run 2026-12-09 — same failure.
  4. Two-phase runs RUN-20261209T183911 and RUN-20261209T184924 (2026-12-10) — same failure on both attempts each time.
- **Impact:** accessibility (keyboard and screen-reader users cannot manage modules). Automation is
  not blocked: the page objects read state from the `active` class (documented CSS fallback).
- **Plan reference:** `qa/automation-plan.md` §4.6 (D4).

## D11 — Save Modules has no double-submit guard

- **Where:** `/Admin/Details/191` (Cake & Wedding Cottage) → **Modules** tab, signed in as
  `super_user`.
- **Expected (`04-SU-MOD-05`):** a double-click on **Save Modules** performs one save.
- **Actual:** two `POST /Admin/SaveRetailerModules/191` requests were sent. The
  selection after reload was unchanged (no visible damage, both requests carried the same data).
- **Severity:** S3 - Medium — impaired, workaround exists (click once; the stored data stays correct).
- **Status: Confirmed 2026-12-10.** Seen twice: first in a write-automation verification run on
  2026-12-09, then reproduced in the two-phase runs RUN-20261209T183911 and RUN-20261209T184924 (`serial-state` phase:
  "Expected: 1, Received: 2" on the `POST /Admin/SaveRetailerModules` request count). The request
  count is a soft assertion in `tests/features/super-user/modules-tab.spec.ts`; network note in
  `qa/exploration/super-user-company-detail.locators.md`. Video and trace are under
  `test-results/serial-state/` for that run.
- **Impact:** duplicate writes on a slow network; low risk for an idempotent save, but the same
  pattern elsewhere (orders, payments) would matter.

## D14 / D15 / D16 — Inventory (Slice 6)

- **D14 (`BUG-007`, Severity: S3 - Medium):** after a search with no match, Products, Product Quick Add (first lookup), Price Check/Change and Buy Down keep "Click search to find the matching products." / "Please click the Search button to search."; Vendors shows "There are no vendors in the system yet." (the page also no longer loads on open, OBS-033). Expected: "There are no … matching your search." (REQ-GRID-002). Tests: `02-INV-PRD-13`, `03-INV-QAD-10`, `04-INV-PRC-08`, `07-INV-BDN-05`, `08-INV-VND-04`.
- **D15 (`BUG-008`, Severity: S3 - Medium):** Purchase Orders sorts **PO #** as text (asc 0, 1, 10, 100, 101 …; desc 99, 98 …). PO # is numeric (confirmed 2026-12-11). Test: `05-INV-PO-06`.
- **D16 (`BUG-DRAFT-009`, INV-D2, Severity: S2 - High):** Location Quantities search at Distribu-HQ fails intermittently after ≈25–32 s with an "unexpected error" message. It did not reproduce on 2026-12-11 during verification (re-runs 1/3 passed with no error, 3 manual searches returned 1054 products in ≈20 s), so the draft stays in `qa/bugs/drafts/` (not promoted). Tests: `12-INV-LQT-01`, `04-RTL-MST-08`, `04-RTL-MST-09`.

## Related, not in this list

- D1/D2 (Evolve `/Inventory/Index` HTTP 500 with a detailed error page), D3/D7 (filter labels),
  D5 (Select a Company anchor without `href`), D6 (Evolve navbar) and D10 (direct-URL access for
  `sub_retailer_1`) are recorded in `qa/automation-plan.md` §4.6 and the drift report. No automated
  test currently fails because of them (the affected test cases are skipped or awaiting
  clarification), so they are not listed here yet.
