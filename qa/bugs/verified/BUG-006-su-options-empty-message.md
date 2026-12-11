**Test Environment**
- **Environment:** `QA`
- **Application URL:** `https://qa.pomodocloud.com`
- **Build / Release Version:** `1.0.7.1` (footer of the start page, checked 2026-12-11)
- **Browser & Version:** `Google Chrome 159.0.8154.59`
- **OS / Viewport:** `Windows 11 (build 10.0.26100) (1440x900)`

**Bug Title:** Super User searching Retailer Groups with no matching group still sees "Click Search to find the matching groups." instead of a no-results message

**Severity:** S4 - Low

**Steps To Reproduce:**

1. Navigate to https://qa.pomodocloud.com
2. Click **Login**, sign in as the Super User with valid credentials and click **Log in**
3. Open **Options** and stay on the **Retailer Groups** tab
4. Type "zzzz-no-such" in **Group Name** and keep **Active?** on "Active"
5. Click **Search**
6. Observe the **Groups** grid

**Observed Behavior:**

The grid has no rows and shows the same text as before the search: "Click Search to find the matching groups." The text asks the user to click **Search**, which was just done. The user cannot tell whether the search ran or found nothing. The result is the same when **Active?** is set to "Both".

**Expected Behavior:**

After a search with no match, the grid says that no group matches. For example: "There are no groups matching your search." The text for the other grids with a search is similar, such as Payment Terms: "There are no Payment Terms matching your search."

**Attachment(s):**

Screenshot(s): `qa/bugs/attachments/BUG-006/BUG-006-1.png`, `qa/bugs/attachments/BUG-006/BUG-006-2.png` ("Active"), `qa/bugs/attachments/BUG-006/BUG-006-3.png` ("Both")

Video(s): `qa/bugs/attachments/BUG-006/BUG-006.mp4`

<!-- Internal tracking (QA only; keep below the reporter-facing format above) -->

Tracking:

- Requirement source: REQ-GRID-002 (a, b: an empty grid shows an informational message that reflects the reason) — qa/standards/grid-standards.md; grid GRID-SU-05. Related REQ-SU-023 (Options, Retailer Groups). Also logged as OBS-009 (qa/observations/observations-log.md), which this report supersedes as a defect. No product document gives the exact wording; the example text is the team's expected wording from the standard.
- Linked test case / run: 05-SU-OPT-06 · `tests/features/super-user/options-global-settings.spec.ts:108` (project serial-state, tag @cascade) · verify run 2026-12-11 (failed; the cell "There are no groups matching your search." never appears) · re-verify RUN-20261211T112254 on 2026-12-11: 3/3 failed, same assertion, no retries · trace `qa/bugs/attachments/BUG-006/BUG-006-trace.zip`. Reproduced on Active and Both in the 2026-12-11 audit, and earlier on 2026-12-09 (OBS-009).
- Environment and build: qa · https://qa.pomodocloud.com · 1.0.7.1 · Google Chrome 159.0.8154.59 · Windows 11 (build 10.0.26100), 1440x900.
- Severity rationale: copy/usability only; no data or flow is affected.
- Confidence Score: 85%. Re-run 3/3 and UI-walked (Active and Both; the search request returns 200 and the grid text stays the same); expected behaviour comes from the team grid standard REQ-GRID-002-b, which allows situations to share a message, and no product document gives the wording.
- Steps UI walk-through: walked verbatim by Super User on 2026-12-11 (Playwright MCP). Only change: the filter label is shown as **Active?** (its accessible name is "Active? Enabled?"). After **Search** the Groups grid shows one row with the text "Click Search to find the matching groups." for both "Active" and "Both".
- Verification status: Verified by S M Tasnimul Hasan on 2026-12-11
- Promoted from: BUG-DRAFT-006 on 2026-12-11 → BUG-006
