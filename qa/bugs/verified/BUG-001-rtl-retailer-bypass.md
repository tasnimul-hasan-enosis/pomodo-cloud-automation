**Test Environment**
- **Environment:** `QA`
- **Application URL:** `https://qa.pomodocloud.com`
- **Build / Release Version:** `1.0.7.1` (footer "Version: 1.0.7.1" on the signed-out Welcome page)
- **Browser & Version:** `Google Chrome 158.0.8127.108`
- **OS / Viewport:** `Windows 11 (build 10.0.26100) (1440x900)`

**Bug Title:** Sub-retailer user (Evolve) is offered other companies (Distribu-HQ and Distribu-Houston) with Select buttons when opening the Select a Company page directly

**Severity:** S1 - Critical

**Steps To Reproduce:**

1. Navigate to https://qa.pomodocloud.com
2. Click **Login** and sign in as the Evolve sub-retailer tech user (Tech Support Evolve) with valid credentials, then click **Log in**
3. Observe that **My Pomodo Dashboard** opens directly with the user menu "Tech Support Evolve" (no **Select a Company** step)
4. In the browser address bar, open https://qa.pomodocloud.com/Account/SelectRetailer (the page has no menu entry for this user, so it can only be reached by its address)
5. Observe the page that opens (browser tab title "Select a Company") and its company grid

**Observed Behavior:**

The **Select a Company** page opens for the Evolve user. The grid (columns "Code" and "Name") lists three companies,
each with a **Select** button: "dishq — Distribu-HQ", "dismn — Distribu-Houston" and "diswh — Evolve" (marked
"Current Selection"). The navbar shows Home, Reports, Customers, Inventory, Orders, Configuration, Support and the user
menu "Tech Support Evolve". A sub-retailer user is offered the Master Retailer's company and another sub-retailer's
company and can choose them with **Select**. Distribu-Houston appears only while it is linked to Distribu-HQ as a
sub-retailer; Distribu-HQ was listed in every check.

**Expected Behavior:**

A sub-retailer user sees only its own company. Opening the Select a Company page directly must not list or allow
selecting any other company (Distribu-HQ or Distribu-Houston): the page is denied, the user is sent back to the
dashboard, or only Evolve is listed. The session stays on Evolve.

**Attachment(s):**

Screenshot(s):
- `qa/bugs/attachments/BUG-001/BUG-001-1.png`
- `qa/bugs/attachments/BUG-001/BUG-001-2.png`
- `qa/bugs/attachments/BUG-001/BUG-001-3.png` (2026-12-10 verification: three companies listed)

Video(s): `qa/bugs/attachments/BUG-001/BUG-001.mp4`

<!-- Internal tracking (QA only; keep below the reporter-facing format above) -->

Tracking:

- Requirement source: REQ-RTL-016 (P0, security) — qa/requirements/multi-retailer.md §3.4; qa/analysis/multi-retailer.analysis.md. Also REQ-RTL-012 (sub-retailer isolation) via TC 03-RTL-SEL-13.
- Linked test case / run: 03-RTL-SEL-13 · `tests/features/multi-retailer/company-selection.spec.ts:187` (test "03-RTL-SEL-13: Sub-Retailer cannot reach other companies through /Account/SelectRetailer", tag @security, annotation `bug: BUG-001`; asserts the requirement and stays failing until fixed) · found during triage of RUN-20261210T074841 (QA report 2026-12-10), confirmed via Playwright MCP 2026-12-10 ~08:53 UTC · verify-run 2026-12-10: failed 3/3 ("Expected: 0, Received: 1" rows for dishq); re-verified by finalize-bug-report 2026-12-10: failed 3/3 again, same assertion (two earlier attempts aborted in auth setup with trace-file ENOENT caused by a concurrent verify-run sharing test-results/, environment only) · trace `qa/bugs/attachments/BUG-001/BUG-001-trace.zip` (local only, git-ignored: traces record network traffic such as cookies).
- Environment and build: qa · https://qa.pomodocloud.com · 1.0.7.1 · Google Chrome 158.0.8127.108 · Windows 11 (build 10.0.26100), 1440x900.
- Severity rationale (security; QA requested severity high): a sub-retailer user is offered the Master Retailer's company (and, while linked, a sibling sub-retailer) from a page it should not reach; if **Select** works, it would expose another company's data across the tenant boundary. Impact of clicking **Select** was deliberately not exercised (QA instruction: read-only).
- Confidence Score: 92%. Re-run 3/3 and steps UI-walked verbatim on 2026-12-10; expected behaviour explicit in REQ-RTL-016. The defect as reported (other companies offered with **Select**) is fully proven; the effect of clicking **Select** was not exercised (read-only), so data exposure beyond the offer is not claimed.
- Steps UI walk-through: walked verbatim by sub_retailer_1 on 2026-12-10 (steps 1-5, read-only; **Select** on another company was not clicked per QA instruction). Steps 2, 4 and 5 were clarified (Log in button, why the address is typed, page has no visible heading; the tab title is "Select a Company").
- Verification status: Verified by S M Tasnimul Hasan on 2026-12-10
- Promoted from: BUG-DRAFT-001 on 2026-12-10 → BUG-001
- Live observation 2026-12-10 08:53 UTC: Distribu-Houston was not listed because it was at that moment not selected in Distribu-HQ's Super User **Sub Retailers** (Distribu-HQ was still listed). QA observed both Distribu-HQ and Distribu-Houston earlier the same day. Verification walk 2026-12-10 ~10:28 UTC: all three rows were listed (dishq Distribu-HQ, dismn Distribu-Houston, diswh Evolve "Current Selection"), each with **Select**; screenshot BUG-001-3.png.
