# Requirement Analysis — Pomodo Cloud Support

| Field | Value |
|---|---|
| Source document(s) | `qa/requirements/support.md` (derived baseline; background `qa/automation-plan.md` §4.3, §4.5) |
| Analysed on | 2026-12-09 |
| Analysed by | Claude (analyze-requirements) — reviewed by: _QA name_ |
| Version / revision of source | Derived baseline from read-only live exploration 2026-12-09 (no external version) |
| Overall readiness | 🟡 Ready with open questions |

## 1. Summary
Support has no in-app pages for retailers. Every retailer user sees a **Support** navbar link (also on the Select a
Company screen) that opens the external Pomodo resources site (Google Sites "pomodo-resources"), and the sign-in page
has **Need help? Contact support**, linking to the external Pomodo Software support page. The Super User Modules list
shows seven Support items, all "not yet available" (`*`). Testing is limited to link presence, destination and safe
external-link behaviour; external site content is not tested.

## 2. Requirements Inventory
Priority: P0 = release-blocking smoke, P1 = core flow, P2 = secondary, P3 = low.
Company scope: all retailer test companies (CWC for tech_user/non_tech_user, Distribu-HQ for master_retailer, Evolve for sub_retailer_1).

| REQ-ID | Requirement (normalised, testable wording) | Source ref | Priority | Roles affected |
|---|---|---|---|---|
| REQ-SPT-001 | After login, the navbar shows **Support** for tech_user, non_tech_user, master_retailer and sub_retailer_1 | §1.1, plan §4.3 | P0 | tech_user, non_tech_user, master_retailer, sub_retailer_1 |
| REQ-SPT-002 | The **Support** link is also present on the Select a Company screen (`/Account/SelectRetailer`) | §1.1 | P1 | sub_retailer_1 |
| REQ-SPT-003 | Clicking **Support** opens the external Pomodo resources site (Google Sites "pomodo-resources"), outside Pomodo Cloud; whether in the same or a new tab is undefined (Q-SPT-001) | §1.2, §2.1 | P0 | tech_user, non_tech_user, master_retailer, sub_retailer_1 |
| REQ-SPT-004 | The sign-in page shows **Need help? Contact support**, which links to the Pomodo Software support page (external) | §1.3 | P1 | anonymous |
| REQ-SPT-005 | Opening the Support link does not end or alter the user's Pomodo Cloud session: after returning to the app the user is still signed in (implicit) | checklist C5, D5 | P2 | tech_user, non_tech_user, master_retailer |
| REQ-SPT-006 | The external Support links open safely (`rel="noopener"`/`noreferrer` if a new tab is used) and carry no credentials or session data in the URL | checklist D5, C7 | P2 | all |
| REQ-SPT-007 | Super User company Modules tab, Support section lists Feedback*, Remote Support*, Generate User Manual*, Release Notes*, About*, Report Explanations*, Virtual Terminal* (`*` = not yet available) | §1.4 | P3 | super_user |
| REQ-SPT-008 | No in-app Support page (Feedback, About, Release Notes, Remote Support) is reachable in the retailer UI (all "not yet available") | §1.4, §2.2 | P3 | all retailer roles |

## 3. Testable Scenarios
### 3.1 Functional (happy path)
| Scenario ID | REQ-ID(s) | Scenario | Expected outcome |
|---|---|---|---|
| SC-SPT-001 | REQ-SPT-001 | Log in as each of tech_user, non_tech_user, master_retailer, sub_retailer_1 and inspect the navbar | **Support** is visible for all four |
| SC-SPT-002 | REQ-SPT-002 | sub_retailer_1: at Select a Company screen inspect navbar | **Support** visible |
| SC-SPT-003 | REQ-SPT-003 | Click **Support** (capture new page or same-tab navigation) | Browser reaches the Google Sites "pomodo-resources" URL, outside the Pomodo host |
| SC-SPT-004 | REQ-SPT-004 | Open login page (unauthenticated) and read **Need help? Contact support** | Link visible; its href points to the Pomodo Software support page (external host) |
| SC-SPT-005 | REQ-SPT-004 | Click **Contact support** on the login page | External support page opens (content not asserted) |
| SC-SPT-006 | REQ-SPT-005 | Click Support, return to the app tab / Back | User is still signed in and the app page loads |
| SC-SPT-007 | REQ-SPT-007 | super_user: open company Modules tab, Support section | The 7 items are listed, each marked `*` not yet available (presence only) |

### 3.2 Negative
| Scenario ID | REQ-ID(s) | Scenario | Expected outcome |
|---|---|---|---|
| SC-SPT-008 | REQ-SPT-008 | Open `/Support`-style in-app URLs guessed from the Super User list (e.g. Feedback, Release Notes, About) | Not reachable; no unhandled 500 (exact outcome per Q-SPT-002) |
| SC-SPT-009 | REQ-SPT-003 | External site unreachable (route abort) | App stays usable; no app error |
| SC-SPT-010 | REQ-SPT-001 | super_user navbar check | No Support link expected (observed navbar: Home, Options, Global Settings); confirm in Q-SPT-004 |

### 3.3 Edge / boundary
| Scenario ID | REQ-ID(s) | Scenario | Expected outcome |
|---|---|---|---|
| SC-SPT-011 | REQ-SPT-006 | Inspect Support and Contact support anchors | `target`/`rel` per Q-SPT-001; `rel` includes noopener when `target=_blank`; no query string carrying session data |
| SC-SPT-012 | REQ-SPT-003 | Click Support with middle-click / Ctrl+Click | Opens a new tab at the same external URL (anchor has a real href) |
| SC-SPT-013 | REQ-SPT-001 | Keyboard: Tab to Support and press Enter | Focus visible; activates the link |
| SC-SPT-014 | REQ-SPT-001 | Narrow viewport (≈375px) | Support reachable via collapsed menu (if mobile in scope, Q-SPT-003) |
| SC-SPT-015 | REQ-SPT-003 | Support clicked on an idle/inactive session (Inactivity Warning modal visible) | Modal behaviour not broken; link behaviour per app |

## 4. Coverage Checklist Cross-Check
| Checklist item | Applies? | Covered by requirement? | Added scenario / question |
|---|---|---|---|
| A1-A10 Form validation | No (no forms) | n/a | None |
| B1-B7 UI states | Marginal | No | SC-SPT-009 (external unreachable) |
| C1 Role sees permitted menus | Yes | Yes (REQ-SPT-001) | SC-SPT-001, 010 |
| C2 Direct URL denial | Marginal (no in-app pages) | Partial (REQ-SPT-008) | SC-SPT-008, Q-SPT-002 |
| C5 Session timeout | Yes (return from external site) | Partial (REQ-SPT-005) | SC-SPT-006, 015 |
| C7 Sensitive data not in URLs | Yes | Yes (REQ-SPT-006) | SC-SPT-011 |
| D1 Back/forward | Yes | Partial | SC-SPT-006 |
| D5 External links safe | Yes | Yes (REQ-SPT-006) | SC-SPT-011, 012, Q-SPT-001 |
| E1-E5 Responsive / cross-browser | Yes | No | SC-SPT-014, Q-SPT-003 |
| F1 Keyboard | Yes | No | SC-SPT-013 |
| F7 Page titles | Marginal (external) | No | Not asserted (external content) |
| I3 Offline | Marginal | No | SC-SPT-009 |
| I4 Console errors | Yes | No | Filter known noise (plan §4.5) |
| J3 Legal links (privacy/terms) | Marginal | No | Not specified; only Contact support documented |

## 5. Ambiguities & Missing Details  ⚠️
| Q-ID | REQ-ID | Question / gap | Why it matters (risk) | Assumption made (if any) | Owner | Status |
|---|---|---|---|---|---|---|
| Q-SPT-001 | REQ-SPT-003, 006 | Should Support (navbar and login link) open in a new tab or the same tab? Which exact URLs are expected (stable href)? | Same-tab navigation leaves the app and can lose unsaved work; test must handle the right page/context and assert `rel` | Detect behaviour in exploration; assert only external host, not full content | PO | Open |
| Q-SPT-002 | REQ-SPT-008 | Are in-app Support pages (Feedback, About, Release Notes, Remote Support, Generate User Manual, Report Explanations) planned, and what should a direct URL do until then? | No expected outcome for forbidden/missing pages | Not reachable; no assertion on message | PO | Open |
| Q-SPT-003 | all | Mobile/tablet usage in scope (plan Q7)? | Responsive scenario scope | Desktop only | PO | Open |
| Q-SPT-004 | REQ-SPT-001, 007 | Does the Super User portal have a Support link? (Observed navbar: Home, Options, Global Settings.) Is Virtual Terminal* (listed under Support) related to the CWC "Virtual Terminal" navbar item? | Navbar baseline and module naming | No Support link for super_user | PO | Open |
| Q-SPT-005 | REQ-SPT-003, 004 | Is the external Google Sites / Pomodo Software site stable and reachable from the QA network? Should tests hit it or only check the link's href? | Flaky external dependency; tests could fail for non-product reasons | Assert href/host and navigation request only; no content | QA lead | Open |

## 6. Out of Scope / Not Testable
- Content, accuracy and availability of the external Pomodo resources site and the Pomodo Software support page — third-party-hosted, outside Pomodo Cloud.
- In-app Feedback, Remote Support, Generate User Manual, Release Notes, About, Report Explanations — "not yet available" in the Super User Modules list.
- Virtual Terminal (listed under Support in the Super User Modules list) — covered by the Orders/Virtual Terminal analysis, not here.
- Enablement effect of Support modules via the Super User Modules tab — QA banner makes all modules accessible (plan §4.4).

## 7. Risks & Test Approach Notes
- **External dependency:** do not assert external page content; prefer checking the anchor `href`/`target`/`rel` and the navigation request URL so tests are not flaky.
- **Same-tab navigation:** if Support opens in the same tab (Q-SPT-001), tests must return to the app and may need to re-authenticate; use a separate page context.
- **Role breadth:** Support is the only navbar item all four retailer roles share, which makes it a useful smoke check for each role's storage state (including the Select a Company flow for sub_retailer_1).
- **Select a Company screen:** the "Select" control is an anchor without `href` (D5, recorded only); the Support link assertion on that screen must not depend on it.
- **Read-only feature:** no data changes; safe in shared QA data.
- **Locators:** selectors from a live snapshot in Stage 3.
