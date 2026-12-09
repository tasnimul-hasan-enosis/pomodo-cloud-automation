<!--
  TEMPLATE — triage section appended under a run in qa/execution/execution-log.md
  by the triage-failures skill. (The run header itself is written automatically
  by src/reporters/execution-log.reporter.ts.)

  Classification:
    PRODUCT_DEFECT   — app behaves contrary to requirement → draft bug
    SELECTOR_BROKEN  — locator no longer matches (UI changed, behaviour fine) → self-heal
    FLAKY_TIMING     — race / wait issue, passes on retry → self-heal (web-first waits)
    TEST_DATA        — data/environment precondition missing → fix data / setup
    ENVIRONMENT      — app down, 5xx, network, auth expired → re-run later, no bug
    REQUIREMENT_DRIFT— app intentionally differs from TC → sync-test-cases
-->

### Triage — {{RUN-ID}} ({{YYYY-MM-DD}})

| Test | TC-ID | Classification | Evidence | Action taken | Result |
|---|---|---|---|---|---|
| `tests/...spec.ts:NN` | 01-AREA-SUB-01 | SELECTOR_BROKEN | MCP snapshot: button renamed "Save" → "Save changes" | Updated `src/pages/x.page.ts` locator | ✅ passes 3/3 |
| `tests/...spec.ts:NN` | 01-AREA-SUB-02 | PRODUCT_DEFECT | Fails 3/3, reproduced via MCP | Drafted `BUG-DRAFT-004` | ⏳ awaiting verification |

**Self-heal changes:** {{files + one-line diff summary each}}
**Follow-ups:** {{items}}
