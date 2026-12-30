**Test Environment**
- **Environment:** `QA`
- **Application URL:** `https://qa.pomodocloud.com`
- **Build / Release Version:** `Unknown`
- **Browser & Version:** `Google Chrome 159.0.8154.113`
- **OS / Viewport:** `Windows 11 (1440x900)`

**Bug Title:** Inventory Snapshot ignores letters typed in the "BatchId" filter and lists every snapshot

**Severity:** S3 - Medium

**Steps To Reproduce:**

1. Navigate to https://qa.pomodocloud.com
2. Login as a Company Admin with valid credentials and select Distribu-HQ
3. Open Inventory → Inventory Snapshot
4. Type "abc" in "BatchId"
5. Click "Search"
6. Observe the list

**Observed Behavior:**

The list shows all snapshots ("Showing 1 - 10 of 114"), as if no filter was entered. No message says the value is not valid. "abc" stays in the box. A single-company account also gets its full list ("Showing 1 - 10 of 53").

**Expected Behavior:**

The user is told that "BatchId" takes numbers only, or the list shows no matches.

**Attachment(s):**

Screenshot(s): `./BUG-DRAFT-045-1.png`

Video(s): `./BUG-DRAFT-045.mp4`

<!-- Internal tracking (QA only; keep below the reporter-facing format above) -->

Tracking:

- Requirement source: No written requirement — a filter must not be silently dropped. Proposed standard B6 (pm-questions row 89). Related: BUG-016 (similar handling on another number filter).
- Linked test case / run: NO-TC · Found during the 2026-12-30 consistency audit (A3)
- Environment and build: QA · https://qa.pomodocloud.com · Unknown · Google Chrome 159.0.8154.113 · Windows 11 1440x900
- Severity rationale: the user may believe the full list matches what was typed; retyping a number is a workaround.
- Confidence Score: 95%. Two roles on 2026-12-30: `master_retailer` (2/2) and `tech_user` (1/1); screenshot and MP4.
- Steps UI walk-through: walked by `master_retailer` on 2026-12-30. "999999999" correctly shows "There are no Inventory Snapshots using your search."
- Verification status: Draft
