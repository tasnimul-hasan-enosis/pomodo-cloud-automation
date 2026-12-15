<!--
  TEMPLATE — bug report used by triage-failures, draft-bug-report and finalize-bug-report.
  Everything above the "Internal tracking" marker is REPORTER-FACING: paste it into JIRA as-is.
  Everything below the marker is QA-only and stays in the repo.

  Placeholders are written as [square brackets] so they stay visible in Markdown preview
  (text in angle brackets is treated as an HTML tag and hidden). Replace each one with real values.

  Lifecycle — one self-contained folder per bug (report + ALL evidence together):
    qa/bugs/drafts/<PRIMARY-TC-ID>__BUG-DRAFT-NNN-<module>-<slug>/BUG-DRAFT-NNN.md
      →  qa/bugs/verified/<PRIMARY-TC-ID>__BUG-NNN-<module>-<slug>/BUG-NNN.md
    (e.g. 03-RTL-SEL-13__BUG-001-rtl-retailer-bypass/BUG-001.md: module = lower-case area code, slug = 2-3 words;
     <PRIMARY-TC-ID> = the main linked test case, or NO-TC when there is none. Every other affected TC ID goes
     in "Linked test case / run" below. The folder is created with the draft; BUG-DRAFT-NNN is the next free number.)
  Evidence lives in the same folder, referenced with relative paths (./BUG-ID-1.png):
    BUG-ID-1.png, BUG-ID-2.png …          screenshots
    BUG-ID.mp4                            video (H.264, from npm run videos:convert)
    BUG-ID-request-response.txt           optional: the failing request/response, REDACTED (no cookies, tokens,
                                          passwords or personal data) — a .txt log, never a HAR
    Playwright traces (*trace*.zip) record cookies and logins: never keep one in a bug folder you plan to
    promote — promotion is blocked while one exists (and while a .env secret appears in any .md/.txt file).
  When a draft is verified, the folder is created anew under verified/ and the file prefixes are renamed
  BUG-DRAFT-NNN → BUG-NNN.

  Where values come from:
    Environment / Application URL      → node scripts/print-config.mjs   (ENV_NAME, BASE_URL)
    Browser & Version / OS / Viewport  → node scripts/env-info.mjs       (browser is always Google Chrome —
                                         the Playwright MCP browser used to walk the steps)
    Build / Release Version            → app footer / about page / release notes; if unknown write `Unknown`
                                         — never invent one.

  Writing rules:
    - Bug Title: one plain sentence saying WHAT fails, WHEN/WHERE, and for WHO (role).
        e.g. "Standard user cannot save profile changes after editing the phone number"
    - Steps: step 1 is the application URL; after that, name modules/screens/controls exactly as the UI
      labels them (Sidebar → Orders → row "Order 1001" → "Edit"). Never URL paths, API calls or selectors.
      Include any setup the bug needs that is not guaranteed to exist (e.g. "Create an order with 2 items").
    - Observed / Expected: short, simple sentences. Copy visible labels, messages and counts exactly.
      No spec section numbers, TC-IDs or run IDs (those go in Tracking). Explain technical terms by
      their visible effect. Do not assume eligibility or business rules the requirement does not state.
    - Severity (reporter-facing field, set once, referenced everywhere): pick the highest level whose
      condition is met —
      S1 - Critical: crash, data loss, security exposure, or a core flow blocked with no workaround ·
      S2 - High: a major function is broken and there is no reasonable workaround ·
      S3 - Medium: the function is impaired but a workaround exists ·
      S4 - Low: cosmetic / copy issue, no functional impact.
      Write the Tracking "Severity rationale" line in terms of user impact and workaround — it explains
      the level set above, never repeats it.
    - Confidence Score: use the 4-band rubric in docs/WORKFLOW_GUIDE.md → "Bug confidence scale"
      (95–100% 2+ independent sources/roles + attachments · 80–94% repeated by 1 role + attachments ·
      60–79% single reproduction or partial evidence · <60% unconfirmed, say what is missing) and add a
      one-line justification.
  Remove these guidance comments in real reports; keep the "Internal tracking" marker line.
-->

**Test Environment**
- **Environment:** `Staging` / `QA` / `Production`
- **Application URL:** `https://...`
- **Build / Release Version:** `vX.Y.Z` (or commit hash)
- **Browser & Version:** `Google Chrome [version]`
- **OS / Viewport:** `Windows 11 (1440x900)`

**Bug Title:** [What fails, when/where, for which role — one clear sentence]

**Severity:** [S1 - Critical | S2 - High | S3 - Medium | S4 - Low]

**Steps To Reproduce:**

1. Navigate to [application URL]
2. Login as [role] with valid credentials
3. [Navigate through the UI to the screen, e.g. Sidebar → Orders → open row "Order 1001"]
4. [Set up any prerequisite state that is not guaranteed to exist]
5. [Exact, reproducible action]
6. [Exact, reproducible action]
7. Observe [page/screen]

**Observed Behavior:**

In simple sentences, describe what the app actually shows or does and why the user cannot finish. Copy visible labels and counts exactly from the evidence.

**Expected Behavior:**

In simple sentences, describe what the user should be able to do and the result. Explain any technical term through its visible effect. Do not cite spec section numbers, case IDs or run IDs here; keep them in Tracking. Do not assume an unstated eligibility rule.

**Attachment(s):**

Screenshot(s): `./[BUG-ID]-1.png`

Video(s): `./[BUG-ID].mp4`

Log(s) (optional, redacted): `./[BUG-ID]-request-response.txt`

<!-- For several files, put `Screenshot(s):` alone on its line and list one path per bullet below it:
Screenshot(s):
- `./BUG-ID-1.png`
- `./BUG-ID-2.png`
-->

<!-- Internal tracking (QA only; keep below the reporter-facing format above) -->

Tracking:

- Requirement source: [REQ-ID(s) and source document/section, e.g. REQ-AUTH-003 — qa/requirements/login.md §2.3 | "No written requirement — expected behaviour based on (reason)"]
- Linked test case / run: [primary TC-ID first, then every other affected TC-ID · `tests/...spec.ts:line` · RUN-ID from qa/execution/execution-log.md | "Found during exploration / manual testing"] (the matrix qa/execution/traceability-matrix.md links the bug to every TC ID listed here)
- Environment and build: [ENV_NAME · BASE_URL · build · Google Chrome version · OS/viewport — same values as Test Environment]
- Severity rationale: [why the Severity above fits, in terms of user impact and workaround]
- Confidence Score: [NN%]. [one-line justification per the 4-band rubric in docs/WORKFLOW_GUIDE.md; for <60% state what is missing]
- Steps UI walk-through: [walked verbatim by (role) on (YYYY-MM-DD) | Steps not UI-walked: (reason)]
- Verification status: [Draft | Verified by (QA name) on (YYYY-MM-DD)]
