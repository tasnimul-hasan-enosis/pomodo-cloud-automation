# Requirement Analysis — {{FEATURE / DOCUMENT NAME}}

<!--
  TEMPLATE — used by the analyze-requirements skill. Edit freely to match your team's process.
  Keep the section headings and the REQ-ID format (REQ-<AREA>-<NNN>) so traceability keeps working.
-->

| Field | Value |
|---|---|
| Source document(s) | `qa/requirements/...` |
| Analysed on | YYYY-MM-DD |
| Analysed by | Claude (analyze-requirements) — reviewed by: _QA name_ |
| Version / revision of source | |
| Overall readiness | 🟢 Ready / 🟡 Ready with open questions / 🔴 Blocked |

## 1. Summary
_2–4 sentences describing the feature scope in plain language._

## 2. Requirements Inventory
| REQ-ID | Requirement (normalised, testable wording) | Source ref (section/page) | Priority | Roles affected |
|---|---|---|---|---|
| REQ-AREA-001 | | §1.2 | High | All |

## 3. Testable Scenarios
### 3.1 Functional (happy path)
| Scenario ID | REQ-ID(s) | Scenario | Expected outcome |
|---|---|---|---|
| SC-AREA-001 | REQ-AREA-001 | | |

### 3.2 Negative
| Scenario ID | REQ-ID(s) | Scenario | Expected outcome |
|---|---|---|---|

### 3.3 Edge / boundary
| Scenario ID | REQ-ID(s) | Scenario | Expected outcome |
|---|---|---|---|

## 4. Coverage Checklist Cross-Check
_Implicit web behaviours from `checklists/web-app-coverage-checklist.md` that apply to this feature._

| Checklist item | Applies? | Covered by requirement? | Added scenario / question |
|---|---|---|---|
| Form validation — required fields | Yes | Partially (REQ-AREA-002) | SC-AREA-010 |

## 5. Ambiguities & Missing Details  ⚠️
| Q-ID | REQ-ID | Question / gap | Why it matters (risk) | Assumption made (if any) | Owner | Status |
|---|---|---|---|---|---|---|
| Q-001 | REQ-AREA-001 | | | | PO | Open |

## 6. Out of Scope / Not Testable
- _Item — reason_

## 7. Risks & Test Approach Notes
- _e.g. third-party payment sandbox required; data setup needs admin role_
