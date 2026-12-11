# Execution Log

Newest runs at the bottom. Written by `src/reporters/execution-log.reporter.ts`; triage notes added by the `triage-failures` skill.

## RUN-20261209T104151 — FAILED

| Field | Value |
|---|---|
| Started | 2026-12-09T10:41:51.959Z |
| Duration | 129.3s |
| Suite / grep | `/.*/` |
| Environment | qa |
| Passed / Failed / Flaky / Skipped | 32 / 1 / 0 / 2 |

**Failures** (pending triage):

- [ ] `tests/features/super-user/modules-tab.spec.ts:51` — chromium › features\super-user\modules-tab.spec.ts › Group 04 - Modules tab › Distribu-HQ (read only) › Module items are keyboard operable and expose their checked state (chromium) [04-SU-MOD-06]

## RUN-20261209T183740 — FAILED

| Field | Value |
|---|---|
| Started | 2026-12-09T18:37:41.399Z |
| Duration | 57s |
| Suite / grep | `/.*/` |
| Environment | qa |
| Passed / Failed / Flaky / Skipped / Did not run | 5 / 2 / 0 / 0 / 35 |

| Phase | Status | Passed / Failed / Flaky / Skipped / Did not run |
|---|---|---|
| parallel | failed | 5 / 1 / 0 / 0 / 32 |
| serial | failed | 0 / 1 / 0 / 0 / 3 |

**Failures** (pending triage):

- [ ] `tests/auth/auth.setup.ts:76` — setup › auth\auth.setup.ts › authenticate as master_retailer (setup)
- [ ] `tests/auth/auth.setup.ts:76` — setup › auth\auth.setup.ts › authenticate as master_retailer (setup)

**Did not run** (blocked):

- `tests/features/super-user/company-details.spec.ts:14` — chromium › features\super-user\company-details.spec.ts › Group 03 - Company details › Open a company detail page from the listing (chromium)
- `tests/features/super-user/company-details.spec.ts:26` — chromium › features\super-user\company-details.spec.ts › Group 03 - Company details › Add opens an empty new-company form (chromium)
- `tests/features/super-user/company-details.spec.ts:51` — chromium › features\super-user\company-details.spec.ts › Group 03 - Company details › Distribu-HQ (read only) › Detail page shows all 13 tabs (chromium)
- `tests/features/super-user/company-details.spec.ts:70` — chromium › features\super-user\company-details.spec.ts › Group 03 - Company details › Distribu-HQ (read only) › Details tab shows General Information fields (chromium)
- `tests/features/super-user/company-details.spec.ts:97` — chromium › features\super-user\company-details.spec.ts › Group 03 - Company details › Distribu-HQ (read only) › Reload of the detail page keeps the same company (chromium)
- `tests/features/super-user/company-listing.spec.ts:18` — chromium › features\super-user\company-listing.spec.ts › Group 02 - Company Listing › Listing shows 10 rows per page and a matching range label (chromium)
- `tests/features/super-user/company-listing.spec.ts:43` — chromium › features\super-user\company-listing.spec.ts › Group 02 - Company Listing › Last and first page paging boundaries (chromium)
- `tests/features/super-user/company-listing.spec.ts:70` — chromium › features\super-user\company-listing.spec.ts › Group 02 - Company Listing › Filter area shows all filters and buttons (chromium)
- `tests/features/super-user/company-listing.spec.ts:90` — chromium › features\super-user\company-listing.spec.ts › Group 02 - Company Listing › Search by company code with Active? = Both (chromium)
- `tests/features/super-user/company-listing.spec.ts:121` — chromium › features\super-user\company-listing.spec.ts › Group 02 - Company Listing › Default Active? filter hides the inactive company (chromium)
- `tests/features/super-user/company-listing.spec.ts:134` — chromium › features\super-user\company-listing.spec.ts › Group 02 - Company Listing › Active? = Inactive lists only the inactive company (chromium)
- `tests/features/super-user/company-listing.spec.ts:144` — chromium › features\super-user\company-listing.spec.ts › Group 02 - Company Listing › Search by Id, Name and Account Number (chromium)
- `tests/features/super-user/company-listing.spec.ts:177` — chromium › features\super-user\company-listing.spec.ts › Group 02 - Company Listing › Name filter accepts lower-case and partial values (chromium)
- `tests/features/super-user/company-listing.spec.ts:192` — chromium › features\super-user\company-listing.spec.ts › Group 02 - Company Listing › Search with no match shows an empty result (chromium)
- `tests/features/super-user/company-listing.spec.ts:204` — chromium › features\super-user\company-listing.spec.ts › Group 02 - Company Listing › Filter values with special characters are handled safely (chromium)
- `tests/features/super-user/company-listing.spec.ts:229` — chromium › features\super-user\company-listing.spec.ts › Group 02 - Company Listing › Letter bar filters by first character (chromium)
- `tests/features/super-user/company-listing.spec.ts:252` — chromium › features\super-user\company-listing.spec.ts › Group 02 - Company Listing › Letter bar 0-9 shows digit-prefixed companies or an empty state (chromium)
- `tests/features/super-user/company-listing.spec.ts:265` — chromium › features\super-user\company-listing.spec.ts › Group 02 - Company Listing › Combined filters return the intersection (chromium)
- `tests/features/super-user/company-listing.spec.ts:278` — chromium › features\super-user\company-listing.spec.ts › Group 02 - Company Listing › Grid columns are present (chromium)
- `tests/features/super-user/company-listing.spec.ts:288` — chromium › features\super-user\company-listing.spec.ts › Group 02 - Company Listing › Reset clears the filters (chromium)
- `tests/features/super-user/modules-tab.spec.ts:27` — chromium › features\super-user\modules-tab.spec.ts › Group 04 - Modules tab › Distribu-HQ (read only) › Modules tab lists sections and Save Modules (chromium)
- `tests/features/super-user/modules-tab.spec.ts:43` — chromium › features\super-user\modules-tab.spec.ts › Group 04 - Modules tab › Distribu-HQ (read only) › QA override banner is shown on the Modules tab (chromium)
- `tests/features/super-user/modules-tab.spec.ts:51` — chromium › features\super-user\modules-tab.spec.ts › Group 04 - Modules tab › Distribu-HQ (read only) › Module items are keyboard operable and expose their checked state (chromium)
- `tests/features/super-user/options-global-settings.spec.ts:14` — chromium › features\super-user\options-global-settings.spec.ts › Group 05 - Options and Global Settings › Retailer Groups tab shows filters and grid (chromium)
- `tests/features/super-user/options-global-settings.spec.ts:50` — chromium › features\super-user\options-global-settings.spec.ts › Group 05 - Options and Global Settings › with a QA-AUTO retailer group › Retailer Groups filter and Clear Filter (chromium)
- `tests/features/super-user/portal-access.spec.ts:12` — chromium › features\super-user\portal-access.spec.ts › Group 06 - Portal access control › Unauthenticated user cannot open the portal (chromium)
- `tests/features/super-user/portal-navigation.spec.ts:14` — chromium › features\super-user\portal-navigation.spec.ts › Group 01 - Login and portal navigation › signed out › Super User lands on System Administration after login (chromium)
- `tests/features/super-user/portal-navigation.spec.ts:34` — chromium › features\super-user\portal-navigation.spec.ts › Group 01 - Login and portal navigation › signed in as Super User › Portal navbar links open their pages (chromium)
- `tests/features/super-user/portal-navigation.spec.ts:65` — chromium › features\super-user\portal-navigation.spec.ts › Group 01 - Login and portal navigation › signed in as Super User › Inactivity Warning keeps or ends the Super User session (chromium)
- `tests/smoke/app-health.spec.ts:14` — chromium › smoke\app-health.spec.ts › App health › logged out › login page renders (chromium)
- `tests/smoke/app-health.spec.ts:24` — chromium › smoke\app-health.spec.ts › App health › logged out › invalid credentials are rejected (chromium)
- `tests/smoke/app-health.spec.ts:36` — chromium › smoke\app-health.spec.ts › App health › default role session is reused (no login form) (chromium)
- `tests/features/super-user/modules-tab.spec.ts:94` — serial-state › features\super-user\modules-tab.spec.ts › Group 04 - Modules tab › Cake & Wedding Cottage (QA-safe, state-changing) › Save Modules persistence › Save Modules persists the selection (serial-state)
- `tests/features/super-user/modules-tab.spec.ts:131` — serial-state › features\super-user\modules-tab.spec.ts › Group 04 - Modules tab › Cake & Wedding Cottage (QA-safe, state-changing) › Save Modules persistence › Double-click on Save Modules saves once (serial-state)
- `tests/features/super-user/modules-tab.spec.ts:173` — serial-state › features\super-user\modules-tab.spec.ts › Group 04 - Modules tab › Cake & Wedding Cottage (QA-safe, state-changing) › Module enablement effect › Disabling a module removes it from the retailer navbar (serial-state)

## RUN-20261209T183911 — FAILED

| Field | Value |
|---|---|
| Started | 2026-12-09T18:39:12.297Z |
| Duration | 226.1s |
| Suite / grep | `/.*/` |
| Environment | qa |
| Passed / Failed / Flaky / Skipped / Did not run | 32 / 4 / 1 / 2 / 0 |

| Phase | Status | Passed / Failed / Flaky / Skipped / Did not run |
|---|---|---|
| parallel | failed | 30 / 3 / 1 / 2 / 0 |
| serial | failed | 2 / 1 / 0 / 0 / 0 |

**Failures** (pending triage):

- [ ] `tests/features/super-user/company-listing.spec.ts:121` — chromium › features\super-user\company-listing.spec.ts › Group 02 - Company Listing › Default Active? filter hides the inactive company (chromium) [02-SU-LST-05]
- [ ] `tests/features/super-user/company-listing.spec.ts:134` — chromium › features\super-user\company-listing.spec.ts › Group 02 - Company Listing › Active? = Inactive lists only the inactive company (chromium) [02-SU-LST-06]
- [ ] `tests/features/super-user/modules-tab.spec.ts:51` — chromium › features\super-user\modules-tab.spec.ts › Group 04 - Modules tab › Distribu-HQ (read only) › Module items are keyboard operable and expose their checked state (chromium) [04-SU-MOD-06]
- [ ] `tests/features/super-user/modules-tab.spec.ts:131` — serial-state › features\super-user\modules-tab.spec.ts › Group 04 - Modules tab › Cake & Wedding Cottage (QA-safe, state-changing) › Save Modules persistence › Double-click on Save Modules saves once (serial-state) [04-SU-MOD-05]

**Flaky** (passed on retry):

- `tests/features/super-user/portal-navigation.spec.ts:65` — chromium › features\super-user\portal-navigation.spec.ts › Group 01 - Login and portal navigation › signed in as Super User › Inactivity Warning keeps or ends the Super User session

**Skipped** (reason):

- `tests/setup/qa-setup.setup.ts:66` — qa-setup › setup\qa-setup.setup.ts › Group 07 - QA setup prerequisites › SETUP-02: Operational modules are enabled for Evolve [07-SU-SET-02]: Q-SU-017 — waiting for developer (Evolve has no HQ Retailer)
- `tests/setup/qa-setup.setup.ts:83` — qa-setup › setup\qa-setup.setup.ts › Group 07 - QA setup prerequisites › Setup is idempotent on a second run [07-SU-SET-03]: Q-SU-017 — depends on 07-SU-SET-02 (SETUP-02)

## RUN-20261209T184924 — FAILED

| Field | Value |
|---|---|
| Started | 2026-12-09T18:49:25.677Z |
| Duration | 229.7s |
| Suite / grep | `/.*/` |
| Environment | qa |
| Passed / Failed / Flaky / Skipped / Did not run | 32 / 4 / 0 / 2 / 0 |

| Phase | Status | Passed / Failed / Flaky / Skipped / Did not run |
|---|---|---|
| parallel | failed | 30 / 3 / 0 / 2 / 0 |
| serial | failed | 2 / 1 / 0 / 0 / 0 |

**Failures** (pending triage):

- [ ] `tests/features/super-user/company-listing.spec.ts:121` — chromium › features\super-user\company-listing.spec.ts › Group 02 - Company Listing › Default Active? filter hides the inactive company (chromium) [02-SU-LST-05]
- [ ] `tests/features/super-user/company-listing.spec.ts:134` — chromium › features\super-user\company-listing.spec.ts › Group 02 - Company Listing › Active? = Inactive lists only the inactive company (chromium) [02-SU-LST-06]
- [ ] `tests/features/super-user/modules-tab.spec.ts:51` — chromium › features\super-user\modules-tab.spec.ts › Group 04 - Modules tab › Distribu-HQ (read only) › Module items are keyboard operable and expose their checked state (chromium) [04-SU-MOD-06]
- [ ] `tests/features/super-user/modules-tab.spec.ts:131` — serial-state › features\super-user\modules-tab.spec.ts › Group 04 - Modules tab › Cake & Wedding Cottage (QA-safe, state-changing) › Save Modules persistence › Double-click on Save Modules saves once (serial-state) [04-SU-MOD-05]

**Skipped** (reason):

- `tests/setup/qa-setup.setup.ts:66` — qa-setup › setup\qa-setup.setup.ts › Group 07 - QA setup prerequisites › SETUP-02: Operational modules are enabled for Evolve [07-SU-SET-02]: Q-SU-017 — waiting for developer (Evolve has no HQ Retailer)
- `tests/setup/qa-setup.setup.ts:83` — qa-setup › setup\qa-setup.setup.ts › Group 07 - QA setup prerequisites › Setup is idempotent on a second run [07-SU-SET-03]: Q-SU-017 — depends on 07-SU-SET-02 (SETUP-02)

## RUN-20261209T185750 — FAILED

| Field | Value |
|---|---|
| Started | 2026-12-09T18:57:51.862Z |
| Duration | 232.1s |
| Suite / grep | `/.*/` |
| Environment | qa |
| Passed / Failed / Flaky / Skipped / Did not run | 32 / 4 / 0 / 2 / 0 |

| Phase | Status | Passed / Failed / Flaky / Skipped / Did not run |
|---|---|---|
| parallel | failed | 30 / 3 / 0 / 2 / 0 |
| serial | failed | 2 / 1 / 0 / 0 / 0 |

**Failures** (pending triage):

- [ ] `tests/features/super-user/company-listing.spec.ts:134` — chromium › features\super-user\company-listing.spec.ts › Group 02 - Company Listing › Active? = Inactive lists only the inactive company (chromium) [02-SU-LST-06]
- [ ] `tests/features/super-user/company-listing.spec.ts:121` — chromium › features\super-user\company-listing.spec.ts › Group 02 - Company Listing › Default Active? filter hides the inactive company (chromium) [02-SU-LST-05]
- [ ] `tests/features/super-user/modules-tab.spec.ts:51` — chromium › features\super-user\modules-tab.spec.ts › Group 04 - Modules tab › Distribu-HQ (read only) › Module items are keyboard operable and expose their checked state (chromium) [04-SU-MOD-06]
- [ ] `tests/features/super-user/modules-tab.spec.ts:131` — serial-state › features\super-user\modules-tab.spec.ts › Group 04 - Modules tab › Cake & Wedding Cottage (QA-safe, state-changing) › Save Modules persistence › Double-click on Save Modules saves once (serial-state) [04-SU-MOD-05]

**Skipped** (reason):

- `tests/setup/qa-setup.setup.ts:66` — qa-setup › setup\qa-setup.setup.ts › Group 07 - QA setup prerequisites › SETUP-02: Operational modules are enabled for Evolve [07-SU-SET-02]: Q-SU-017 — waiting for developer (Evolve has no HQ Retailer)
- `tests/setup/qa-setup.setup.ts:83` — qa-setup › setup\qa-setup.setup.ts › Group 07 - QA setup prerequisites › Setup is idempotent on a second run [07-SU-SET-03]: Q-SU-017 — depends on 07-SU-SET-02 (SETUP-02)

## RUN-20261209T190957 — FAILED

| Field | Value |
|---|---|
| Started | 2026-12-09T19:09:59.144Z |
| Duration | 290.1s |
| Suite / grep | `@su` |
| Environment | qa |
| Passed / Failed / Flaky / Skipped / Did not run | 33 / 2 / 0 / 0 / 0 |

| Phase | Status | Passed / Failed / Flaky / Skipped / Did not run |
|---|---|---|
| parallel | failed | 31 / 1 / 0 / 0 / 0 |
| serial | failed | 2 / 1 / 0 / 0 / 0 |

**Failures** (pending triage):

- [ ] `tests/features/super-user/modules-tab.spec.ts:51` — chromium › features\super-user\modules-tab.spec.ts › Group 04 - Modules tab › Distribu-HQ (read only) › Module items are keyboard operable and expose their checked state (chromium) [04-SU-MOD-06]
- [ ] `tests/features/super-user/modules-tab.spec.ts:131` — serial-state › features\super-user\modules-tab.spec.ts › Group 04 - Modules tab › Cake & Wedding Cottage (QA-safe, state-changing) › Save Modules persistence › Double-click on Save Modules saves once (serial-state) [04-SU-MOD-05]

## RUN-20261209T192209 — FAILED

| Field | Value |
|---|---|
| Started | 2026-12-09T19:22:09.435Z |
| Duration | 183.2s |
| Suite / grep | `/.*/` |
| Environment | qa |
| Passed / Failed / Flaky / Skipped / Did not run | 30 / 1 / 1 / 0 / 0 |

**Failures** (pending triage):

- [ ] `tests/features/super-user/modules-tab.spec.ts:51` — chromium › features\super-user\modules-tab.spec.ts › Group 04 - Modules tab › Distribu-HQ (read only) › Module items are keyboard operable and expose their checked state (chromium) [04-SU-MOD-06]

**Flaky** (passed on retry):

- `tests/features/super-user/company-listing.spec.ts:90` — chromium › features\super-user\company-listing.spec.ts › Group 02 - Company Listing › Search by company code with Active? = Both

## RUN-20261209T193537 — FAILED

| Field | Value |
|---|---|
| Started | 2026-12-09T19:35:37.145Z |
| Duration | 159.8s |
| Suite / grep | `/.*/` |
| Environment | qa |
| Passed / Failed / Flaky / Skipped / Did not run | 31 / 1 / 0 / 0 / 0 |

**Failures** (pending triage):

- [ ] `tests/features/super-user/modules-tab.spec.ts:51` — chromium › features\super-user\modules-tab.spec.ts › Group 04 - Modules tab › Distribu-HQ (read only) › 04-SU-MOD-06: Module items are keyboard operable and expose their checked state (chromium) [04-SU-MOD-06]

## RUN-20261210T074841 — FAILED

| Field | Value |
|---|---|
| Started | 2026-12-10T07:48:42.536Z |
| Duration | 977.4s |
| Suite / grep | `@rtl|@rbac` |
| Environment | qa |
| Passed / Failed / Flaky / Skipped / Did not run | 37 / 11 / 0 / 0 / 0 |

| Phase | Status | Passed / Failed / Flaky / Skipped / Did not run |
|---|---|---|
| parallel | failed | 33 / 5 / 0 / 0 / 0 |
| serial | failed | 4 / 6 / 0 / 0 / 0 |

**Failures** (pending triage):

- [x] `tests/features/multi-retailer/company-selection.spec.ts:75` — chromium › features\multi-retailer\company-selection.spec.ts › Group 03 - Company selection after login › Signed out at start › 03-RTL-SEL-03: Navbar on Select a Company shows only Home and Support (chromium) [03-RTL-SEL-03]
- [x] `tests/features/multi-retailer/company-selection.spec.ts:42` — chromium › features\multi-retailer\company-selection.spec.ts › Group 03 - Company selection after login › Signed out at start › 03-RTL-SEL-01: Sub-Retailer sees the Select a Company grid after login (chromium) [03-RTL-SEL-01]
- [x] `tests/features/multi-retailer/company-selection.spec.ts:59` — chromium › features\multi-retailer\company-selection.spec.ts › Group 03 - Company selection after login › Signed out at start › 03-RTL-SEL-02: Choosing Select opens the dashboard for the company (chromium) [03-RTL-SEL-02]
- [x] `tests/features/multi-retailer/company-selection.spec.ts:205` — chromium › features\multi-retailer\company-selection.spec.ts › Group 03 - Company selection after login › Own fresh session › 03-RTL-SEL-08: Select a Company is shown on every login (no switcher) (chromium) [03-RTL-SEL-08]
- [x] `tests/features/rbac/direct-url-access.spec.ts:75` — chromium › features\rbac\direct-url-access.spec.ts › Group 03 - Direct URL denial and access › Own fresh session › 03-RBAC-DEN-07: Sign out then Back does not reveal a protected page (chromium) [03-RBAC-DEN-07]
- [x] `tests/features/multi-retailer/company-hierarchy.spec.ts:20` — serial-state › features\multi-retailer\company-hierarchy.spec.ts › Group 02 - Company hierarchy and state in Super User portal › Distribu-Houston temporarily deactivated (serial-state) › 02-RTL-HIE-01: Listing shows inactive Sub-Retailer only with Inactive or Both (serial-state) [02-RTL-HIE-01]
- [x] `tests/features/multi-retailer/sub-retailer-activation.spec.ts:32` — serial-state › features\multi-retailer\sub-retailer-activation.spec.ts › Group 01 - Sub-retailer activation › Distribu-Houston temporarily deactivated (serial-state) › 01-RTL-ENA-02: Inactive Sub-Retailer user cannot sign in (serial-state) [01-RTL-ENA-02]
- [x] `tests/features/multi-retailer/sub-retailer-activation.spec.ts:53` — serial-state › features\multi-retailer\sub-retailer-activation.spec.ts › Group 01 - Sub-retailer activation › Distribu-Houston temporarily deactivated (serial-state) › 01-RTL-ENA-04: Refused inactive login leaves no session (serial-state) [01-RTL-ENA-04]
- [x] `tests/features/multi-retailer/sub-retailer-activation.spec.ts:70` — serial-state › features\multi-retailer\sub-retailer-activation.spec.ts › Group 01 - Sub-retailer activation › Distribu-Houston temporarily deactivated (serial-state) › 01-RTL-ENA-06: Enabling an already enabled Sub-Retailer is harmless (serial-state) [01-RTL-ENA-06]
- [x] `tests/features/rbac/permission-cascade.spec.ts:90` — serial-state › features\rbac\permission-cascade.spec.ts › Group 05 - Permission cascade › non_tech_user permission change › 05-RBAC-CAS-06: Permission change in a second tab does not corrupt the first session (serial-state) [05-RBAC-CAS-06]
- [x] `tests/features/rbac/users-and-roles.spec.ts:226` — serial-state › features\rbac\users-and-roles.spec.ts › Group 04 - Users and role definitions › non_tech_user contact change (serial-state) › 04-RBAC-USR-10: Double-click on Save creates one change only (serial-state) [04-RBAC-USR-10]

### Triage — RUN-20261210T074841 (2026-12-10)

Input: explicit QA decisions of 2026-12-10 (A–E); test cases, requirements and analysis were already updated and approved — specs aligned, `qa/test-cases/` not edited.

| Test | TC-ID | Classification | Evidence | Action taken | Result |
|---|---|---|---|---|---|
| `tests/features/multi-retailer/company-selection.spec.ts:75` | 03-RTL-SEL-03 | REQUIREMENT_DRIFT (resolved by QA) | `toHaveURL(/SelectRetailer/)` got `/`; MCP 08:53 UTC: `sub_retailer_1` lands on My Pomodo Dashboard. TC **Deprecated** 2026-12-10 | Spec removed per QA decision A2 (Deprecated TC; logged in the spec header "Not automated … Deprecated") | n/a — removed (QA-approved) |
| `tests/features/multi-retailer/company-selection.spec.ts:42` | 03-RTL-SEL-01 | REQUIREMENT_DRIFT (resolved by QA) | same URL error; MCP shows dashboard after login | Rewritten to revised TC "Sub-Retailer goes straight to the dashboard after login" (now `:49`) | ✅ 3/3 |
| `tests/features/multi-retailer/company-selection.spec.ts:59` | 03-RTL-SEL-02 | REQUIREMENT_DRIFT (resolved by QA) | same | Rewritten to "Sub-Retailer dashboard is scoped to its own company" (now `:154`, `useRole('sub_retailer_1')`) | ✅ 3/3 |
| `tests/features/multi-retailer/company-selection.spec.ts:205` | 03-RTL-SEL-08 | REQUIREMENT_DRIFT (resolved by QA) | same | Rewritten to "Sub-Retailer goes straight to the dashboard on every login" (now `:224`); SEL-07 precondition comment updated | ✅ 3/3 (SEL-07 ✅ 3/3) |
| `tests/features/rbac/direct-url-access.spec.ts:75` | 03-RBAC-DEN-07 | REQUIREMENT_DRIFT (resolved by QA) | `toHaveURL(/Account\/Login/)` got `/`; MCP: Sign out → Welcome ("Welcome to Your Pomodo Cloud!", Login link), Back → `/Account/Login?ReturnUrl=…` | Step 1 asserts `WelcomePage` + Login link; step 2 asserts Welcome **or** login page, users heading hidden, 0 rows | ✅ 3/3 |
| `tests/features/multi-retailer/company-hierarchy.spec.ts:20` | 02-RTL-HIE-01 | REQUIREMENT_DRIFT (resolved by QA, Q-RTL-016) | Houston still listed as Active: the helper only unlinked it (Sub Retailers), which never deactivates | `useTemporaryHoustonDeactivation()` now switches Houston's own Status → Active + Enabled off/on (`CompanyDetailPage.setStatusOn`) | ✅ 3/3 |
| `tests/features/multi-retailer/sub-retailer-activation.spec.ts:32` | 01-RTL-ENA-02 | REQUIREMENT_DRIFT (resolved by QA, Q-RTL-016) | inactive-account message never shown (same cause) | Same helper rework | ✅ 3/3 |
| `tests/features/multi-retailer/sub-retailer-activation.spec.ts:53` | 01-RTL-ENA-04 | REQUIREMENT_DRIFT (resolved by QA, Q-RTL-016) | same | Same helper rework | ✅ 3/3 |
| `tests/features/multi-retailer/sub-retailer-activation.spec.ts:70` | 01-RTL-ENA-06 | FLAKY_TIMING | Trace: every `openWithCompanyData` poll passed in 3–5 s; the **60 s test timeout** expired during the 5th reload (beforeEach save + 2 saves + 5 reloads + 10.5 s login) | Test moved to the linking describe (no deactivation hook, no deselect step, guaranteed restore of the recorded link state); `openWithCompanyData` now uses `page.waitForResponse` for RetailerData + 2× RetailerListByType registered before `goto` (no event-counter poll); per-test `test.slow()` (measured 29–56 s) | ✅ 3/3 (twice) |
| `tests/features/rbac/permission-cascade.spec.ts:90` | 05-RBAC-CAS-06 | TEST_DATA | Screenshot: toast "The point of sale PIN must contain only digits and be 4 digits in length." blocks Save | QA-approved data fix (B): MCP 08:52 UTC found Cathy C (No. 5) **Enable POS Login already off** (`toggle-inactive`, grid "POS Login Enabled" = No, Last Modified 12/10/2026 2:40:31 PM) — verified, nothing saved, nothing else changed. Baseline check (04-RBAC-USR-13) now asserts it | ✅ 3/3 |
| `tests/features/rbac/users-and-roles.spec.ts:226` | 04-RBAC-USR-10 | TEST_DATA | same toast; Address Line 2 left clean (empty) | Same data fix verified | ✅ 3/3 |

New / reworked specs (QA decisions A–D):

| Test | TC-ID | Classification | Evidence | Action taken | Result |
|---|---|---|---|---|---|
| `sub-retailer-activation.spec.ts:42` | 01-RTL-ENA-01 | newly automatable (clarification removed) | MCP: Status buttons flip class client-side, no confirm dialog; **Enabled is disabled while Active is off** | New `@smoke @cascade` spec, `test.slow()`; ensures link baseline, ends Master Retailer on Distribu-HQ | ✅ 3/3 (1 earlier flake fixed, see follow-ups) |
| `sub-retailer-activation.spec.ts:166` | 01-RTL-ENA-05 | newly automatable | — | New `@cascade` spec with guaranteed afterEach restore | ✅ 3/3 ×2 |
| `sub-retailer-activation.spec.ts:197` | 01-RTL-ENA-07 | newly automatable | — | New `@cascade` spec (listing default/Inactive, restore + default search) | ✅ 3/3 ×2 |
| `sub-retailer-activation.spec.ts:235` | 01-RTL-ENA-09 | REQUIREMENT_DRIFT (Q-RTL-016) | — | Now records/restores Houston **Status** (activation), not the link | ✅ 3/3 |
| `sub-retailer-activation.spec.ts:342` | 01-RTL-ENA-13 | new TC | — | New `@cascade` spec: unlink → Master grid `dishq, diswh`; Houston stays listed Active; `sub_retailer_2` signs in; re-link + grid lists `dismn` | ✅ 3/3 |
| `company-selection.spec.ts:253` | 03-RTL-SEL-12 | new TC | — | New `@cascade` spec, `useTemporaryUnlink([Houston, Evolve])` with guaranteed restore of both | ✅ 3/3 (`test.slow()` added afterwards: measured 33–60 s) |
| `company-selection.spec.ts:187` | 03-RTL-SEL-13 | PRODUCT_DEFECT | MCP 08:53 UTC (read-only, no Select clicked): `sub_retailer_1` opens `/Account/SelectRetailer` → rows "dishq Distribu-HQ" (Select) and "diswh Evolve" (Current Selection) | New `@security` spec asserting REQ-RTL-016, annotated `bug: BUG-DRAFT-001`; **stays failing** (no skip/fail markers). Drafted `qa/bugs/drafts/BUG-DRAFT-001.md` | ❌ 3/3 on the defect (expected) · ⏳ awaiting verification |

**Self-heal changes:**
- `src/pages/company-detail.page.ts` — `openWithCompanyData()` waits on real responses (`waitForResponse`, registered before `goto`) instead of polling a `requestfinished` counter; new `setStatusOn()` (Active → Enabled on, Enabled → Active off, `toBeEnabled` before click), `expectStatus()`, `isStatusOn()`; `setSubRetailersSelected()` (several toggles, one Save).
- `src/pages/select-company.page.ts` — `waitUntilSettled(ownCode)` (absence checks only after the grid loaded or the route was left); doc comment updated (sub-retailers no longer see the page).
- `src/components/user-dialog.component.ts` — `posLogonGroup`, `enablePosLoginButton` (POS User Options → "POS Logon Details" → button "Enable POS Login", verified via MCP).
- `src/fixtures/network.ts` — MiniProfiler block ignores the "Route is already handled!" rejection (race with `saveDetails`' page route; failed ENA-01 once).
- `tests/features/multi-retailer/houston-state.ts` — activation helpers (`houstonStatus`, `restoreHoustonActive`, `useTemporaryHoustonDeactivation` now Status-based), linking helpers (`houstonToggle`, `restoreLinked`, `useTemporaryUnlink`), `restoreHoustonBaseline` = active + linked.
- Specs: `sub-retailer-activation.spec.ts`, `company-selection.spec.ts`, `company-hierarchy.spec.ts` (comment), `direct-url-access.spec.ts`, `rbac.data.ts` (`verifyNonTechUserBaseline` asserts Enable POS Login off).
- Locator maps: `distribu-houston-status.locators.md`, `cwc-users-permissions.locators.md`, `select-a-company.locators.md`.

**Follow-ups:**
- `/finalize-bug-report` for **BUG-DRAFT-001** (security, S1; Select on another company deliberately not clicked).
- `/sync-test-cases`: 04-RBAC-USR-13 step 1 says "Enable POS Login off … Details tab", but the control is on the **POS User Options** tab (group "POS Logon Details") — spec reads it there.
- `/sync-test-cases` (observation): at 08:53 UTC Distribu-Houston was found **unlinked** in Distribu-HQ's Sub Retailers and its own **HQ Retailer** combobox read "Select a Master" (off the approved baseline; not caused by this triage — the run's cleanups had re-linked it). ENA-13 / SEL-12 cleanups restored the link.
- Incident: the first status verify attempt clicked **Enabled** before **Active** when re-activating; the cleanup failed and Distribu-Houston stayed inactive ~09:05–09:23 UTC. Restored via MCP at 09:23 UTC (Active on, Enabled on, Save, verified) and the helper order fixed.
- End state checked via MCP 09:57 UTC (read-only): Distribu-Houston Enabled + Active `toggle-active`; Distribu-HQ Sub Retailers: Distribu-Houston and Evolve `toggle-active`. `non_tech_user` baseline 04-RBAC-USR-13 ✅ after the cascades.
- `/run-tests` (`@rtl|@rbac`) to confirm the heals in a full run. 03-RTL-SEL-13 is expected to fail until BUG-DRAFT-001 is fixed.

## RUN-20261210T100052 — FAILED

| Field | Value |
|---|---|
| Started | 2026-12-10T10:00:53.822Z |
| Duration | 765s |
| Suite / grep | `@rtl|@rbac` |
| Environment | qa |
| Passed / Failed / Flaky / Skipped / Did not run | 52 / 1 / 0 / 0 / 0 |

| Phase | Status | Passed / Failed / Flaky / Skipped / Did not run |
|---|---|---|
| parallel | failed | 37 / 1 / 0 / 0 / 0 |
| serial | passed | 15 / 0 / 0 / 0 / 0 |

**Failures** (pending triage):

- [ ] `tests/features/multi-retailer/company-selection.spec.ts:187` — chromium › features\multi-retailer\company-selection.spec.ts › Group 03 - Company selection after login › Sub-Retailer 1 signed in (Evolve) › 03-RTL-SEL-13: Sub-Retailer cannot reach other companies through /Account/SelectRetailer (chromium) [03-RTL-SEL-13]

### Triage — BUG-DRAFT-001 verification (2026-12-10)

| Test | TC-ID | Classification | Evidence | Action taken | Result |
|---|---|---|---|---|---|
| `tests/features/multi-retailer/company-selection.spec.ts:187` | 03-RTL-SEL-13 | PRODUCT_DEFECT | verify-run fails 3/3 ("Expected: 0, Received: 1" dishq row); MCP walk as sub_retailer_1 ~10:28 UTC: Select a Company lists Distribu-HQ, Distribu-Houston, Evolve, each with **Select** (read-only, nothing clicked) | Updated `qa/bugs/drafts/BUG-DRAFT-001.md` in place (title, steps 2/4/5, observed, Tracking, confidence 92%); added `BUG-DRAFT-001-3.png` | ⏳ awaiting QA approval in `/finalize-bug-report` |

**Self-heal changes:** none (no test or src changes).
**Follow-ups:**
- QA approval gate for BUG-DRAFT-001. Two earlier verify-run attempts aborted in auth setup with trace-file ENOENT because a concurrent verify-run from another session shared `test-results/` (ENVIRONMENT, not related to the bug); the third run, started after the other one finished, was clean.

## RUN-20261210T104316 — FAILED

| Field | Value |
|---|---|
| Started | 2026-12-10T10:43:18.552Z |
| Duration | 780.7s |
| Suite / grep | `/.*/` |
| Environment | qa |
| Passed / Failed / Flaky / Skipped / Did not run | 83 / 4 / 1 / 0 / 0 |

| Phase | Status | Passed / Failed / Flaky / Skipped / Did not run |
|---|---|---|
| parallel | failed | 67 / 2 / 1 / 0 / 0 |
| serial | failed | 16 / 2 / 0 / 0 / 0 |

**Failures** (pending triage):

- [ ] `tests/features/multi-retailer/company-selection.spec.ts:187` — chromium › features\multi-retailer\company-selection.spec.ts › Group 03 - Company selection after login › Sub-Retailer 1 signed in (Evolve) › 03-RTL-SEL-13: Sub-Retailer cannot reach other companies through /Account/SelectRetailer (chromium) [03-RTL-SEL-13]
- [ ] `tests/features/super-user/modules-tab.spec.ts:51` — chromium › features\super-user\modules-tab.spec.ts › Group 04 - Modules tab › Distribu-HQ (read only) › 04-SU-MOD-06: Module items are keyboard operable and expose their checked state (chromium) [04-SU-MOD-06]
- [ ] `tests/features/multi-retailer/sub-retailer-activation.spec.ts:42` — serial-state › features\multi-retailer\sub-retailer-activation.spec.ts › Group 01 - Sub-retailer activation › Distribu-Houston temporarily deactivated (serial-state) › 01-RTL-ENA-01: Super User activates Sub-Retailer, Sub-Retailer logs in (serial-state) [01-RTL-ENA-01]
- [ ] `tests/features/super-user/modules-tab.spec.ts:131` — serial-state › features\super-user\modules-tab.spec.ts › Group 04 - Modules tab › Cake & Wedding Cottage (QA-safe, state-changing) › Save Modules persistence › 04-SU-MOD-05: Double-click on Save Modules saves once (serial-state) [04-SU-MOD-05]

**Flaky** (passed on retry):

- `tests/features/super-user/company-listing.spec.ts:300` — chromium › features\super-user\company-listing.spec.ts › Group 02 - Company Listing › 02-SU-LST-14: Combined filters return the intersection

## RUN-20261210T111537 — FAILED

| Field | Value |
|---|---|
| Started | 2026-12-10T11:15:39.352Z |
| Duration | 548.1s |
| Suite / grep | `@rbac|@rtl` |
| Environment | qa |
| Passed / Failed / Flaky / Skipped / Did not run | 52 / 2 / 3 / 0 / 0 |

| Phase | Status | Passed / Failed / Flaky / Skipped / Did not run |
|---|---|---|
| parallel | failed | 38 / 1 / 3 / 0 / 0 |
| serial | failed | 14 / 1 / 0 / 0 / 0 |

**Failures** (pending triage):

- [ ] `tests/features/multi-retailer/company-selection.spec.ts:173` — chromium › features\multi-retailer\company-selection.spec.ts › Group 03 - Company selection after login › Sub-Retailer 1 signed in (Evolve) › 03-RTL-SEL-13: Sub-Retailer cannot reach other companies through /Account/SelectRetailer (chromium) [03-RTL-SEL-13]
- [ ] `tests/features/multi-retailer/sub-retailer-activation.spec.ts:42` — serial-state › features\multi-retailer\sub-retailer-activation.spec.ts › Group 01 - Sub-retailer activation › Distribu-Houston temporarily deactivated (serial-state) › 01-RTL-ENA-01: Super User activates Sub-Retailer, Sub-Retailer logs in (serial-state) [01-RTL-ENA-01]

**Flaky** (passed on retry):

- `tests/auth/auth.setup.ts:76` — setup › auth\auth.setup.ts › authenticate as tech_user
- `tests/auth/auth.setup.ts:76` — setup › auth\auth.setup.ts › authenticate as non_tech_user
- `tests/features/multi-retailer/company-selection.spec.ts:56` — chromium › features\multi-retailer\company-selection.spec.ts › Group 03 - Company selection after login › Signed out at start › 03-RTL-SEL-04: Master Retailer company selection after login

## RUN-20261210T113251 — FAILED

| Field | Value |
|---|---|
| Started | 2026-12-10T11:32:52.286Z |
| Duration | 481.4s |
| Suite / grep | `@rbac|@rtl` |
| Environment | qa |
| Passed / Failed / Flaky / Skipped / Did not run | 50 / 1 / 0 / 0 / 0 |

| Phase | Status | Passed / Failed / Flaky / Skipped / Did not run |
|---|---|---|
| parallel | failed | 35 / 1 / 0 / 0 / 0 |
| serial | passed | 15 / 0 / 0 / 0 / 0 |

**Failures** (pending triage):

- [ ] `tests/features/multi-retailer/company-selection.spec.ts:173` — chromium › features\multi-retailer\company-selection.spec.ts › Group 03 - Company selection after login › Sub-Retailer 1 signed in (Evolve) › 03-RTL-SEL-13: Sub-Retailer cannot reach other companies through /Account/SelectRetailer (chromium) [03-RTL-SEL-13]

## RUN-20261210T130204 — FAILED

| Field | Value |
|---|---|
| Started | 2026-12-10T13:02:06.287Z |
| Duration | 715s |
| Suite / grep | `/.*/` |
| Environment | qa |
| Passed / Failed / Flaky / Skipped / Did not run | 130 / 4 / 0 / 0 / 0 |

| Phase | Status | Passed / Failed / Flaky / Skipped / Did not run |
|---|---|---|
| parallel | failed | 111 / 3 / 0 / 0 / 0 |
| serial | failed | 19 / 1 / 0 / 0 / 0 |

**Failures** (pending triage):

- [x] `tests/features/multi-retailer/company-selection.spec.ts:172` — chromium › features\multi-retailer\company-selection.spec.ts › Group 03 - Company selection after login › Sub-Retailer 1 signed in (Evolve) › 03-RTL-SEL-13: Sub-Retailer cannot reach other companies through /Account/SelectRetailer (chromium) [03-RTL-SEL-13]
- [x] `tests/features/super-user/modules-tab.spec.ts:51` — chromium › features\super-user\modules-tab.spec.ts › Group 04 - Modules tab › Distribu-HQ (read only) › 04-SU-MOD-06: Module items are keyboard operable and expose their checked state (chromium) [04-SU-MOD-06]
- [x] `tests/features/home-navigation/session-cookies.spec.ts:57` — chromium › features\home-navigation\session-cookies.spec.ts › Group 02 - Navbar and user menu › 02-HOME-NAV-21: Sign-in cookie is not accepted after sign out (chromium) [02-HOME-NAV-21]
- [x] `tests/features/super-user/modules-tab.spec.ts:131` — serial-state › features\super-user\modules-tab.spec.ts › Group 04 - Modules tab › Cake & Wedding Cottage (QA-safe, state-changing) › Save Modules persistence › 04-SU-MOD-05: Double-click on Save Modules saves once (serial-state) [04-SU-MOD-05]

### Triage — RUN-20261210T130204 (2026-12-10)

| Test | TC-ID | Classification | Evidence | Action taken | Result |
|---|---|---|---|---|---|
| `tests/features/multi-retailer/company-selection.spec.ts:172` | 03-RTL-SEL-13 | PRODUCT_DEFECT (known) | verify-run 1/1 failed, same assertion as BUG-001 ("dishq" row with **Select**: Expected 0, Received 1) | No new draft — already verified `qa/bugs/verified/BUG-001-rtl-retailer-bypass.md` (test carries `bug: BUG-001` annotation) | ❌ fails while BUG-001 exists |
| `tests/features/home-navigation/session-cookies.spec.ts:57` | 02-HOME-NAV-21 | PRODUCT_DEFECT | verify-run failed 3/3 (expected sign-in page with ReturnUrl, received /Account/SelectRetailer); Playwright MCP (fresh isolated context, tech_user): cookie removed by Sign out, control without cookie → sign-in page, cookie put back → "Select a Company" + "An unexpected error occurred."; OBS-017 | Drafted `BUG-DRAFT-002` (S2, security; no trace, no cookie value anywhere); test annotated `bug: BUG-002` | ⏳ awaiting verification |
| `tests/features/super-user/modules-tab.spec.ts:51` | 04-SU-MOD-06 | PRODUCT_DEFECT | verify-run failed 3/3 (focus, Space toggle and checkbox/switch role all fail); Playwright MCP (Distribu-HQ): 137 module items are `<a>` without href/tabindex/role/aria state, 60 Tab presses never reach an item or Save Modules, Space does nothing | Drafted `BUG-DRAFT-004` (S3, accessibility); test annotated `bug: BUG-004` | ⏳ awaiting verification |
| `tests/features/super-user/modules-tab.spec.ts:131` | 04-SU-MOD-05 | PRODUCT_DEFECT | verify-run `--project serial-state` failed 3/3 ("Expected: 1, Received: 2"); Playwright MCP (CWC, no selection change): double-click → 2 POST /Admin/SaveRetailerModules, both 200; selection unchanged (69 items) | Drafted `BUG-DRAFT-003` (S3); test annotated `bug: BUG-003` | ⏳ awaiting verification |

**Self-heal changes:** none (no locator/wait/data change). Bug annotations only: `tests/features/home-navigation/session-cookies.spec.ts` (02-HOME-NAV-21 → `bug: BUG-002`, replaces the `issue: OBS-017` annotation), `tests/features/super-user/modules-tab.spec.ts` (04-SU-MOD-06 → `bug: BUG-004`, now line 52; 04-SU-MOD-05 → `bug: BUG-003`, now line 141); header comments note each stays failing while its bug exists. No assertion changed, no test.fail/skip.
**Follow-ups:** BUG-DRAFT-002/003/004 verified by qa-triager (re-run 3/3 each again, steps UI-walked 2026-12-10) and awaiting QA approval in `/finalize-bug-report` (draft IDs promote to BUG-002/003/004 in order). No traces copied for these bugs (QA instruction). 03-RTL-SEL-13 stays failing while BUG-001 exists.

## RUN-20261210T142535 — FAILED

| Field | Value |
|---|---|
| Started | 2026-12-10T14:25:37.422Z |
| Duration | 231.5s |
| Suite / grep | `@home` |
| Environment | qa |
| Passed / Failed / Flaky / Skipped / Did not run | 50 / 1 / 0 / 0 / 0 |

| Phase | Status | Passed / Failed / Flaky / Skipped / Did not run |
|---|---|---|
| parallel | failed | 48 / 1 / 0 / 0 / 0 |
| serial | passed | 2 / 0 / 0 / 0 / 0 |

**Failures** (pending triage):

- [ ] `tests/features/home-navigation/session-cookies.spec.ts:57` — chromium › features\home-navigation\session-cookies.spec.ts › Group 02 - Navbar and user menu › 02-HOME-NAV-21: Sign-in cookie is not accepted after sign out (chromium) [02-HOME-NAV-21]

## RUN-20261211T061153 — PASSED

| Field | Value |
|---|---|
| Started | 2026-12-11T06:11:54.662Z |
| Duration | 221.4s |
| Suite / grep | `@smoke` |
| Environment | qa |
| Passed / Failed / Flaky / Skipped / Did not run | 45 / 0 / 0 / 0 / 0 |

| Phase | Status | Passed / Failed / Flaky / Skipped / Did not run |
|---|---|---|
| parallel | passed | 42 / 0 / 0 / 0 / 0 |
| serial | passed | 3 / 0 / 0 / 0 / 0 |

## RUN-20261211T061909 — FAILED

| Field | Value |
|---|---|
| Started | 2026-12-11T06:19:10.581Z |
| Duration | 0s |
| Suite / grep | `@configuration` |
| Environment | qa |
| Passed / Failed / Flaky / Skipped / Did not run | 0 / 0 / 0 / 0 / 0 |

| Phase | Status | Passed / Failed / Flaky / Skipped / Did not run |
|---|---|---|
| parallel | failed | 0 / 0 / 0 / 0 / 0 |
| serial | passed | 0 / 0 / 0 / 0 / 0 |

## RUN-20261211T062030 — PASSED

| Field | Value |
|---|---|
| Started | 2026-12-11T06:20:31.550Z |
| Duration | 120.8s |
| Suite / grep | `@cfg|@config` |
| Environment | qa |
| Passed / Failed / Flaky / Skipped / Did not run | 44 / 0 / 0 / 0 / 0 |

| Phase | Status | Passed / Failed / Flaky / Skipped / Did not run |
|---|---|---|
| parallel | passed | 43 / 0 / 0 / 0 / 0 |
| serial | passed | 1 / 0 / 0 / 0 / 0 |

## RUN-20261211T065754 — FAILED

| Field | Value |
|---|---|
| Started | 2026-12-11T06:57:56.480Z |
| Duration | 217.8s |
| Suite / grep | `@home` |
| Environment | qa |
| Passed / Failed / Flaky / Skipped / Did not run | 49 / 1 / 0 / 0 / 0 |

| Phase | Status | Passed / Failed / Flaky / Skipped / Did not run |
|---|---|---|
| parallel | failed | 47 / 1 / 0 / 0 / 0 |
| serial | passed | 2 / 0 / 0 / 0 / 0 |

**Failures** (pending triage):

- [ ] `tests/features/home-navigation/session-cookies.spec.ts:57` — chromium › features\home-navigation\session-cookies.spec.ts › Group 02 - Navbar and user menu › 02-HOME-NAV-21: Sign-in cookie is not accepted after sign out (chromium) [02-HOME-NAV-21]

### Triage — BUG-DRAFT-005 draft verification (2026-12-11)

| Test | TC-ID | Classification | Evidence | Action taken | Result |
|---|---|---|---|---|---|
| `tests/features/multi-retailer/master-retailer-scope.spec.ts:74` | 04-RTL-MST-08 | PRODUCT_DEFECT | verify-run 3/3 failed ("icon asc but rows are unsorted" on first Item Code click); MCP walk-through as master_retailer shows Item Code and Description out of order after first click, descending correct | Updated `qa/bugs/drafts/BUG-DRAFT-005.md` in place (added Select a Company step, build 1.0.7.1, confidence 90%, screenshot BUG-DRAFT-005-2.png) | ⏳ awaiting QA approval (finalize-bug-report) |

**Self-heal changes:** none
**Follow-ups:** QA approval gate for BUG-DRAFT-005.

### Triage — BUG-DRAFT-006 draft verification (2026-12-11)

| Test | TC-ID | Classification | Evidence | Action taken | Result |
|---|---|---|---|---|---|
| `tests/features/super-user/options-global-settings.spec.ts:108` | 05-SU-OPT-06 | PRODUCT_DEFECT | verify-run RUN-20261211T112254 3/3 failed (cell "There are no groups matching your search." not found); MCP walk-through as super_user: after Search (GetGroupData 200) the Groups grid keeps "Click Search to find the matching groups." for Active and Both | Updated `qa/bugs/drafts/BUG-DRAFT-006.md` in place (label **Active?**, build 1.0.7.1, confidence 85%, walk-through line, screenshots BUG-DRAFT-006-2.png / -3.png) | ⏳ awaiting QA approval (finalize-bug-report) |

**Self-heal changes:** none
**Follow-ups:** QA approval gate for BUG-DRAFT-006; REQ-GRID-002-b "may share a message" wording could be tightened with the team.

## RUN-20261211T131159 — FAILED

| Field | Value |
|---|---|
| Started | 2026-12-11T13:12:00.896Z |
| Duration | 539.8s |
| Suite / grep | `@inv` |
| Environment | qa |
| Passed / Failed / Flaky / Skipped / Did not run | 26 / 12 / 2 / 0 / 0 |

| Phase | Status | Passed / Failed / Flaky / Skipped / Did not run |
|---|---|---|
| parallel | failed | 26 / 12 / 2 / 0 / 0 |
| serial | passed | 0 / 0 / 0 / 0 / 0 |

**Failures** (pending triage):

- [x] `tests/features/inventory/buy-down-vendors-manufacturers.spec.ts:40` — chromium › features\inventory\buy-down-vendors-manufacturers.spec.ts › Group 07 - Buy Down and Price Changes › 07-INV-BDN-05: Buy Down search with no match shows an informational message (chromium) [07-INV-BDN-05]
- [x] `tests/features/inventory/buy-down-vendors-manufacturers.spec.ts:74` — chromium › features\inventory\buy-down-vendors-manufacturers.spec.ts › Group 08 - Vendors › 08-INV-VND-04: Vendors search with no match shows an informational message (chromium) [08-INV-VND-04]
- [x] `tests/features/inventory/buy-down-vendors-manufacturers.spec.ts:59` — chromium › features\inventory\buy-down-vendors-manufacturers.spec.ts › Group 08 - Vendors › 08-INV-VND-03: Vendors grid columns sort and toggle (chromium) [08-INV-VND-03]
- [x] `tests/features/inventory/buy-down-vendors-manufacturers.spec.ts:21` — chromium › features\inventory\buy-down-vendors-manufacturers.spec.ts › Group 07 - Buy Down and Price Changes › 07-INV-BDN-04: Buy Down product grid columns sort and toggle (chromium) [07-INV-BDN-04]
- [x] `tests/features/inventory/product-quick-add.spec.ts:15` — chromium › features\inventory\product-quick-add.spec.ts › Group 03 - Product Quick Add › 03-INV-QAD-01: Quick Add page shows the entry controls (chromium) [03-INV-QAD-01]
- [x] `tests/features/inventory/price-check.spec.ts:91` — chromium › features\inventory\price-check.spec.ts › Group 04 - Price Check/Change › 04-INV-PRC-08: Price Check search with no match shows an informational message (chromium) [04-INV-PRC-08]
- [x] `tests/features/inventory/product-quick-add.spec.ts:59` — chromium › features\inventory\product-quick-add.spec.ts › Group 03 - Product Quick Add › 03-INV-QAD-10: Quick Add lookup with an unknown Item Code shows an informational message (chromium) [03-INV-QAD-10]
- [x] `tests/features/inventory/products.spec.ts:173` — chromium › features\inventory\products.spec.ts › Group 02 - Products search and grid › 02-INV-PRD-13: Search with an Item Code that matches nothing (chromium) [02-INV-PRD-13]
- [x] `tests/features/inventory/purchase-orders-transfers.spec.ts:16` — chromium › features\inventory\purchase-orders-transfers.spec.ts › Group 05 - Purchase Orders › 05-INV-PO-06: Purchase Orders grid columns sort and toggle (chromium) [05-INV-PO-06]
- [x] `tests/features/inventory/price-check.spec.ts:69` — chromium › features\inventory\price-check.spec.ts › Group 04 - Price Check/Change › 04-INV-PRC-07: Price Check Search Results columns sort and toggle (chromium) [04-INV-PRC-07]
- [x] `tests/features/inventory/product-quick-add.spec.ts:39` — chromium › features\inventory\product-quick-add.spec.ts › Group 03 - Product Quick Add › 03-INV-QAD-09: Quick Add Search Results columns sort and toggle (chromium) [03-INV-QAD-09]
- [x] `tests/features/inventory/products.spec.ts:188` — chromium › features\inventory\products.spec.ts › Group 02 - Products search and grid › 02-INV-PRD-24: Products grid columns sort and toggle (chromium) [02-INV-PRD-24]

**Flaky** (passed on retry):

- `tests/features/inventory/location-quantities-physical.spec.ts:24` — chromium › features\inventory\location-quantities-physical.spec.ts › Group 12 - Location Quantities › 12-INV-LQT-01: Location Quantities is empty until Search, then shows per-location quantities
- `tests/features/inventory/inventory-snapshot.spec.ts:111` — chromium › features\inventory\inventory-snapshot.spec.ts › Group 11 - Inventory Snapshot › Tech User (Cake & Wedding Cottage) › 11-INV-SNP-05: Inventory Snapshot grid columns sort and toggle

### Triage — RUN-20261211T131159 (2026-12-11)

| Test | TC-ID | Classification | Evidence | Action taken | Result |
|---|---|---|---|---|---|
| `tests/features/inventory/buy-down-vendors-manufacturers.spec.ts:40` | 07-INV-BDN-05 | PRODUCT_DEFECT | verify 3/3 failed; after Only Show Current Buy Downs + Search the grid keeps "Click search to find the matching products." (no-match text was seen live at ~12:01 UTC the same day) | Drafted `BUG-DRAFT-007` (Inventory grids keep the before-search text after a no-match search) | ⏳ awaiting verification |
| `tests/features/inventory/buy-down-vendors-manufacturers.spec.ts:74` | 08-INV-VND-04 | PRODUCT_DEFECT | verify 3/3 failed (waitForResponse `VendorsData` on open times out); MCP: Vendors sends no grid request on open and shows "There are no vendors in the system yet." (143 vendors exist); Name `zzzz-no-such` + Search → `VendorsData` 200 `Success:true`, 0 items, grid still "There are no vendors in the system yet." | Added to `BUG-DRAFT-007`; precondition drift (no on-open load) noted for /sync-test-cases | ⏳ awaiting verification |
| `tests/features/inventory/buy-down-vendors-manufacturers.spec.ts:59` | 08-INV-VND-03 | REQUIREMENT_DRIFT | verify 3/3 failed at the TC precondition "Wait for the grid to load on open": MCP shows no `VendorsData` request on open (twice); Search with empty filters loads "Showing 1 - 10 of 143". REQ-INV-034 does not require an on-open load | No code change; precondition change recorded for /sync-test-cases (open: intentional or part of BUG-DRAFT-007) | ⏸ awaiting TC sync |
| `tests/features/inventory/buy-down-vendors-manufacturers.spec.ts:21` | 07-INV-BDN-04 | TEST_DATA | Error-context: after the first Description click the first row is item 38865 "Thanksgiving 12ct"; MCP DOM: stored text `" Thanksgiving 12ct"` (leading blank, char 32), which sorts before "#0 …" in ordinal order (OBS-031, correct per REQ-GRID-001-c). The helper read `innerText`, which drops the blank, and judged the rows "unsorted" | Helper reads the stored leading blank for sort checks (`src/components/data-grid.component.ts` `sortValues`, `src/components/grid-sort.ts` `sortKey`) — order check unchanged, still strict | ✅ passes 3/3 (`--workers=1`) |
| `tests/features/inventory/product-quick-add.spec.ts:15` | 03-INV-QAD-01 | SELECTOR_BROKEN | verify 3/3 failed: strict-mode violation, 2 labels "Scan Barcode or Enter Item Code followed by "Enter"" (`#product-search` visible, `#product-information` hidden step 2); MCP snapshot + DOM check confirm one visible copy | `src/pages/product-quick-add.page.ts` barcodeHint → `.filter({ visible: true })`; `qa/exploration/inventory.locators.md` row updated | ✅ passes 3/3 |
| `tests/features/inventory/price-check.spec.ts:91` | 04-INV-PRC-08 | PRODUCT_DEFECT | verify 3/3 failed: after Search with Item Code `QA-AUTO-NOMATCH-0000` the grid keeps "Please click the Search button to search." (neither the no-match text nor a range label appears in 30 s) | Added to `BUG-DRAFT-007` | ⏳ awaiting verification |
| `tests/features/inventory/product-quick-add.spec.ts:59` | 03-INV-QAD-10 | PRODUCT_DEFECT | verify 3/3 failed: after the unknown code + Enter the Search Results grid keeps "Click search to find the matching products." | Added to `BUG-DRAFT-007` | ⏳ awaiting verification |
| `tests/features/inventory/products.spec.ts:173` | 02-INV-PRD-13 | PRODUCT_DEFECT | verify 3/3 failed; MCP: Item Code `QA-AUTO-NOMATCH-0000` + Search → `ProductsData` 200 `{"Items":[],"TotalCount":0,"Success":true}`, grid keeps "Click search to find the matching products." (recorded as "There are no products matching your search." on 2026-12-09 and at ~11:42 UTC today) | Drafted `BUG-DRAFT-007` (screenshots -1 Products, -2 Vendors) | ⏳ awaiting verification |
| `tests/features/inventory/purchase-orders-transfers.spec.ts:16` | 05-INV-PO-06 | PRODUCT_DEFECT | Run + retry and verify (1 of 3 reached PO #, the other 2 hit server-load timeouts first) fail "icon asc but rows are unsorted" on PO #; MCP: first click → icon `fa-sort-alpha-asc`, values 0, 1, 10, 100, 101, 102, 102320, 103 … (suspected INV-D3; Q-INV-024 still open) | Drafted `BUG-DRAFT-008` (confidence 65% until Q-INV-024 is answered) | ⏳ awaiting verification |
| `tests/features/inventory/price-check.spec.ts:69` | 04-INV-PRC-07 | TEST_DATA | Same first row " Thanksgiving 12ct" after the first Description click (see BDN-04) | Same helper change | ✅ passes 3/3 (`--workers=1`) |
| `tests/features/inventory/product-quick-add.spec.ts:39` | 03-INV-QAD-09 | TEST_DATA | Same first row " Thanksgiving 12ct" after the first Description click | Same helper change | ✅ passes 3/3 (`--workers=1`) |
| `tests/features/inventory/products.spec.ts:188` | 02-INV-PRD-24 | TEST_DATA | Same first row " Thanksgiving 12ct" after the first Description click | Same helper change | ✅ passes 3/3 (`--workers=1`) |
| `tests/features/inventory/location-quantities-physical.spec.ts:24` (flaky) | 12-INV-LQT-01 | PRODUCT_DEFECT | Run: failed first, passed on retry; verify 0/3 (2 × toast "An unexpected error occurred while fetching the location quantities products grid data.", 1 × page-load timeout under load); MCP as master_retailer (Distribu-HQ): Search → `LocationQuantitiesProductsGridData` 200 `Success:false` after ≈25 s, same toast (suspected INV-D2) | Drafted `BUG-DRAFT-009` (intermittent, confidence 65%) | ⏳ awaiting verification |
| `tests/features/inventory/inventory-snapshot.spec.ts:111` (flaky) | 11-INV-SNP-05 | FLAKY_TIMING | verify (parallel, server under load) 0/3: header click timed out because `<div class="loading" data-bind="visible: activelyFetching">` intercepts pointer events while a grid request runs; MCP: overlay `display:block` during the on-load request, `none` after | `DataGridComponent.waitUntilIdle()` (overlay count 0) before every header click; the sort poll ignores rows while the overlay shows; overlay recorded in `qa/exploration/inventory.locators.md` | ✅ passes 3/3 (`--workers=1`) |

**Self-heal changes:**
- `src/pages/product-quick-add.page.ts` — `barcodeHint` keeps only the visible copy of the label (`.filter({ visible: true })`).
- `src/components/grid-sort.ts` — `sortKey('text')` keeps one leading blank so a value stored with a leading blank sorts first (ordinal), as the server does; header comment documents the rule (OBS-031).
- `src/components/data-grid.component.ts` — new private `sortValues()` (used by `currentOrder`) marks a stored leading blank read from the cell's raw text (`columnValues` is unchanged); new `loadingOverlay` locator (CSS justified) + `waitUntilIdle()`; `clickHeader` waits for it; the sort poll returns "grid request still running" while it is shown.
- `qa/exploration/inventory.locators.md` — Barcode hint row healed; new row "Grid loading overlay".
- No assertion was weakened, removed or inverted; no test was skipped.

**Verification runs (console only):** verify 1 (7 non-sort failures, parallel): all 7 failed 3/3. Verify 2 (sort + flaky, parallel): many `page.goto` / `waitForResponse` 30 s timeouts on unrelated steps while 8 heavy tests ran at once (ENVIRONMENT noise; each healed test failed only on such a timeout, 2/3 passed). Verify 3 (`--workers=1`, 6 healed tests): 18/18 passed. `qa/execution/verify/last-verify.json` was **not** refreshed by these runs (passing `--reporter=line` replaced the configured reporters); the `test-results/` artifacts of RUN-20261211T131159 were cleared by verify 1, so bug evidence was taken live with MCP.

**Follow-ups:**
- QA verification of `BUG-DRAFT-007`, `BUG-DRAFT-008`, `BUG-DRAFT-009` via `/finalize-bug-report` (drafts only; nothing promoted).
- `/sync-test-cases`: 08-INV-VND-03 (and the 08-INV-VND-04 spec setup) precondition "Wait for the grid to load on open (143 active vendors)" — on 2026-12-11 13:24 UTC Vendors no longer loads on open and needs **Search**; confirm with the PO whether this is intentional (then revise the TC and `VendorsPage.gotoAndWaitForGrid` use) or part of BUG-DRAFT-007.
- Q-INV-024 (PO # number vs text) decides whether BUG-DRAFT-008 stays a defect or becomes drift for 05-INV-PO-06.
- Possible regression window for BUG-DRAFT-007: between the exploration (~11:42–12:05 UTC) and this run (13:12 UTC); ask DevOps whether a build was deployed. Build number was not readable as tech_user.
- INV-D1 (HQ Products search) and INV-D4 (a11y names) had no failing test in this run (01-INV-NAV-09 is not automated, blocked by INV-D1); they remain undrafted suspected defects in `qa/exploration/drift-report-2026-12-11.md`.
- Spec annotations in `purchase-orders-transfers.spec.ts:24` and `location-quantities-physical.spec.ts:33` still say "not drafted"; they can point to BUG-DRAFT-008 / BUG-DRAFT-009 at the next automation pass.
- OBS-031 suggests cleaning the " Thanksgiving 12ct" record and trimming on save; its "automated checks must trim" note is superseded (the helper now keeps the stored blank).
- Optional: `node scripts/verify-run.mjs tests/features/inventory/products.spec.ts:173 --workers=1` to regenerate a trace for BUG-DRAFT-007.

### Bug verification — BUG-DRAFT-007 (2026-12-11)

| Test | TC-ID | Classification | Evidence | Action taken | Result |
|---|---|---|---|---|---|
| `tests/features/inventory/products.spec.ts:173` | 02-INV-PRD-13 | PRODUCT_DEFECT | verify 3/3 failed (no-match cell missing, before-search text kept); MCP as tech_user: ProductsData 0 items, grid keeps "Click search to find the matching products." | Steps walked verbatim; screenshot `BUG-DRAFT-007-3.png`; `BUG-DRAFT-007.mp4` from this run | ⏳ awaiting QA approval |
| `tests/features/inventory/product-quick-add.spec.ts:59` | 03-INV-QAD-10 | PRODUCT_DEFECT | verify 3/3 failed; MCP: first lookup on a fresh page keeps the before-search text (0 items); after a lookup with rows, the no-match text does appear | Observed Behavior narrowed to the first lookup; screenshot `BUG-DRAFT-007-7.png` | ⏳ awaiting QA approval |
| `tests/features/inventory/price-check.spec.ts:91` | 04-INV-PRC-08 | PRODUCT_DEFECT | verify 3/3 failed; MCP: ProductsData 0 items, "Please click the Search button to search." kept | Screenshot `BUG-DRAFT-007-5.png` | ⏳ awaiting QA approval |
| `tests/features/inventory/buy-down-vendors-manufacturers.spec.ts:40` | 07-INV-BDN-05 | PRODUCT_DEFECT | verify 3/3 failed; MCP: GetBuyDownProductsData 0 items, before-search text kept | Screenshot `BUG-DRAFT-007-6.png` | ⏳ awaiting QA approval |
| `tests/features/inventory/buy-down-vendors-manufacturers.spec.ts:74` | 08-INV-VND-04 | PRODUCT_DEFECT (+ possible REQUIREMENT_DRIFT on on-open load) | verify 3/3 failed on `waitForResponse` (no on-open grid request); MCP: "There are no vendors in the system yet." on open and after "zzzz-no-such" (0 items); Clear Filter + Search → 143 vendors | Screenshot `BUG-DRAFT-007-4.png`; on-open load question stays with `/sync-test-cases` | ⏳ awaiting QA approval |

**Self-heal changes:** none (verification only; no test or assertion changed).
**Follow-ups:** confidence set to 85% in the draft; QA approval via `/finalize-bug-report`.

### Bug verification — BUG-DRAFT-008 (2026-12-11)

| Test | TC-ID | Classification | Evidence | Action taken | Result |
|---|---|---|---|---|---|
| `tests/features/inventory/purchase-orders-transfers.spec.ts:16` | 05-INV-PO-06 | PRODUCT_DEFECT (pending Q-INV-024; drift if PO # is a free-text code) | verify 3/3 failed on the same assertion (PO # icon asc, rows unsorted by value); MCP as tech_user: asc 0, 1, 10, 100, 101, 102, 102320, 103, 104, 105 (`fa-sort-alpha-asc`), desc 99 … 90 (`fa-sort-alpha-desc`) | Steps walked verbatim (no change); screenshot `BUG-DRAFT-008-2.png`; `BUG-DRAFT-008.mp4` from this run; build 1.0.7.1 read from the start page | ⏳ awaiting QA approval |

**Self-heal changes:** none (verification only; no test or assertion changed).
**Follow-ups:** confidence set to 68% (Probable, capped by open Q-INV-024); QA approval via `/finalize-bug-report`.

### Bug verification — BUG-DRAFT-009 (2026-12-11)

| Test | TC-ID | Classification | Evidence | Action taken | Result |
|---|---|---|---|---|---|
| `tests/features/inventory/location-quantities-physical.spec.ts:24` | 12-INV-LQT-01 | PRODUCT_DEFECT (unconfirmed, intermittent) + FLAKY_TIMING in the test | verify 1/3 passed, 0/3 showed the error toast: 2 failures were `locator.click` on **Search** timing out after 10 s (`ajax-loader` overlay intercepts pointer events in `LocationQuantitiesPage.submitSearch`); MCP as master_retailer: 3/3 searches `Success:true`, 1054 products, ≈20 s | Steps walked verbatim (no change; MiniProfiler panel blocked as in fixtures); build 1.0.7.1 read; confidence lowered to 40%; no video (verify videos show the overlay timeout, not the defect) | ❌ not reproduced — keep as draft, recommend `/triage-failures` |

**Self-heal changes:** none (verification only; no test or assertion changed).
**Follow-ups:** `/triage-failures` for the Search-click wait in `src/pages/location-quantities.page.ts` (`submitSearch`, wait for the loading overlay to clear); re-verify BUG-DRAFT-009 when the server is under normal and heavy load.

### Triage — RUN-20261211T142006 verify (2026-12-11)

| Test | TC-ID | Classification | Evidence | Action taken | Result |
|---|---|---|---|---|---|
| `tests/features/inventory/buy-down-vendors-manufacturers.spec.ts:59` | 08-INV-VND-03 | REQUIREMENT_DRIFT (standard REQ-GRID-001-c, not the TC) | After the new Search precondition, verify 3/3 failed at the same point: `REQ-GRID-001: second click (was asc) on "Account Number" (text) should give desc` → `icon desc but rows are unsorted`. MCP as tech_user (CWC, 143 vendors), all 15 pages read: **asc** (`fa-sort-alpha-asc`) = 84 blanks, then 0000417, 0000417, 000645 … 4105290, **410-529-0200**, 483997 … 99133, C006, C03-0011, C545, CABMD, **CAK070, CAK-4260**, CAKE00, CIN0027, MD0001, MD6447, MNMC00833; **desc** page 1 (`fa-sort-alpha-desc`) = MNMC00833, MD6447, MD0001, CIN0027, CAKE00, CAK-4260, CAK070, CABMD, C545, C03-0011 (exact reverse of asc). Values mix digits and letters, have leading zeros and blanks, and contain hyphens. Checked offline: ordinal case-insensitive order has 2 violations (`4105290 > 410-529-0200`, `CAK070 > CAK-4260`); with hyphens ignored there are 0. The server sorts with a culture-aware ("word sort") collation that ignores hyphens; `grid-sort.ts` implements REQ-GRID-001-c "ordinal", which does not cover that ("server-side collation beyond the observed rules" is out of scope). Column type `text` is correct (number/date would misread `CAK-4260`, `C03-0011`); no type, wait or data change can fix it. Not a product defect: both directions are consistent mirrors and the total stays 143 | No code change (the comparer is the shared REQ-GRID-001 oracle; standards are edited with the team). `VENDORS_SORT_COLUMNS` and the GRID-INV-07 register row unchanged (type stays text) | ⏸ awaiting team decision on REQ-GRID-001-c |

**Self-heal changes:** none (no test, locator, wait, data or assertion changed).
**Follow-ups:**
- Team decision on REQ-GRID-001-c (`qa/standards/grid-standards.md`): add the observed rule "hyphens are ignored in text order" (e.g. `CAK070` before `CAK-4260`, `4105290` before `410-529-0200`, Vendors Account Number, CWC). If accepted, the oracle change is one line in `src/components/grid-sort.ts` `sortKey` (text branch: drop `-` before lower-casing), still strict for every other character; then re-verify `buy-down-vendors-manufacturers.spec.ts:59` and the other text-sort tests 3/3.
- `/sync-test-cases`: the 08-INV-VND-03 precondition (Search with empty filters instead of on-open load) from RUN-20261211T131159 is still pending.
- The asc direction of Account Number is only icon-verified on page 1 (10 blanks); only the desc step checks rows.

## RUN-20261211T142245 — FAILED

| Field | Value |
|---|---|
| Started | 2026-12-11T14:22:46.970Z |
| Duration | 469.3s |
| Suite / grep | `@inv` |
| Environment | qa |
| Passed / Failed / Flaky / Skipped / Did not run | 30 / 9 / 1 / 0 / 0 |

| Phase | Status | Passed / Failed / Flaky / Skipped / Did not run |
|---|---|---|
| parallel | failed | 30 / 9 / 1 / 0 / 0 |
| serial | passed | 0 / 0 / 0 / 0 / 0 |

**Failures** (pending triage):

- [ ] `tests/features/inventory/buy-down-vendors-manufacturers.spec.ts:40` — chromium › features\inventory\buy-down-vendors-manufacturers.spec.ts › Group 07 - Buy Down and Price Changes › 07-INV-BDN-05: Buy Down search with no match shows an informational message (chromium) [07-INV-BDN-05]
- [ ] `tests/features/inventory/buy-down-vendors-manufacturers.spec.ts:75` — chromium › features\inventory\buy-down-vendors-manufacturers.spec.ts › Group 08 - Vendors › 08-INV-VND-04: Vendors search with no match shows an informational message (chromium) [08-INV-VND-04]
- [ ] `tests/features/inventory/buy-down-vendors-manufacturers.spec.ts:59` — chromium › features\inventory\buy-down-vendors-manufacturers.spec.ts › Group 08 - Vendors › 08-INV-VND-03: Vendors grid columns sort and toggle (chromium) [08-INV-VND-03]
- [ ] `tests/features/inventory/location-quantities-physical.spec.ts:24` — chromium › features\inventory\location-quantities-physical.spec.ts › Group 12 - Location Quantities › 12-INV-LQT-01: Location Quantities is empty until Search, then shows per-location quantities (chromium) [12-INV-LQT-01]
- [ ] `tests/features/inventory/price-check.spec.ts:91` — chromium › features\inventory\price-check.spec.ts › Group 04 - Price Check/Change › 04-INV-PRC-08: Price Check search with no match shows an informational message (chromium) [04-INV-PRC-08]
- [ ] `tests/features/inventory/product-quick-add.spec.ts:59` — chromium › features\inventory\product-quick-add.spec.ts › Group 03 - Product Quick Add › 03-INV-QAD-10: Quick Add lookup with an unknown Item Code shows an informational message (chromium) [03-INV-QAD-10]
- [ ] `tests/features/inventory/products.spec.ts:24` — chromium › features\inventory\products.spec.ts › Group 02 - Products search and grid › 02-INV-PRD-01: Products page shows all filters and buttons (chromium) [02-INV-PRD-01]
- [ ] `tests/features/inventory/products.spec.ts:173` — chromium › features\inventory\products.spec.ts › Group 02 - Products search and grid › 02-INV-PRD-13: Search with an Item Code that matches nothing (chromium) [02-INV-PRD-13]
- [ ] `tests/features/inventory/purchase-orders-transfers.spec.ts:16` — chromium › features\inventory\purchase-orders-transfers.spec.ts › Group 05 - Purchase Orders › 05-INV-PO-06: Purchase Orders grid columns sort and toggle (chromium) [05-INV-PO-06]

**Flaky** (passed on retry):

- `tests/features/inventory/price-check.spec.ts:69` — chromium › features\inventory\price-check.spec.ts › Group 04 - Price Check/Change › 04-INV-PRC-07: Price Check Search Results columns sort and toggle

## RUN-20261211T152649 — FAILED

| Field | Value |
|---|---|
| Started | 2026-12-11T15:26:51.387Z |
| Duration | 495.4s |
| Suite / grep | `@inv` |
| Environment | qa |
| Passed / Failed / Flaky / Skipped / Did not run | 30 / 9 / 1 / 0 / 0 |

| Phase | Status | Passed / Failed / Flaky / Skipped / Did not run |
|---|---|---|
| parallel | failed | 30 / 9 / 1 / 0 / 0 |
| serial | passed | 0 / 0 / 0 / 0 / 0 |

**Failures** (pending triage):

- [ ] `tests/features/inventory/buy-down-vendors-manufacturers.spec.ts:40` — chromium › features\inventory\buy-down-vendors-manufacturers.spec.ts › Group 07 - Buy Down and Price Changes › 07-INV-BDN-05: Buy Down search with no match shows an informational message (chromium) [07-INV-BDN-05]
- [ ] `tests/features/inventory/buy-down-vendors-manufacturers.spec.ts:75` — chromium › features\inventory\buy-down-vendors-manufacturers.spec.ts › Group 08 - Vendors › 08-INV-VND-04: Vendors search with no match shows an informational message (chromium) [08-INV-VND-04]
- [ ] `tests/features/inventory/inventory-snapshot.spec.ts:111` — chromium › features\inventory\inventory-snapshot.spec.ts › Group 11 - Inventory Snapshot › Tech User (Cake & Wedding Cottage) › 11-INV-SNP-05: Inventory Snapshot grid columns sort and toggle (chromium) [11-INV-SNP-05]
- [ ] `tests/features/inventory/location-quantities-physical.spec.ts:24` — chromium › features\inventory\location-quantities-physical.spec.ts › Group 12 - Location Quantities › 12-INV-LQT-01: Location Quantities is empty until Search, then shows per-location quantities (chromium) [12-INV-LQT-01]
- [ ] `tests/features/inventory/product-quick-add.spec.ts:59` — chromium › features\inventory\product-quick-add.spec.ts › Group 03 - Product Quick Add › 03-INV-QAD-10: Quick Add lookup with an unknown Item Code shows an informational message (chromium) [03-INV-QAD-10]
- [ ] `tests/features/inventory/price-check.spec.ts:91` — chromium › features\inventory\price-check.spec.ts › Group 04 - Price Check/Change › 04-INV-PRC-08: Price Check search with no match shows an informational message (chromium) [04-INV-PRC-08]
- [ ] `tests/features/inventory/products.spec.ts:137` — chromium › features\inventory\products.spec.ts › Group 02 - Products search and grid › 02-INV-PRD-10: Select Categories and Multi-Category choose several categories (chromium) [02-INV-PRD-10]
- [ ] `tests/features/inventory/products.spec.ts:173` — chromium › features\inventory\products.spec.ts › Group 02 - Products search and grid › 02-INV-PRD-13: Search with an Item Code that matches nothing (chromium) [02-INV-PRD-13]
- [ ] `tests/features/inventory/purchase-orders-transfers.spec.ts:16` — chromium › features\inventory\purchase-orders-transfers.spec.ts › Group 05 - Purchase Orders › 05-INV-PO-06: Purchase Orders grid columns sort and toggle (chromium) [05-INV-PO-06]

**Flaky** (passed on retry):

- `tests/features/inventory/price-check.spec.ts:14` — chromium › features\inventory\price-check.spec.ts › Group 04 - Price Check/Change › 04-INV-PRC-02: Full Product Search filters and Reset in Price Check

## RUN-20261211T154431 — FAILED

| Field | Value |
|---|---|
| Started | 2026-12-11T15:44:33.198Z |
| Duration | 520.9s |
| Suite / grep | `@inv` |
| Environment | qa |
| Passed / Failed / Flaky / Skipped / Did not run | 31 / 8 / 1 / 0 / 0 |

| Phase | Status | Passed / Failed / Flaky / Skipped / Did not run |
|---|---|---|
| parallel | failed | 31 / 8 / 1 / 0 / 0 |
| serial | passed | 0 / 0 / 0 / 0 / 0 |

**Failures** (pending triage):

- [ ] `tests/features/inventory/buy-down-vendors-manufacturers.spec.ts:40` — chromium › features\inventory\buy-down-vendors-manufacturers.spec.ts › Group 07 - Buy Down and Price Changes › 07-INV-BDN-05: Buy Down search with no match shows an informational message (chromium) [07-INV-BDN-05]
- [ ] `tests/features/inventory/buy-down-vendors-manufacturers.spec.ts:75` — chromium › features\inventory\buy-down-vendors-manufacturers.spec.ts › Group 08 - Vendors › 08-INV-VND-04: Vendors search with no match shows an informational message (chromium) [08-INV-VND-04]
- [ ] `tests/features/inventory/location-quantities-physical.spec.ts:24` — chromium › features\inventory\location-quantities-physical.spec.ts › Group 12 - Location Quantities › 12-INV-LQT-01: Location Quantities is empty until Search, then shows per-location quantities (chromium) [12-INV-LQT-01]
- [ ] `tests/features/inventory/price-check.spec.ts:91` — chromium › features\inventory\price-check.spec.ts › Group 04 - Price Check/Change › 04-INV-PRC-08: Price Check search with no match shows an informational message (chromium) [04-INV-PRC-08]
- [ ] `tests/features/inventory/product-quick-add.spec.ts:39` — chromium › features\inventory\product-quick-add.spec.ts › Group 03 - Product Quick Add › 03-INV-QAD-09: Quick Add Search Results columns sort and toggle (chromium) [03-INV-QAD-09]
- [ ] `tests/features/inventory/product-quick-add.spec.ts:59` — chromium › features\inventory\product-quick-add.spec.ts › Group 03 - Product Quick Add › 03-INV-QAD-10: Quick Add lookup with an unknown Item Code shows an informational message (chromium) [03-INV-QAD-10]
- [ ] `tests/features/inventory/products.spec.ts:173` — chromium › features\inventory\products.spec.ts › Group 02 - Products search and grid › 02-INV-PRD-13: Search with an Item Code that matches nothing (chromium) [02-INV-PRD-13]
- [ ] `tests/features/inventory/purchase-orders-transfers.spec.ts:16` — chromium › features\inventory\purchase-orders-transfers.spec.ts › Group 05 - Purchase Orders › 05-INV-PO-06: Purchase Orders grid columns sort and toggle (chromium) [05-INV-PO-06]

**Flaky** (passed on retry):

- `tests/features/inventory/inventory-snapshot.spec.ts:111` — chromium › features\inventory\inventory-snapshot.spec.ts › Group 11 - Inventory Snapshot › Tech User (Cake & Wedding Cottage) › 11-INV-SNP-05: Inventory Snapshot grid columns sort and toggle

## RUN-20261211T161332 — FAILED

| Field | Value |
|---|---|
| Started | 2026-12-11T16:13:34.054Z |
| Duration | 544.8s |
| Suite / grep | `@inv` |
| Environment | qa |
| Passed / Failed / Flaky / Skipped / Did not run | 35 / 7 / 4 / 0 / 0 |

| Phase | Status | Passed / Failed / Flaky / Skipped / Did not run |
|---|---|---|
| parallel | failed | 35 / 7 / 4 / 0 / 0 |
| serial | passed | 0 / 0 / 0 / 0 / 0 |

**Failures** (pending triage):

- [ ] `tests/features/inventory/buy-down-vendors-manufacturers.spec.ts:40` — chromium › features\inventory\buy-down-vendors-manufacturers.spec.ts › Group 07 - Buy Down and Price Changes › 07-INV-BDN-05: Buy Down search with no match shows an informational message (chromium) [07-INV-BDN-05]
- [ ] `tests/features/inventory/buy-down-vendors-manufacturers.spec.ts:75` — chromium › features\inventory\buy-down-vendors-manufacturers.spec.ts › Group 08 - Vendors › 08-INV-VND-04: Vendors search with no match shows an informational message (chromium) [08-INV-VND-04]
- [ ] `tests/features/inventory/location-quantities-physical.spec.ts:24` — chromium › features\inventory\location-quantities-physical.spec.ts › Group 12 - Location Quantities › 12-INV-LQT-01: Location Quantities is empty until Search, then shows per-location quantities (chromium) [12-INV-LQT-01]
- [ ] `tests/features/inventory/price-check.spec.ts:91` — chromium › features\inventory\price-check.spec.ts › Group 04 - Price Check/Change › 04-INV-PRC-08: Price Check search with no match shows an informational message (chromium) [04-INV-PRC-08]
- [ ] `tests/features/inventory/product-quick-add.spec.ts:59` — chromium › features\inventory\product-quick-add.spec.ts › Group 03 - Product Quick Add › 03-INV-QAD-10: Quick Add lookup with an unknown Item Code shows an informational message (chromium) [03-INV-QAD-10]
- [ ] `tests/features/inventory/products.spec.ts:173` — chromium › features\inventory\products.spec.ts › Group 02 - Products search and grid › 02-INV-PRD-13: Search with an Item Code that matches nothing (chromium) [02-INV-PRD-13]
- [ ] `tests/features/inventory/purchase-orders-transfers.spec.ts:16` — chromium › features\inventory\purchase-orders-transfers.spec.ts › Group 05 - Purchase Orders › 05-INV-PO-06: Purchase Orders grid columns sort and toggle (chromium) [05-INV-PO-06]

**Flaky** (passed on retry):

- `tests/auth/auth.setup.ts:76` — setup › auth\auth.setup.ts › authenticate as super_user
- `tests/auth/auth.setup.ts:76` — setup › auth\auth.setup.ts › authenticate as master_retailer
- `tests/features/inventory/price-check.spec.ts:14` — chromium › features\inventory\price-check.spec.ts › Group 04 - Price Check/Change › 04-INV-PRC-02: Full Product Search filters and Reset in Price Check
- `tests/features/inventory/products.spec.ts:24` — chromium › features\inventory\products.spec.ts › Group 02 - Products search and grid › 02-INV-PRD-01: Products page shows all filters and buttons
