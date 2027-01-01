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

- [x] `tests/features/home-navigation/session-cookies.spec.ts:57` — chromium › features\home-navigation\session-cookies.spec.ts › Group 02 - Navbar and user menu › 02-HOME-NAV-21: Sign-in cookie is not accepted after sign out (chromium) [02-HOME-NAV-21]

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

- [x] `tests/features/home-navigation/session-cookies.spec.ts:57` — chromium › features\home-navigation\session-cookies.spec.ts › Group 02 - Navbar and user menu › 02-HOME-NAV-21: Sign-in cookie is not accepted after sign out (chromium) [02-HOME-NAV-21]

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

## RUN-20261214T071104 — FAILED

| Field | Value |
|---|---|
| Started | 2026-12-14T07:11:06.934Z |
| Duration | 153.4s |
| Suite / grep | `@cus` |
| Environment | qa |
| Passed / Failed / Flaky / Skipped / Did not run | 5 / 1 / 3 / 0 / 46 |

| Phase | Status | Passed / Failed / Flaky / Skipped / Did not run |
|---|---|---|
| parallel | failed | 5 / 1 / 3 / 0 / 46 |
| serial | passed | 0 / 0 / 0 / 0 / 0 |

**Failures** (pending triage):

- [ ] `tests/setup/qa-setup.setup.ts:30` — qa-setup › setup\qa-setup.setup.ts › Group 07 - QA setup prerequisites › 07-SU-SET-01: SETUP-01: Orders is enabled for Cake & Wedding Cottage (qa-setup) [07-SU-SET-01]

**Flaky** (passed on retry):

- `tests/auth/auth.setup.ts:76` — setup › auth\auth.setup.ts › authenticate as tech_user
- `tests/auth/auth.setup.ts:76` — setup › auth\auth.setup.ts › authenticate as non_tech_user
- `tests/setup/qa-setup.setup.ts:71` — qa-setup › setup\qa-setup.setup.ts › Group 07 - QA setup prerequisites › 07-SU-SET-02: SETUP-02: Operational modules are enabled for Evolve

**Did not run** (blocked):

- `tests/features/customers/add-customer.spec.ts:12` — chromium › features\customers\add-customer.spec.ts › Group 04 - Add customer › 04-CUS-ADD-01: Add opens the new-customer form (chromium)
- `tests/features/customers/configuration-grids.spec.ts:15` — chromium › features\customers\configuration-grids.spec.ts › Group 06 - Customer configuration grids › 06-CUS-CFG-01: Additional Contact Custom Roles empty state (chromium)
- `tests/features/customers/configuration-grids.spec.ts:27` — chromium › features\customers\configuration-grids.spec.ts › Group 06 - Customer configuration grids › 06-CUS-CFG-02: Custom Fields for Customer empty state (chromium)
- `tests/features/customers/filters.spec.ts:32` — chromium › features\customers\filters.spec.ts › Group 02 - Filters and search › Tech User (Cake & Wedding Cottage) › 02-CUS-FLT-01: Filter panel at CWC (chromium)
- `tests/features/customers/filters.spec.ts:63` — chromium › features\customers\filters.spec.ts › Group 02 - Filters and search › Tech User (Cake & Wedding Cottage) › 02-CUS-FLT-03: Search by Account # (chromium)
- `tests/features/customers/filters.spec.ts:95` — chromium › features\customers\filters.spec.ts › Group 02 - Filters and search › Tech User (Cake & Wedding Cottage) › 02-CUS-FLT-04: Search by name fragment (chromium)
- `tests/features/customers/filters.spec.ts:121` — chromium › features\customers\filters.spec.ts › Group 02 - Filters and search › Tech User (Cake & Wedding Cottage) › 02-CUS-FLT-05: Search by Phone Number and Email (chromium)
- `tests/features/customers/filters.spec.ts:146` — chromium › features\customers\filters.spec.ts › Group 02 - Filters and search › Tech User (Cake & Wedding Cottage) › 02-CUS-FLT-06: Filter by Status and Price Level (chromium)
- `tests/features/customers/filters.spec.ts:176` — chromium › features\customers\filters.spec.ts › Group 02 - Filters and search › Tech User (Cake & Wedding Cottage) › 02-CUS-FLT-07: Combine two filters (chromium)
- `tests/features/customers/filters.spec.ts:205` — chromium › features\customers\filters.spec.ts › Group 02 - Filters and search › Tech User (Cake & Wedding Cottage) › 02-CUS-FLT-09: Reset clears the filters (chromium)
- `tests/features/customers/filters.spec.ts:237` — chromium › features\customers\filters.spec.ts › Group 02 - Filters and search › Tech User (Cake & Wedding Cottage) › 02-CUS-FLT-10: Search with no match (chromium)
- `tests/features/customers/filters.spec.ts:254` — chromium › features\customers\filters.spec.ts › Group 02 - Filters and search › Tech User (Cake & Wedding Cottage) › 02-CUS-FLT-11: Special characters in the name filter (chromium)
- `tests/features/customers/filters.spec.ts:279` — chromium › features\customers\filters.spec.ts › Group 02 - Filters and search › Tech User (Cake & Wedding Cottage) › 02-CUS-FLT-12: Partial, case and whitespace handling of the name search (chromium)
- `tests/features/customers/filters.spec.ts:302` — chromium › features\customers\filters.spec.ts › Group 02 - Filters and search › Tech User (Cake & Wedding Cottage) › 02-CUS-FLT-13: Phone Number and invalid Email input (chromium)
- `tests/features/customers/filters.spec.ts:331` — chromium › features\customers\filters.spec.ts › Group 02 - Filters and search › Tech User (Cake & Wedding Cottage) › 02-CUS-FLT-14: Customer Since boundary and invalid dates (chromium)
- `tests/features/customers/filters.spec.ts:360` — chromium › features\customers\filters.spec.ts › Group 02 - Filters and search › Tech User (Cake & Wedding Cottage) › 02-CUS-FLT-15: Filters are keyboard-operable and labelled (chromium)
- `tests/features/customers/filters.spec.ts:392` — chromium › features\customers\filters.spec.ts › Group 02 - Filters and search › Tech User (Cake & Wedding Cottage) › 02-CUS-FLT-16: Double-click Search and refresh after a search (chromium)
- `tests/features/customers/filters.spec.ts:415` — chromium › features\customers\filters.spec.ts › Group 02 - Filters and search › Tech User (Cake & Wedding Cottage) › 02-CUS-FLT-17: Letter bar filters by first letter (chromium)
- `tests/features/customers/filters.spec.ts:444` — chromium › features\customers\filters.spec.ts › Group 02 - Filters and search › Tech User (Cake & Wedding Cottage) › 02-CUS-FLT-18: Name Search Options switch the matched name fields (chromium)
- `tests/features/customers/filters.spec.ts:484` — chromium › features\customers\filters.spec.ts › Group 02 - Filters and search › Master Retailer (Distribu-HQ) › 02-CUS-FLT-02: Filter panel at Distribu-HQ (chromium)
- `tests/features/customers/filters.spec.ts:515` — chromium › features\customers\filters.spec.ts › Group 02 - Filters and search › Master Retailer (Distribu-HQ) › 02-CUS-FLT-08: Filter by Created At Location at Distribu-HQ (chromium)
- `tests/features/customers/filters.spec.ts:539` — chromium › features\customers\filters.spec.ts › Group 02 - Filters and search › Master Retailer (Distribu-HQ) › 02-CUS-FLT-20: Filter by State at Distribu-HQ (chromium)
- `tests/features/customers/filters.spec.ts:577` — chromium › features\customers\filters.spec.ts › Group 02 - Filters and search › Sub Retailer 1 (Evolve) › 02-CUS-FLT-19: Filter panel at Evolve (chromium)
- `tests/features/customers/grid-options-export.spec.ts:30` — chromium › features\customers\grid-options-export.spec.ts › Group 03 - Grid options and export › Tech User (Cake & Wedding Cottage) › 03-CUS-GRD-01: Grid Options panel offers the column toggles (chromium)
- `tests/features/customers/grid-options-export.spec.ts:47` — chromium › features\customers\grid-options-export.spec.ts › Group 03 - Grid options and export › Tech User (Cake & Wedding Cottage) › 03-CUS-GRD-04: Show Loyalty Points is offered at CWC (chromium)
- `tests/features/customers/grid-options-export.spec.ts:60` — chromium › features\customers\grid-options-export.spec.ts › Group 03 - Grid options and export › Tech User (Cake & Wedding Cottage) › 03-CUS-GRD-09: Export Grid downloads a file (chromium)
- `tests/features/customers/grid-options-export.spec.ts:82` — chromium › features\customers\grid-options-export.spec.ts › Group 03 - Grid options and export › Tech User (Cake & Wedding Cottage) › 03-CUS-GRD-10: Export Grid with an empty result (chromium)
- `tests/features/customers/grid-options-export.spec.ts:101` — chromium › features\customers\grid-options-export.spec.ts › Group 03 - Grid options and export › Tech User (Cake & Wedding Cottage) › 03-CUS-GRD-11: Double-click Export Grid (chromium)
- `tests/features/customers/grid-options-export.spec.ts:121` — chromium › features\customers\grid-options-export.spec.ts › Group 03 - Grid options and export › Master Retailer (Distribu-HQ) › 03-CUS-GRD-05: Show Location is offered at Distribu-HQ (chromium)
- `tests/features/customers/landing-list.spec.ts:25` — chromium › features\customers\landing-list.spec.ts › Group 01 - Customers landing and list page › Tech User (Cake & Wedding Cottage) › 01-CUS-LST-01: Customers landing page as Tech User (chromium)
- `tests/features/customers/landing-list.spec.ts:40` — chromium › features\customers\landing-list.spec.ts › Group 01 - Customers landing and list page › Tech User (Cake & Wedding Cottage) › 01-CUS-LST-04: Customer List opens (chromium)
- `tests/features/customers/landing-list.spec.ts:52` — chromium › features\customers\landing-list.spec.ts › Group 01 - Customers landing and list page › Tech User (Cake & Wedding Cottage) › 01-CUS-LST-05: Customer List action buttons (chromium)
- `tests/features/customers/landing-list.spec.ts:75` — chromium › features\customers\landing-list.spec.ts › Group 01 - Customers landing and list page › Tech User (Cake & Wedding Cottage) › 01-CUS-LST-06: Age Verification is not offered at CWC (chromium)
- `tests/features/customers/landing-list.spec.ts:93` — chromium › features\customers\landing-list.spec.ts › Group 01 - Customers landing and list page › Tech User (Cake & Wedding Cottage) › 01-CUS-LST-11: Customer List columns sort and toggle (chromium)
- `tests/features/customers/landing-list.spec.ts:121` — chromium › features\customers\landing-list.spec.ts › Group 01 - Customers landing and list page › Tech User (Cake & Wedding Cottage) › 01-CUS-LST-14: Account # opens the customer record in a new tab (chromium)
- `tests/features/customers/landing-list.spec.ts:151` — chromium › features\customers\landing-list.spec.ts › Group 01 - Customers landing and list page › Non-Tech User (Cake & Wedding Cottage) › 01-CUS-LST-02: Customers landing page as Non-Tech User (chromium)
- `tests/features/customers/landing-list.spec.ts:168` — chromium › features\customers\landing-list.spec.ts › Group 01 - Customers landing and list page › Master Retailer (Distribu-HQ) › 01-CUS-LST-03: Customers landing page as Master Retailer (chromium)
- `tests/features/customers/landing-list.spec.ts:181` — chromium › features\customers\landing-list.spec.ts › Group 01 - Customers landing and list page › Master Retailer (Distribu-HQ) › 01-CUS-LST-07: Out-of-scope sub-modules are not listed at Distribu-HQ (chromium)
- `tests/features/customers/landing-list.spec.ts:198` — chromium › features\customers\landing-list.spec.ts › Group 01 - Customers landing and list page › Sub Retailer 1 (Evolve) › 01-CUS-LST-09: Direct URL to Customers as Sub Retailer 1 (chromium)
- `tests/features/customers/landing-list.spec.ts:211` — chromium › features\customers\landing-list.spec.ts › Group 01 - Customers landing and list page › Sub Retailer 1 (Evolve) › 01-CUS-LST-13: Customers is available for Sub Retailer 1 after SETUP-02 (chromium)
- `tests/features/customers/landing-list.spec.ts:240` — chromium › features\customers\landing-list.spec.ts › Group 01 - Customers landing and list page › Unauthenticated visitor › 01-CUS-LST-10: Unauthenticated direct URL redirects to sign-in (chromium)
- `tests/features/customers/payments-ar-summary.spec.ts:15` — chromium › features\customers\payments-ar-summary.spec.ts › Group 07 - Customer Payments grid › 07-CUS-PAY-01: Customer Payments empty state (chromium)
- `tests/features/customers/payments-ar-summary.spec.ts:40` — chromium › features\customers\payments-ar-summary.spec.ts › Group 08 - Accounts Receivable Summary grid › 08-CUS-ARS-01: Accounts Receivable Summary columns sort (chromium)
- `tests/features/customers/prospects.spec.ts:13` — chromium › features\customers\prospects.spec.ts › Group 05 - Prospect List › 05-CUS-PRS-01: Prospect List opens (chromium)
- `tests/features/customers/prospects.spec.ts:38` — chromium › features\customers\prospects.spec.ts › Group 05 - Prospect List › 05-CUS-PRS-02: Prospects columns sort and toggle (chromium)
- `tests/features/customers/prospects.spec.ts:54` — chromium › features\customers\prospects.spec.ts › Group 05 - Prospect List › 05-CUS-PRS-03: Prospects search with no match (chromium)

## RUN-20261214T071356 — FAILED

| Field | Value |
|---|---|
| Started | 2026-12-14T07:13:58.089Z |
| Duration | 83.9s |
| Suite / grep | `@cus` |
| Environment | qa |
| Passed / Failed / Flaky / Skipped / Did not run | 2 / 1 / 0 / 0 / 46 |

| Phase | Status | Passed / Failed / Flaky / Skipped / Did not run |
|---|---|---|
| parallel | failed | 2 / 1 / 0 / 0 / 46 |
| serial | passed | 0 / 0 / 0 / 0 / 0 |

**Failures** (pending triage):

- [x] `tests/setup/qa-setup.setup.ts:30` — qa-setup › setup\qa-setup.setup.ts › Group 07 - QA setup prerequisites › 07-SU-SET-01: SETUP-01: Orders is enabled for Cake & Wedding Cottage (qa-setup) [07-SU-SET-01]

**Did not run** (blocked):

- `tests/features/customers/add-customer.spec.ts:12` — chromium › features\customers\add-customer.spec.ts › Group 04 - Add customer › 04-CUS-ADD-01: Add opens the new-customer form (chromium)
- `tests/features/customers/configuration-grids.spec.ts:15` — chromium › features\customers\configuration-grids.spec.ts › Group 06 - Customer configuration grids › 06-CUS-CFG-01: Additional Contact Custom Roles empty state (chromium)
- `tests/features/customers/configuration-grids.spec.ts:27` — chromium › features\customers\configuration-grids.spec.ts › Group 06 - Customer configuration grids › 06-CUS-CFG-02: Custom Fields for Customer empty state (chromium)
- `tests/features/customers/filters.spec.ts:32` — chromium › features\customers\filters.spec.ts › Group 02 - Filters and search › Tech User (Cake & Wedding Cottage) › 02-CUS-FLT-01: Filter panel at CWC (chromium)
- `tests/features/customers/filters.spec.ts:63` — chromium › features\customers\filters.spec.ts › Group 02 - Filters and search › Tech User (Cake & Wedding Cottage) › 02-CUS-FLT-03: Search by Account # (chromium)
- `tests/features/customers/filters.spec.ts:95` — chromium › features\customers\filters.spec.ts › Group 02 - Filters and search › Tech User (Cake & Wedding Cottage) › 02-CUS-FLT-04: Search by name fragment (chromium)
- `tests/features/customers/filters.spec.ts:121` — chromium › features\customers\filters.spec.ts › Group 02 - Filters and search › Tech User (Cake & Wedding Cottage) › 02-CUS-FLT-05: Search by Phone Number and Email (chromium)
- `tests/features/customers/filters.spec.ts:146` — chromium › features\customers\filters.spec.ts › Group 02 - Filters and search › Tech User (Cake & Wedding Cottage) › 02-CUS-FLT-06: Filter by Status and Price Level (chromium)
- `tests/features/customers/filters.spec.ts:176` — chromium › features\customers\filters.spec.ts › Group 02 - Filters and search › Tech User (Cake & Wedding Cottage) › 02-CUS-FLT-07: Combine two filters (chromium)
- `tests/features/customers/filters.spec.ts:205` — chromium › features\customers\filters.spec.ts › Group 02 - Filters and search › Tech User (Cake & Wedding Cottage) › 02-CUS-FLT-09: Reset clears the filters (chromium)
- `tests/features/customers/filters.spec.ts:237` — chromium › features\customers\filters.spec.ts › Group 02 - Filters and search › Tech User (Cake & Wedding Cottage) › 02-CUS-FLT-10: Search with no match (chromium)
- `tests/features/customers/filters.spec.ts:254` — chromium › features\customers\filters.spec.ts › Group 02 - Filters and search › Tech User (Cake & Wedding Cottage) › 02-CUS-FLT-11: Special characters in the name filter (chromium)
- `tests/features/customers/filters.spec.ts:279` — chromium › features\customers\filters.spec.ts › Group 02 - Filters and search › Tech User (Cake & Wedding Cottage) › 02-CUS-FLT-12: Partial, case and whitespace handling of the name search (chromium)
- `tests/features/customers/filters.spec.ts:302` — chromium › features\customers\filters.spec.ts › Group 02 - Filters and search › Tech User (Cake & Wedding Cottage) › 02-CUS-FLT-13: Phone Number and invalid Email input (chromium)
- `tests/features/customers/filters.spec.ts:331` — chromium › features\customers\filters.spec.ts › Group 02 - Filters and search › Tech User (Cake & Wedding Cottage) › 02-CUS-FLT-14: Customer Since boundary and invalid dates (chromium)
- `tests/features/customers/filters.spec.ts:360` — chromium › features\customers\filters.spec.ts › Group 02 - Filters and search › Tech User (Cake & Wedding Cottage) › 02-CUS-FLT-15: Filters are keyboard-operable and labelled (chromium)
- `tests/features/customers/filters.spec.ts:392` — chromium › features\customers\filters.spec.ts › Group 02 - Filters and search › Tech User (Cake & Wedding Cottage) › 02-CUS-FLT-16: Double-click Search and refresh after a search (chromium)
- `tests/features/customers/filters.spec.ts:415` — chromium › features\customers\filters.spec.ts › Group 02 - Filters and search › Tech User (Cake & Wedding Cottage) › 02-CUS-FLT-17: Letter bar filters by first letter (chromium)
- `tests/features/customers/filters.spec.ts:444` — chromium › features\customers\filters.spec.ts › Group 02 - Filters and search › Tech User (Cake & Wedding Cottage) › 02-CUS-FLT-18: Name Search Options switch the matched name fields (chromium)
- `tests/features/customers/filters.spec.ts:484` — chromium › features\customers\filters.spec.ts › Group 02 - Filters and search › Master Retailer (Distribu-HQ) › 02-CUS-FLT-02: Filter panel at Distribu-HQ (chromium)
- `tests/features/customers/filters.spec.ts:515` — chromium › features\customers\filters.spec.ts › Group 02 - Filters and search › Master Retailer (Distribu-HQ) › 02-CUS-FLT-08: Filter by Created At Location at Distribu-HQ (chromium)
- `tests/features/customers/filters.spec.ts:539` — chromium › features\customers\filters.spec.ts › Group 02 - Filters and search › Master Retailer (Distribu-HQ) › 02-CUS-FLT-20: Filter by State at Distribu-HQ (chromium)
- `tests/features/customers/filters.spec.ts:577` — chromium › features\customers\filters.spec.ts › Group 02 - Filters and search › Sub Retailer 1 (Evolve) › 02-CUS-FLT-19: Filter panel at Evolve (chromium)
- `tests/features/customers/grid-options-export.spec.ts:30` — chromium › features\customers\grid-options-export.spec.ts › Group 03 - Grid options and export › Tech User (Cake & Wedding Cottage) › 03-CUS-GRD-01: Grid Options panel offers the column toggles (chromium)
- `tests/features/customers/grid-options-export.spec.ts:47` — chromium › features\customers\grid-options-export.spec.ts › Group 03 - Grid options and export › Tech User (Cake & Wedding Cottage) › 03-CUS-GRD-04: Show Loyalty Points is offered at CWC (chromium)
- `tests/features/customers/grid-options-export.spec.ts:60` — chromium › features\customers\grid-options-export.spec.ts › Group 03 - Grid options and export › Tech User (Cake & Wedding Cottage) › 03-CUS-GRD-09: Export Grid downloads a file (chromium)
- `tests/features/customers/grid-options-export.spec.ts:82` — chromium › features\customers\grid-options-export.spec.ts › Group 03 - Grid options and export › Tech User (Cake & Wedding Cottage) › 03-CUS-GRD-10: Export Grid with an empty result (chromium)
- `tests/features/customers/grid-options-export.spec.ts:101` — chromium › features\customers\grid-options-export.spec.ts › Group 03 - Grid options and export › Tech User (Cake & Wedding Cottage) › 03-CUS-GRD-11: Double-click Export Grid (chromium)
- `tests/features/customers/grid-options-export.spec.ts:121` — chromium › features\customers\grid-options-export.spec.ts › Group 03 - Grid options and export › Master Retailer (Distribu-HQ) › 03-CUS-GRD-05: Show Location is offered at Distribu-HQ (chromium)
- `tests/features/customers/landing-list.spec.ts:25` — chromium › features\customers\landing-list.spec.ts › Group 01 - Customers landing and list page › Tech User (Cake & Wedding Cottage) › 01-CUS-LST-01: Customers landing page as Tech User (chromium)
- `tests/features/customers/landing-list.spec.ts:40` — chromium › features\customers\landing-list.spec.ts › Group 01 - Customers landing and list page › Tech User (Cake & Wedding Cottage) › 01-CUS-LST-04: Customer List opens (chromium)
- `tests/features/customers/landing-list.spec.ts:52` — chromium › features\customers\landing-list.spec.ts › Group 01 - Customers landing and list page › Tech User (Cake & Wedding Cottage) › 01-CUS-LST-05: Customer List action buttons (chromium)
- `tests/features/customers/landing-list.spec.ts:75` — chromium › features\customers\landing-list.spec.ts › Group 01 - Customers landing and list page › Tech User (Cake & Wedding Cottage) › 01-CUS-LST-06: Age Verification is not offered at CWC (chromium)
- `tests/features/customers/landing-list.spec.ts:93` — chromium › features\customers\landing-list.spec.ts › Group 01 - Customers landing and list page › Tech User (Cake & Wedding Cottage) › 01-CUS-LST-11: Customer List columns sort and toggle (chromium)
- `tests/features/customers/landing-list.spec.ts:121` — chromium › features\customers\landing-list.spec.ts › Group 01 - Customers landing and list page › Tech User (Cake & Wedding Cottage) › 01-CUS-LST-14: Account # opens the customer record in a new tab (chromium)
- `tests/features/customers/landing-list.spec.ts:151` — chromium › features\customers\landing-list.spec.ts › Group 01 - Customers landing and list page › Non-Tech User (Cake & Wedding Cottage) › 01-CUS-LST-02: Customers landing page as Non-Tech User (chromium)
- `tests/features/customers/landing-list.spec.ts:168` — chromium › features\customers\landing-list.spec.ts › Group 01 - Customers landing and list page › Master Retailer (Distribu-HQ) › 01-CUS-LST-03: Customers landing page as Master Retailer (chromium)
- `tests/features/customers/landing-list.spec.ts:181` — chromium › features\customers\landing-list.spec.ts › Group 01 - Customers landing and list page › Master Retailer (Distribu-HQ) › 01-CUS-LST-07: Out-of-scope sub-modules are not listed at Distribu-HQ (chromium)
- `tests/features/customers/landing-list.spec.ts:198` — chromium › features\customers\landing-list.spec.ts › Group 01 - Customers landing and list page › Sub Retailer 1 (Evolve) › 01-CUS-LST-09: Direct URL to Customers as Sub Retailer 1 (chromium)
- `tests/features/customers/landing-list.spec.ts:211` — chromium › features\customers\landing-list.spec.ts › Group 01 - Customers landing and list page › Sub Retailer 1 (Evolve) › 01-CUS-LST-13: Customers is available for Sub Retailer 1 after SETUP-02 (chromium)
- `tests/features/customers/landing-list.spec.ts:240` — chromium › features\customers\landing-list.spec.ts › Group 01 - Customers landing and list page › Unauthenticated visitor › 01-CUS-LST-10: Unauthenticated direct URL redirects to sign-in (chromium)
- `tests/features/customers/payments-ar-summary.spec.ts:15` — chromium › features\customers\payments-ar-summary.spec.ts › Group 07 - Customer Payments grid › 07-CUS-PAY-01: Customer Payments empty state (chromium)
- `tests/features/customers/payments-ar-summary.spec.ts:40` — chromium › features\customers\payments-ar-summary.spec.ts › Group 08 - Accounts Receivable Summary grid › 08-CUS-ARS-01: Accounts Receivable Summary columns sort (chromium)
- `tests/features/customers/prospects.spec.ts:13` — chromium › features\customers\prospects.spec.ts › Group 05 - Prospect List › 05-CUS-PRS-01: Prospect List opens (chromium)
- `tests/features/customers/prospects.spec.ts:38` — chromium › features\customers\prospects.spec.ts › Group 05 - Prospect List › 05-CUS-PRS-02: Prospects columns sort and toggle (chromium)
- `tests/features/customers/prospects.spec.ts:54` — chromium › features\customers\prospects.spec.ts › Group 05 - Prospect List › 05-CUS-PRS-03: Prospects search with no match (chromium)

### Triage — RUN-20261214T071356 (2026-12-14)

| Test | TC-ID | Classification | Evidence | Action taken | Result |
|---|---|---|---|---|---|
| `tests/setup/qa-setup.setup.ts:30` | 07-SU-SET-01 | TEST_DATA | Fails 3/3 in `verify-run` (no retries): `openDropdown('Orders')`, step 4, resolves to `<a href="/Orders/Index">Orders</a>` (plain link, not the `#` dropdown toggle) and `aria-expanded` never appears. MCP 07:17 UTC, Super User → Cake & Wedding Cottage (191) → Modules: Core Modules → Orders **ON** (SETUP-01 intact), but **Cloud Credit Cards → Virtual Terminal is off**. The 2026-12-09 baseline in `super-user-company-detail.locators.md` had it ON. MCP `tech_user` navbar: Home, Reports, Customers, Inventory, **Orders → /Orders/Index (plain link)**, **Bumpbar** (new), Configuration, Support. No Virtual Terminal anywhere. Screenshot `qa/exploration/screenshots/2026-12-14-cwc-tech-navbar-orders-plain-link.png`. No spec or page object toggles Cloud Credit Cards (grep), so the CWC module configuration was changed outside the suite after the last green run (2026-12-11). The app behaves consistently with that configuration. | No code change: this is neither a locator nor a wait issue, and the step-4 assertion (Orders dropdown with Orders + Virtual Terminal) stays as written. The shared QA company configuration was **not** changed: re-enabling Cloud Credit Cards → Virtual Terminal is a persistent change outside the approved SETUP-01 scope (REQ-SU-026 covers only Core Modules → Orders) and needs a QA/team decision. | ⛔ blocked: 0/3. All 46 `@cus` tests stay blocked through the `qa-setup` dependency |

**Self-heal changes:** none.
**Follow-ups:**
- QA/team decision needed. Either (a) restore **Cloud Credit Cards → Virtual Terminal** for Cake & Wedding Cottage (the documented 2026-12-09 baseline) and confirm who enabled **Bumpbar**, or (b) treat the change as intentional. If (b), 07-SU-SET-01 step 4 is REQUIREMENT_DRIFT for `/sync-test-cases`, and a precondition "Cloud Credit Cards → Virtual Terminal selected" (or adding it to SETUP-01, REQ-SU-026) is a test-case change.
- After the data is restored: `node scripts/verify-run.mjs tests/setup/qa-setup.setup.ts:30`, then `npm run test:feature -- @cus`, then triage that run.
- The same failure in RUN-20261214T071104 has the same cause (covered by this entry).

### Draft verification — BUG-DRAFT-010 (2026-12-14)

| Test | TC-ID | Classification | Evidence | Action taken | Result |
|---|---|---|---|---|---|
| not automated | — (CUS-D1, REQ-CUS-002 / REQ-CUS-013) | PRODUCT_DEFECT | Steps walked verbatim as tech_user via Playwright MCP 07:19 UTC ("Showing 1 - 10 of 691"). The grid's request was read from the network log and re-sent for grid pages 1-5 with a counts-only check: CreatedByUser/UpdatedByUser PasswordHash 10/10 rows per page (69 chars), SecurityStamp 10/10 (36 chars), PointOfSalePassword 1/50 rows (4 chars). No value or raw body viewed or saved. | Draft updated in place: walk-through line, confidence 88%, steps 5-6 reworded for clarity. Not moved to `qa/bugs/verified/` (approval belongs to `/finalize-bug-report`). | ⏳ awaiting QA approval |

## RUN-20261214T072956 — FAILED

| Field | Value |
|---|---|
| Started | 2026-12-14T07:29:58.387Z |
| Duration | 248.2s |
| Suite / grep | `@cus` |
| Environment | qa |
| Passed / Failed / Flaky / Skipped / Did not run | 40 / 8 / 1 / 0 / 0 |

| Phase | Status | Passed / Failed / Flaky / Skipped / Did not run |
|---|---|---|
| parallel | failed | 40 / 8 / 1 / 0 / 0 |
| serial | passed | 0 / 0 / 0 / 0 / 0 |

**Failures** (pending triage):

- [x] `tests/features/customers/add-customer.spec.ts:12` — chromium › features\customers\add-customer.spec.ts › Group 04 - Add customer › 04-CUS-ADD-01: Add opens the new-customer form (chromium) [04-CUS-ADD-01]
- [x] `tests/features/customers/filters.spec.ts:176` — chromium › features\customers\filters.spec.ts › Group 02 - Filters and search › Tech User (Cake & Wedding Cottage) › 02-CUS-FLT-07: Combine two filters (chromium) [02-CUS-FLT-07]
- [x] `tests/features/customers/filters.spec.ts:237` — chromium › features\customers\filters.spec.ts › Group 02 - Filters and search › Tech User (Cake & Wedding Cottage) › 02-CUS-FLT-10: Search with no match (chromium) [02-CUS-FLT-10]
- [x] `tests/features/customers/filters.spec.ts:331` — chromium › features\customers\filters.spec.ts › Group 02 - Filters and search › Tech User (Cake & Wedding Cottage) › 02-CUS-FLT-14: Customer Since boundary and invalid dates (chromium) [02-CUS-FLT-14]
- [x] `tests/features/customers/grid-options-export.spec.ts:82` — chromium › features\customers\grid-options-export.spec.ts › Group 03 - Grid options and export › Tech User (Cake & Wedding Cottage) › 03-CUS-GRD-10: Export Grid with an empty result (chromium) [03-CUS-GRD-10]
- [x] `tests/features/customers/prospects.spec.ts:13` — chromium › features\customers\prospects.spec.ts › Group 05 - Prospect List › 05-CUS-PRS-01: Prospect List opens (chromium) [05-CUS-PRS-01]
- [x] `tests/features/customers/payments-ar-summary.spec.ts:15` — chromium › features\customers\payments-ar-summary.spec.ts › Group 07 - Customer Payments grid › 07-CUS-PAY-01: Customer Payments empty state (chromium) [07-CUS-PAY-01]
- [x] `tests/features/customers/prospects.spec.ts:54` — chromium › features\customers\prospects.spec.ts › Group 05 - Prospect List › 05-CUS-PRS-03: Prospects search with no match (chromium) [05-CUS-PRS-03]

**Flaky** (passed on retry):

- `tests/features/customers/grid-options-export.spec.ts:60` — chromium › features\customers\grid-options-export.spec.ts › Group 03 - Grid options and export › Tech User (Cake & Wedding Cottage) › 03-CUS-GRD-09: Export Grid downloads a file

### Triage — RUN-20261214T072956 (2026-12-14)

| Test | TC-ID | Classification | Evidence | Action taken | Result |
|---|---|---|---|---|---|
| `tests/features/customers/add-customer.spec.ts:12` | 04-CUS-ADD-01 | SELECTOR_BROKEN | Strict-mode violation: `getByText('Cancel', { exact: true })` → 7 elements (the form's Cancel in `#details` plus six hidden modals: additional contact, add note, print address label, add contact detail, modify loyalty points, email report). verify-run 0/3. MCP 07:41 UTC (tech_user, Add/Edit Customer): 1 tabpanel; `getByRole('tabpanel').getByText('Cancel', { exact: true })` → 1 visible `<a … click: goBackToList>Cancel</a>`. Behaviour unchanged (Cancel → Customer List) | `src/pages/customer-edit.page.ts`: `cancelAction` scoped to `getByRole('tabpanel')`; `customers.locators.md` row updated. The first full-folder confirmation run then hit a second cause, FLAKY_TIMING: the global `.panel-collapse.ajax-loader` overlay intercepted the Cancel click for 10 s under parallel load. MCP 07:55 UTC: the overlay shows while the form loads, then gets class `hidden`. `CustomerEditPage.expectLoaded()` now calls the existing `BasePage.waitForIdle()` | ✅ 3/3 (with 01-CUS-LST-14 3/3, which uses the same page) and ✅ in the second full-folder run |
| `tests/features/customers/filters.spec.ts:176` | 02-CUS-FLT-07 | REQUIREMENT_DRIFT | `combined (19) <= priceLevelOnly (14)` fails 3/3. The "Price Level alone" total is taken with **Status** at its default **Active**, which is a filter too. MCP 07:40 UTC: Active + Base Price 14, Inactive + Base Price 5, Both + Base Price 19 (14 + 5 = 19, consistent); Both + All 696. The app filters correctly; the TC's "either single-filter total" baseline does not hold once inactive Base Price customers exist | No code change (changing the compared baseline is an assertion change). Proposal written: `qa/test-cases/customers.test-cases.proposed.md` (02-CUS-FLT-07: ≤ Status = Both total and = Active + Inactive Base Price totals) | ⏳ `/sync-test-cases` |
| `tests/features/customers/filters.spec.ts:237` | 02-CUS-FLT-10 | PRODUCT_DEFECT | Step 2 fails 3/3: cell "There are no customers matching your search." not found. MCP 07:36 UTC (tech_user): first search after page open for `QA-NOMATCH-99999` → `CustomersData` `Success:true`, 0 items, grid keeps "Click search or select a letter to find the matching customers." (2/2 fresh loads, 5 s wait); after a search with rows the same query shows the no-match text. Exploration recorded the no-match text. Same pattern as BUG-007 (Inventory) | Drafted `BUG-DRAFT-011` (references BUG-007); screenshots `-1.png`, `-2.png` | ⏳ awaiting verification |
| `tests/features/customers/filters.spec.ts:331` | 02-CUS-FLT-14 | REQUIREMENT_DRIFT | Step 2 fails 3/3: Customer Since `toHaveValue('')` received the date picked in step 1 ("03/10/2025"). MCP 07:39 UTC: empty field + `99/99/9999` + Tab → empty; picked 12/10/2026 then `99/99/9999` + Tab → 12/10/2026 (typed text discarded, the last valid date restored); clearing → empty. Consistent datepicker behaviour; the TC runs step 2 straight after step 1 | No code change. Proposal: step 2 expects D to stay; new step 3 starts from **Reset** (`customers.test-cases.proposed.md`) | ⏳ `/sync-test-cases` |
| `tests/features/customers/grid-options-export.spec.ts:82` | 03-CUS-GRD-10 | FLAKY_TIMING | CSV had 0 records (not even a header) in the run and 1/3 in verify-run. Trace: `ExportCustomerData` sent at 07:37:11.7 with every `Show…=` empty, while `GetCustomFieldsForCustomerGrid` / `GetCustomFieldsForCustomerSearch` finished only at ≈07:37:15. The page applies the saved Grid Options only after those plus `GetCustomerListGridShowHideOptions` all finish (`$.when`); `goto()` waited for the options request only. MCP: export after the page had settled → header-only CSV `Customers-12_14_2026.csv` (correct) | `src/pages/customer-list.page.ts`: `expectLoaded()` → new `waitForGridOptionsApplied()` (polls until a Grid Options toggle is `toggle-active`; MCP sampling: 0/10 until applied, then 8/10). Locator map row "Grid Options applied" added | ✅ 3/3 |
| `tests/features/customers/prospects.spec.ts:13` | 05-CUS-PRS-01 | FLAKY_TIMING | Headers were Created At Location, Company, First/Last Name, Phone Number, Email, Price Level = **every** column before the saved options are applied (verify-run 0/3). Trace: `GetCustomerListGridShowHideOptions`, `GetCustomFieldsForCustomerGrid`, `GetCustomFieldsForCustomerSearch` still pending when the headers were read. MCP 07:42 UTC (sub_retailer_1, after the page settled): Company, First Name, Last Name, Email (saved options unchanged). The page is opened from the sidebar, so `goto()`'s wait never ran | Same fix: `expectLoaded()` waits for the options to be applied | ✅ 3/3 |
| `tests/features/customers/payments-ar-summary.spec.ts:15` | 07-CUS-PAY-01 | TEST_DATA | Step 2 fails 3/3: 10 data rows after **Search** (expected none). MCP 07:42 UTC (sub_retailer_1, Evolve): on open "There are no payments in the system yet."; **Search** → `GetAllCustomerPayments` TotalCount 231 (Evolve 212, Distribu-Houston 19; dated 2022–2023), "Showing 1 - 10 of 231". The precondition "no customer payment exists" is false (historic data, not created by the suite). The on-open text is the CUS-D4 pattern | No code change (payments cannot be removed in a read-only slice, and the expected result has to change). TC revision proposed in `customers.test-cases.proposed.md` (needs QA decision); on-open text added to `BUG-DRAFT-013` | ⛔ blocked: `/sync-test-cases` |
| `tests/features/customers/prospects.spec.ts:54` | 05-CUS-PRS-03 | PRODUCT_DEFECT | Step 2 fails 3/3, same as 02-CUS-FLT-10. MCP 07:42 UTC (sub_retailer_1, Evolve Prospects): first no-match search → 0 items, grid keeps "Click search or select a letter to find the matching customers." | Added to `BUG-DRAFT-011` (screenshot `-2.png`) | ⏳ awaiting verification |
| `tests/features/customers/grid-options-export.spec.ts:60` (flaky) | 03-CUS-GRD-09 | FLAKY_TIMING | Visible columns had an extra "Price Level" (verify-run 1/3). The failing trace's options response says `ShowCustomerPriceLevel:false`, so the saved options were not changed. It is the same not-yet-applied state as 05-CUS-PRS-01. MCP: a toggle without Save (with or without a Search afterwards) is not persisted (reload → false) | Same fix as 03-CUS-GRD-10 | ✅ 3/3 |
| not automated (exploration CUS-D2) | 02-CUS-FLT-02 / -20 (passed) | PRODUCT_DEFECT | MCP 07:44 UTC (master_retailer, Distribu-HQ): 2 × `select#price-level-filter`; both labels point at it; a11y names: "Price Level State" and none for State; clicking the "State" label focuses Price Level. 02-CUS-FLT-20 passed (it finds State by its options) | Drafted `BUG-DRAFT-012` on the caller's request | ⏳ awaiting verification |
| not automated (exploration CUS-D4) | 08-CUS-ARS-01 (passed) | PRODUCT_DEFECT | MCP 07:43 UTC (sub_retailer_1, Evolve): Accounts Receivable Summary on open "There are no customers in the system yet." → Search "Showing 1 - 10 of 39"; Customer Payments on open "There are no payments in the system yet." → 231 payments | Drafted `BUG-DRAFT-013` (references BUG-007; not appended because BUG-007 is verified and files in `qa/bugs/verified/` are not edited by triage) | ⏳ awaiting verification |

**Self-heal changes:**
- `src/pages/customer-edit.page.ts`: `cancelAction` = `getByRole('tabpanel').getByText('Cancel', { exact: true })` (was page-wide `getByText`); `expectLoaded()` also waits for `waitForIdle()` (global AJAX loader hidden).
- `src/pages/customer-list.page.ts`: `CustomerSearchPage.expectLoaded()` now also calls the new `waitForGridOptionsApplied()` (an `expect.poll` on the new `gridOptionsButtonsHidden` locator until one toggle is `toggle-active`). This covers Customer List and Prospects, whether opened by `goto()`, `reload()` or the sidebar.
- `qa/exploration/customers.locators.md`: the Save / Cancel row has been healed, and a new "Grid Options applied" row has been added.
- No assertion weakened, deleted or skipped.

**Follow-ups:**
- `/finalize-bug-report` for BUG-DRAFT-011 (no-match first search), BUG-DRAFT-012 (CUS-D2 State label) and BUG-DRAFT-013 (CUS-D4 on-open "in the system yet" text). 011 and 013 reference BUG-007; the reviewer may prefer to append them to BUG-007.
- `/sync-test-cases` for `qa/test-cases/customers.test-cases.proposed.md`: 02-CUS-FLT-07, 02-CUS-FLT-14 and 07-CUS-PAY-01 (the last one needs a QA decision; it may also open a GRID-CUS-03 sort TC now that payments exist).
- Observation, not drafted: if **Export Grid** is clicked within a few seconds of opening Customer List under load, the CSV has no header, because the page sends empty column flags before its set-up requests finish. Decide whether to log it as an OBS.
- `last-run.json` was not overwritten. The full `@cus` confirmation used `node scripts/verify-run.mjs tests/features/customers --repeat 1` (no retries) instead of `npm run test:feature`, so the run record stays intact. First run ~07:49 UTC: 43 passed / 6 failed (the 5 below plus 04-CUS-ADD-01, the loader overlay, then healed). Second run ~07:58 UTC: **44 passed / 5 failed**. The 5 failures are 02-CUS-FLT-10 and 05-CUS-PRS-03 (PRODUCT_DEFECT, BUG-DRAFT-011), 02-CUS-FLT-07 and 02-CUS-FLT-14 (REQUIREMENT_DRIFT) and 07-CUS-PAY-01 (TEST_DATA), each with the error diagnosed above. The last three need a TC decision, not code. Run `/run-tests @cus` to record a real run after the sync.

## RUN-20261214T095658 — FAILED

| Field | Value |
|---|---|
| Started | 2026-12-14T09:57:01.528Z |
| Duration | 307.4s |
| Suite / grep | `@cus` |
| Environment | qa |
| Passed / Failed / Flaky / Skipped / Did not run | 0 / 12 / 0 / 0 / 61 |

| Phase | Status | Passed / Failed / Flaky / Skipped / Did not run |
|---|---|---|
| parallel | failed | 0 / 6 / 0 / 0 / 48 |
| serial | failed | 0 / 6 / 0 / 0 / 13 |

**Failures** (pending triage):

- [ ] `tests/auth/auth.setup.ts:76` — setup › auth\auth.setup.ts › authenticate as tech_user (setup)
- [ ] `tests/auth/auth.setup.ts:76` — setup › auth\auth.setup.ts › authenticate as super_user (setup)
- [ ] `tests/auth/auth.setup.ts:76` — setup › auth\auth.setup.ts › authenticate as master_retailer (setup)
- [ ] `tests/auth/auth.setup.ts:76` — setup › auth\auth.setup.ts › authenticate as non_tech_user (setup)
- [ ] `tests/auth/auth.setup.ts:76` — setup › auth\auth.setup.ts › authenticate as sub_retailer_2 (setup)
- [ ] `tests/auth/auth.setup.ts:76` — setup › auth\auth.setup.ts › authenticate as sub_retailer_1 (setup)
- [ ] `tests/auth/auth.setup.ts:76` — setup › auth\auth.setup.ts › authenticate as tech_user (setup)
- [ ] `tests/auth/auth.setup.ts:76` — setup › auth\auth.setup.ts › authenticate as non_tech_user (setup)
- [ ] `tests/auth/auth.setup.ts:76` — setup › auth\auth.setup.ts › authenticate as master_retailer (setup)
- [ ] `tests/auth/auth.setup.ts:76` — setup › auth\auth.setup.ts › authenticate as super_user (setup)
- [ ] `tests/auth/auth.setup.ts:76` — setup › auth\auth.setup.ts › authenticate as sub_retailer_2 (setup)
- [ ] `tests/auth/auth.setup.ts:76` — setup › auth\auth.setup.ts › authenticate as sub_retailer_1 (setup)

**Did not run** (blocked):

- `tests/features/customers/add-customer.spec.ts:42` — chromium › features\customers\add-customer.spec.ts › Group 04 - Add customer › 04-CUS-ADD-01: Add opens the new-customer form (chromium)
- `tests/features/customers/add-customer.spec.ts:113` — chromium › features\customers\add-customer.spec.ts › Group 04 - Add customer › 04-CUS-ADD-03: Submit the Add form with required fields empty (chromium)
- `tests/features/customers/add-customer.spec.ts:377` — chromium › features\customers\add-customer.spec.ts › Group 04 - Add customer › 04-CUS-ADD-09: Field length limits of the Add form (chromium)
- `tests/features/customers/configuration-grids.spec.ts:15` — chromium › features\customers\configuration-grids.spec.ts › Group 06 - Customer configuration grids › 06-CUS-CFG-01: Additional Contact Custom Roles empty state (chromium)
- `tests/features/customers/configuration-grids.spec.ts:27` — chromium › features\customers\configuration-grids.spec.ts › Group 06 - Customer configuration grids › 06-CUS-CFG-02: Custom Fields for Customer empty state (chromium)
- `tests/features/customers/filters.spec.ts:49` — chromium › features\customers\filters.spec.ts › Group 02 - Filters and search › Tech User (Cake & Wedding Cottage) › 02-CUS-FLT-01: Filter panel at CWC (chromium)
- `tests/features/customers/filters.spec.ts:80` — chromium › features\customers\filters.spec.ts › Group 02 - Filters and search › Tech User (Cake & Wedding Cottage) › 02-CUS-FLT-03: Search by Account # (chromium)
- `tests/features/customers/filters.spec.ts:112` — chromium › features\customers\filters.spec.ts › Group 02 - Filters and search › Tech User (Cake & Wedding Cottage) › 02-CUS-FLT-04: Search by name fragment (chromium)
- `tests/features/customers/filters.spec.ts:184` — chromium › features\customers\filters.spec.ts › Group 02 - Filters and search › Tech User (Cake & Wedding Cottage) › 02-CUS-FLT-06: Filter by Status and Price Level (chromium)
- `tests/features/customers/filters.spec.ts:214` — chromium › features\customers\filters.spec.ts › Group 02 - Filters and search › Tech User (Cake & Wedding Cottage) › 02-CUS-FLT-07: Combine two filters (chromium)
- `tests/features/customers/filters.spec.ts:246` — chromium › features\customers\filters.spec.ts › Group 02 - Filters and search › Tech User (Cake & Wedding Cottage) › 02-CUS-FLT-09: Reset clears the filters (chromium)
- `tests/features/customers/filters.spec.ts:278` — chromium › features\customers\filters.spec.ts › Group 02 - Filters and search › Tech User (Cake & Wedding Cottage) › 02-CUS-FLT-10: Search with no match (chromium)
- `tests/features/customers/filters.spec.ts:304` — chromium › features\customers\filters.spec.ts › Group 02 - Filters and search › Tech User (Cake & Wedding Cottage) › 02-CUS-FLT-11: Special characters in the name filter (chromium)
- `tests/features/customers/filters.spec.ts:329` — chromium › features\customers\filters.spec.ts › Group 02 - Filters and search › Tech User (Cake & Wedding Cottage) › 02-CUS-FLT-12: Partial, case and whitespace handling of the name search (chromium)
- `tests/features/customers/filters.spec.ts:352` — chromium › features\customers\filters.spec.ts › Group 02 - Filters and search › Tech User (Cake & Wedding Cottage) › 02-CUS-FLT-13: Phone Number and invalid Email input (chromium)
- `tests/features/customers/filters.spec.ts:381` — chromium › features\customers\filters.spec.ts › Group 02 - Filters and search › Tech User (Cake & Wedding Cottage) › 02-CUS-FLT-14: Customer Since boundary and invalid dates (chromium)
- `tests/features/customers/filters.spec.ts:417` — chromium › features\customers\filters.spec.ts › Group 02 - Filters and search › Tech User (Cake & Wedding Cottage) › 02-CUS-FLT-15: Filters are keyboard-operable and labelled (chromium)
- `tests/features/customers/filters.spec.ts:449` — chromium › features\customers\filters.spec.ts › Group 02 - Filters and search › Tech User (Cake & Wedding Cottage) › 02-CUS-FLT-16: Double-click Search and refresh after a search (chromium)
- `tests/features/customers/filters.spec.ts:472` — chromium › features\customers\filters.spec.ts › Group 02 - Filters and search › Tech User (Cake & Wedding Cottage) › 02-CUS-FLT-17: Letter bar filters by first letter (chromium)
- `tests/features/customers/filters.spec.ts:501` — chromium › features\customers\filters.spec.ts › Group 02 - Filters and search › Tech User (Cake & Wedding Cottage) › 02-CUS-FLT-18: Name Search Options switch the matched name fields (chromium)
- `tests/features/customers/filters.spec.ts:639` — chromium › features\customers\filters.spec.ts › Group 02 - Filters and search › Master Retailer (Distribu-HQ) › 02-CUS-FLT-02: Filter panel at Distribu-HQ (chromium)
- `tests/features/customers/filters.spec.ts:674` — chromium › features\customers\filters.spec.ts › Group 02 - Filters and search › Master Retailer (Distribu-HQ) › 02-CUS-FLT-08: Filter by Created At Location at Distribu-HQ (chromium)
- `tests/features/customers/filters.spec.ts:698` — chromium › features\customers\filters.spec.ts › Group 02 - Filters and search › Master Retailer (Distribu-HQ) › 02-CUS-FLT-20: Filter by State at Distribu-HQ (chromium)
- `tests/features/customers/filters.spec.ts:736` — chromium › features\customers\filters.spec.ts › Group 02 - Filters and search › Sub Retailer 1 (Evolve) › 02-CUS-FLT-19: Filter panel at Evolve (chromium)
- `tests/features/customers/grid-options-export.spec.ts:31` — chromium › features\customers\grid-options-export.spec.ts › Group 03 - Grid options and export › Tech User (Cake & Wedding Cottage) › 03-CUS-GRD-01: Grid Options panel offers the column toggles (chromium)
- `tests/features/customers/grid-options-export.spec.ts:48` — chromium › features\customers\grid-options-export.spec.ts › Group 03 - Grid options and export › Tech User (Cake & Wedding Cottage) › 03-CUS-GRD-04: Show Loyalty Points is offered at CWC (chromium)
- `tests/features/customers/grid-options-export.spec.ts:61` — chromium › features\customers\grid-options-export.spec.ts › Group 03 - Grid options and export › Tech User (Cake & Wedding Cottage) › 03-CUS-GRD-09: Export Grid downloads a file (chromium)
- `tests/features/customers/grid-options-export.spec.ts:83` — chromium › features\customers\grid-options-export.spec.ts › Group 03 - Grid options and export › Tech User (Cake & Wedding Cottage) › 03-CUS-GRD-10: Export Grid with an empty result (chromium)
- `tests/features/customers/grid-options-export.spec.ts:102` — chromium › features\customers\grid-options-export.spec.ts › Group 03 - Grid options and export › Tech User (Cake & Wedding Cottage) › 03-CUS-GRD-11: Double-click Export Grid (chromium)
- `tests/features/customers/grid-options-export.spec.ts:122` — chromium › features\customers\grid-options-export.spec.ts › Group 03 - Grid options and export › Master Retailer (Distribu-HQ) › 03-CUS-GRD-05: Show Location is offered at Distribu-HQ (chromium)
- `tests/features/customers/landing-list.spec.ts:35` — chromium › features\customers\landing-list.spec.ts › Group 01 - Customers landing and list page › Tech User (Cake & Wedding Cottage) › 01-CUS-LST-01: Customers landing page as Tech User (chromium)
- `tests/features/customers/landing-list.spec.ts:50` — chromium › features\customers\landing-list.spec.ts › Group 01 - Customers landing and list page › Tech User (Cake & Wedding Cottage) › 01-CUS-LST-04: Customer List opens (chromium)
- `tests/features/customers/landing-list.spec.ts:62` — chromium › features\customers\landing-list.spec.ts › Group 01 - Customers landing and list page › Tech User (Cake & Wedding Cottage) › 01-CUS-LST-05: Customer List action buttons (chromium)
- `tests/features/customers/landing-list.spec.ts:85` — chromium › features\customers\landing-list.spec.ts › Group 01 - Customers landing and list page › Tech User (Cake & Wedding Cottage) › 01-CUS-LST-06: Age Verification is not offered at CWC (chromium)
- `tests/features/customers/landing-list.spec.ts:103` — chromium › features\customers\landing-list.spec.ts › Group 01 - Customers landing and list page › Tech User (Cake & Wedding Cottage) › 01-CUS-LST-11: Customer List columns sort and toggle (chromium)
- `tests/features/customers/landing-list.spec.ts:131` — chromium › features\customers\landing-list.spec.ts › Group 01 - Customers landing and list page › Tech User (Cake & Wedding Cottage) › 01-CUS-LST-14: Account # opens the customer record in a new tab (chromium)
- `tests/features/customers/landing-list.spec.ts:277` — chromium › features\customers\landing-list.spec.ts › Group 01 - Customers landing and list page › Non-Tech User (Cake & Wedding Cottage) › 01-CUS-LST-02: Customers landing page as Non-Tech User (chromium)
- `tests/features/customers/landing-list.spec.ts:294` — chromium › features\customers\landing-list.spec.ts › Group 01 - Customers landing and list page › Master Retailer (Distribu-HQ) › 01-CUS-LST-03: Customers landing page as Master Retailer (chromium)
- `tests/features/customers/landing-list.spec.ts:307` — chromium › features\customers\landing-list.spec.ts › Group 01 - Customers landing and list page › Master Retailer (Distribu-HQ) › 01-CUS-LST-07: Out-of-scope sub-modules are not listed at Distribu-HQ (chromium)
- `tests/features/customers/landing-list.spec.ts:324` — chromium › features\customers\landing-list.spec.ts › Group 01 - Customers landing and list page › Sub Retailer 1 (Evolve) › 01-CUS-LST-09: Direct URL to Customers as Sub Retailer 1 (chromium)
- `tests/features/customers/landing-list.spec.ts:337` — chromium › features\customers\landing-list.spec.ts › Group 01 - Customers landing and list page › Sub Retailer 1 (Evolve) › 01-CUS-LST-13: Customers is available for Sub Retailer 1 after SETUP-02 (chromium)
- `tests/features/customers/landing-list.spec.ts:366` — chromium › features\customers\landing-list.spec.ts › Group 01 - Customers landing and list page › Unauthenticated visitor › 01-CUS-LST-10: Unauthenticated direct URL redirects to sign-in (chromium)
- `tests/features/customers/payments-ar-summary.spec.ts:21` — chromium › features\customers\payments-ar-summary.spec.ts › Group 07 - Customer Payments grid › 07-CUS-PAY-01: Customer Payments empty state (chromium)
- `tests/features/customers/payments-ar-summary.spec.ts:58` — chromium › features\customers\payments-ar-summary.spec.ts › Group 07 - Customer Payments grid › 07-CUS-PAY-02: Customer Payments columns sort (chromium)
- `tests/features/customers/payments-ar-summary.spec.ts:88` — chromium › features\customers\payments-ar-summary.spec.ts › Group 08 - Accounts Receivable Summary grid › 08-CUS-ARS-01: Accounts Receivable Summary columns sort (chromium)
- `tests/features/customers/prospects.spec.ts:13` — chromium › features\customers\prospects.spec.ts › Group 05 - Prospect List › 05-CUS-PRS-01: Prospect List opens (chromium)
- `tests/features/customers/prospects.spec.ts:38` — chromium › features\customers\prospects.spec.ts › Group 05 - Prospect List › 05-CUS-PRS-02: Prospects columns sort and toggle (chromium)
- `tests/features/customers/prospects.spec.ts:54` — chromium › features\customers\prospects.spec.ts › Group 05 - Prospect List › 05-CUS-PRS-03: Prospects search with no match (chromium)
- `tests/features/customers/add-customer.spec.ts:63` — serial-state › features\customers\add-customer.spec.ts › Group 04 - Add customer › 04-CUS-ADD-02: Create a customer and find it (serial-state)
- `tests/features/customers/add-customer.spec.ts:146` — serial-state › features\customers\add-customer.spec.ts › Group 04 - Add customer › 04-CUS-ADD-04: Edit a customer and the change persists (serial-state)
- `tests/features/customers/add-customer.spec.ts:197` — serial-state › features\customers\add-customer.spec.ts › Group 04 - Add customer › 04-CUS-ADD-05: Cancel discards unsaved edits (serial-state)
- `tests/features/customers/add-customer.spec.ts:245` — serial-state › features\customers\add-customer.spec.ts › Group 04 - Add customer › 04-CUS-ADD-06: Deactivate a customer through the Active toggle (serial-state)
- `tests/features/customers/add-customer.spec.ts:288` — serial-state › features\customers\add-customer.spec.ts › Group 04 - Add customer › 04-CUS-ADD-07: Duplicate Account Number is rejected (serial-state)
- `tests/features/customers/add-customer.spec.ts:324` — serial-state › features\customers\add-customer.spec.ts › Group 04 - Add customer › 04-CUS-ADD-08: Name rule: company or first/last name is enough (serial-state)
- `tests/features/customers/add-customer.spec.ts:424` — serial-state › features\customers\add-customer.spec.ts › Group 04 - Add customer › 04-CUS-ADD-10: Invalid e-mail is rejected (serial-state)
- `tests/features/customers/add-customer.spec.ts:469` — serial-state › features\customers\add-customer.spec.ts › Group 04 - Add customer › 04-CUS-ADD-11: Letters in Phone are rejected (serial-state)
- `tests/features/customers/filters.spec.ts:138` — serial-state › features\customers\filters.spec.ts › Group 02 - Filters and search › Tech User (Cake & Wedding Cottage) › 02-CUS-FLT-05: Search by Phone Number and Email (serial-state)
- `tests/features/customers/filters.spec.ts:537` — serial-state › features\customers\filters.spec.ts › Group 02 - Filters and search › Tech User (Cake & Wedding Cottage) › 02-CUS-FLT-21: Address filter matches Address Line 1 (case-insensitive substring) (serial-state)
- `tests/features/customers/filters.spec.ts:587` — serial-state › features\customers\filters.spec.ts › Group 02 - Filters and search › Tech User (Cake & Wedding Cottage) › 02-CUS-FLT-22: Email filter is a case-insensitive substring (serial-state)
- `tests/features/customers/landing-list.spec.ts:162` — serial-state › features\customers\landing-list.spec.ts › Group 01 - Customers landing and list page › Tech User (Cake & Wedding Cottage) › Creates one QA-AUTO customer (deactivated afterwards) › 01-CUS-LST-12: Long names in the grid do not break the layout (serial-state)
- `tests/features/customers/landing-list.spec.ts:224` — serial-state › features\customers\landing-list.spec.ts › Group 01 - Customers landing and list page › Tech User (Cake & Wedding Cottage) › Creates one QA-AUTO customer (deactivated afterwards) › 01-CUS-LST-15: Long company name does not clip the Edit page heading (serial-state)

## RUN-20261214T103401 — FAILED

| Field | Value |
|---|---|
| Started | 2026-12-14T10:34:03.321Z |
| Duration | 2172.2s |
| Suite / grep | `@cus` |
| Environment | qa |
| Passed / Failed / Flaky / Skipped / Did not run | 47 / 16 / 1 / 0 / 0 |

| Phase | Status | Passed / Failed / Flaky / Skipped / Did not run |
|---|---|---|
| parallel | failed | 47 / 3 / 1 / 0 / 0 |
| serial | failed | 0 / 13 / 0 / 0 / 0 |

**Failures** (pending triage):

- [x] `tests/features/customers/filters.spec.ts:278` — chromium › features\customers\filters.spec.ts › Group 02 - Filters and search › Tech User (Cake & Wedding Cottage) › 02-CUS-FLT-10: Search with no match (chromium) [02-CUS-FLT-10]
- [x] `tests/features/customers/payments-ar-summary.spec.ts:21` — chromium › features\customers\payments-ar-summary.spec.ts › Group 07 - Customer Payments grid › 07-CUS-PAY-01: Customer Payments empty state (chromium) [07-CUS-PAY-01]
- [x] `tests/features/customers/prospects.spec.ts:54` — chromium › features\customers\prospects.spec.ts › Group 05 - Prospect List › 05-CUS-PRS-03: Prospects search with no match (chromium) [05-CUS-PRS-03]
- [x] `tests/features/customers/add-customer.spec.ts:63` — serial-state › features\customers\add-customer.spec.ts › Group 04 - Add customer › 04-CUS-ADD-02: Create a customer and find it (serial-state) [04-CUS-ADD-02]
- [x] `tests/features/customers/add-customer.spec.ts:146` — serial-state › features\customers\add-customer.spec.ts › Group 04 - Add customer › 04-CUS-ADD-04: Edit a customer and the change persists (serial-state) [04-CUS-ADD-04]
- [x] `tests/features/customers/add-customer.spec.ts:197` — serial-state › features\customers\add-customer.spec.ts › Group 04 - Add customer › 04-CUS-ADD-05: Cancel discards unsaved edits (serial-state) [04-CUS-ADD-05]
- [x] `tests/features/customers/add-customer.spec.ts:245` — serial-state › features\customers\add-customer.spec.ts › Group 04 - Add customer › 04-CUS-ADD-06: Deactivate a customer through the Active toggle (serial-state) [04-CUS-ADD-06]
- [x] `tests/features/customers/add-customer.spec.ts:288` — serial-state › features\customers\add-customer.spec.ts › Group 04 - Add customer › 04-CUS-ADD-07: Duplicate Account Number is rejected (serial-state) [04-CUS-ADD-07]
- [x] `tests/features/customers/add-customer.spec.ts:324` — serial-state › features\customers\add-customer.spec.ts › Group 04 - Add customer › 04-CUS-ADD-08: Name rule: company or first/last name is enough (serial-state) [04-CUS-ADD-08]
- [x] `tests/features/customers/add-customer.spec.ts:424` — serial-state › features\customers\add-customer.spec.ts › Group 04 - Add customer › 04-CUS-ADD-10: Invalid e-mail is rejected (serial-state) [04-CUS-ADD-10]
- [x] `tests/features/customers/add-customer.spec.ts:469` — serial-state › features\customers\add-customer.spec.ts › Group 04 - Add customer › 04-CUS-ADD-11: Letters in Phone are rejected (serial-state) [04-CUS-ADD-11]
- [x] `tests/features/customers/filters.spec.ts:138` — serial-state › features\customers\filters.spec.ts › Group 02 - Filters and search › Tech User (Cake & Wedding Cottage) › 02-CUS-FLT-05: Search by Phone Number and Email (serial-state) [02-CUS-FLT-05]
- [x] `tests/features/customers/filters.spec.ts:537` — serial-state › features\customers\filters.spec.ts › Group 02 - Filters and search › Tech User (Cake & Wedding Cottage) › 02-CUS-FLT-21: Address filter matches Address Line 1 (case-insensitive substring) (serial-state) [02-CUS-FLT-21]
- [x] `tests/features/customers/filters.spec.ts:587` — serial-state › features\customers\filters.spec.ts › Group 02 - Filters and search › Tech User (Cake & Wedding Cottage) › 02-CUS-FLT-22: Email filter is a case-insensitive substring (serial-state) [02-CUS-FLT-22]
- [x] `tests/features/customers/landing-list.spec.ts:162` — serial-state › features\customers\landing-list.spec.ts › Group 01 - Customers landing and list page › Tech User (Cake & Wedding Cottage) › Creates one QA-AUTO customer (deactivated afterwards) › 01-CUS-LST-12: Long names in the grid do not break the layout (serial-state) [01-CUS-LST-12]
- [x] `tests/features/customers/landing-list.spec.ts:224` — serial-state › features\customers\landing-list.spec.ts › Group 01 - Customers landing and list page › Tech User (Cake & Wedding Cottage) › Creates one QA-AUTO customer (deactivated afterwards) › 01-CUS-LST-15: Long company name does not clip the Edit page heading (serial-state) [01-CUS-LST-15]

**Flaky** (passed on retry):

- `tests/setup/qa-setup.setup.ts:71` — qa-setup › setup\qa-setup.setup.ts › Group 07 - QA setup prerequisites › 07-SU-SET-02: SETUP-02: Operational modules are enabled for Evolve

### Triage — RUN-20261214T103401 (2026-12-14)

**Common root cause of the 13 serial-state CRUD failures** (`SaveCustomer: … Expected: true, Received: null`): `CustomerEditPage.submit()` read the `SaveCustomer` body with `response.json()` *after* the click. **Save** (→ Customer List) and **Save & Continue** on a new customer (→ `/Customers/Edit/<id>`) navigate as soon as the response arrives, so Playwright threw "Response body is not available for a response that was navigated away from" (trace `nvka@96`, all 25 failing attempts with a trace). The `.catch(() => ({}))` turned that into `success: null`. The server had saved (the trace's SaveCustomer body: `Success: true`, `Messages: []`), so the records existed and `afterEach` deactivated them. Not a product defect.

| Test | TC-ID | Classification | Evidence | Action taken | Result |
|---|---|---|---|---|---|
| `tests/features/customers/add-customer.spec.ts:63` | 04-CUS-ADD-02 | FLAKY_TIMING (wait/mechanics: body read after navigation) | Root cause above; error at step 1 `form.save()`; same in both attempts | `src/pages/customer-edit.page.ts` `submit()`: capture the body with `page.route` + `route.fetch()` before the page gets it, then `route.fulfill({ response })` (response unchanged); unroute in `finally`. Assertion on `success` unchanged | ✅ 3/3 (verify-run, serial-state, ~11:16-11:20 UTC) |
| `tests/features/customers/filters.spec.ts:278` | 02-CUS-FLT-10 | PRODUCT_DEFECT (known) | verify 0/3, same assertion (no-match cell missing, before-search text kept). MCP 11:14 UTC (tech_user): first search Account # "QA-AUTO" + Active → 0 rows, grid kept "Click search or select a letter…"; same query after a search with rows → "There are no customers matching your search." | Evidence added to `BUG-DRAFT-011` (duplicate, not a new draft) | ⏳ awaiting verification |
| `tests/features/customers/prospects.spec.ts:54` | 05-CUS-PRS-03 | PRODUCT_DEFECT (known) | verify 0/3, same assertion as 02-CUS-FLT-10 | Evidence added to `BUG-DRAFT-011` | ⏳ awaiting verification |
| `tests/features/customers/payments-ar-summary.spec.ts:21` | 07-CUS-PAY-01 | PRODUCT_DEFECT | Step 3 fails 0/3 (10 data rows). MCP 11:20 UTC (sub_retailer_1, Evolve, isolated context): Payment # is a plain text box; `GetAllCustomerPayments` with `PaymentNumber=` → 231; `=99999999` → 0 + "There are no payments matching your search."; `=QA-NOMATCH-99999` → 231, no message. The server receives the text and silently drops the filter. Decided as a defect, not TC drift: the TC's no-match expectation (REQ-GRID-002) holds for any non-matching value | Drafted `BUG-DRAFT-017` (S4) with screenshots `-1`/`-2`, MP4 and trace (checked: no credential fields). Spec annotation now references BUG-DRAFT-017; assertion unchanged | ⏳ awaiting verification |
| `tests/features/customers/add-customer.spec.ts:146` | 04-CUS-ADD-04 | FLAKY_TIMING (same root cause: SaveCustomer body read after navigation) | Run error `SaveCustomer: Expected: true, Received: null` at the create step, as 04-CUS-ADD-02 | Covered by the `CustomerEditPage.submit()` heal (no further change; spec line unchanged at :146) | ✅ 3/3 (verify `RUN-20261214T115606`, serial-state, 11:56-12:17 UTC) |
| `tests/features/customers/filters.spec.ts:138` | 02-CUS-FLT-05 | FLAKY_TIMING (same root cause) | Same `SaveCustomer … null` error in the fixture customer's create step | Covered by the `submit()` heal | ✅ 3/3 (verify `RUN-20261214T115606`) |
| `tests/features/customers/filters.spec.ts:537` | 02-CUS-FLT-21 | FLAKY_TIMING (same root cause) | Same `SaveCustomer … null` error | Covered by the `submit()` heal | ✅ 3/3 (verify `RUN-20261214T115606`) |
| `tests/features/customers/filters.spec.ts:587` | 02-CUS-FLT-22 | FLAKY_TIMING (same root cause) | Same `SaveCustomer … null` error | Covered by the `submit()` heal | ✅ 3/3 (verify `RUN-20261214T115606`) |
| `tests/features/customers/landing-list.spec.ts:162` | 01-CUS-LST-12 | PRODUCT_DEFECT (CUS-D9; the run's create-step error was the healed SaveCustomer mechanics) | After the heal the save passes and the test fails 3/3 at step 3 "grid table width ≤ its container": 1346 > 936. Matches the MCP walk 11:17-11:19 UTC (table 1346 px in a 1045 px container at 1440x900) | Evidence added to `BUG-DRAFT-016` (existing draft, no new one). Assertion unchanged; customers deactivated by `afterEach` | ⏳ awaiting verification |
| `tests/features/customers/landing-list.spec.ts:224` | 01-CUS-LST-15 | PRODUCT_DEFECT (CUS-D9) | Fails 3/3 at step 2 "heading text fits its box": scrollWidth 1816 > 938. Matches MCP (h2 1816 px vs 1046 px) | Evidence added to `BUG-DRAFT-016` | ⏳ awaiting verification |
| `tests/features/customers/add-customer.spec.ts:197` (now `:201`) | 04-CUS-ADD-05 | FLAKY_TIMING (run error = healed SaveCustomer mechanics); post-heal verification blocked by ENVIRONMENT | Run: `SaveCustomer … null`. Verify `RUN-20261214T121754` 0/3 and `RUN-20261214T125053` 0/3, every attempt at the first create: `SaveCustomer: An unexpected error occurred.` (`Success: false`). Reproduced by hand via MCP without any route interception (12:28-12:45 UTC): creates and edits return the same message after ≈30-34 s; saves that finish in <30 s succeed (12:47: 29.6/30.4 s; 13:17: 14.7/17.8 s). Same window: 07-SU-SET-02 `page.goto` 30 s timeouts. Server-side timeout, not the test | No code change (ENVIRONMENT). Heal already proven by ADD-02/ADD-04/FLT-05/21/22 3/3 and LST-12/15 getting past the save 3/3 | ⚠ re-run when the QA server is healthy |
| `tests/features/customers/add-customer.spec.ts:245` (now `:249`) | 04-CUS-ADD-06 | FLAKY_TIMING (healed); verification blocked by ENVIRONMENT | As 04-CUS-ADD-05: 0/6 attempts got past the create (SaveCustomer server error ≈30 s) | No code change | ⚠ re-run when the QA server is healthy |
| `tests/features/customers/add-customer.spec.ts:288` (now `:292`) | 04-CUS-ADD-07 | FLAKY_TIMING (healed); verification blocked by ENVIRONMENT | As 04-CUS-ADD-05: 0/6 past the create | No code change | ⚠ re-run when the QA server is healthy |
| `tests/features/customers/add-customer.spec.ts:324` (now `:328`) | 04-CUS-ADD-08 | FLAKY_TIMING (healed); verification blocked by ENVIRONMENT | As 04-CUS-ADD-05: 0/6 past the save in step 2 | No code change | ⚠ re-run when the QA server is healthy |
| `tests/features/customers/add-customer.spec.ts:424` (now `:429`) | 04-CUS-ADD-10 | PRODUCT_DEFECT (CUS-D6; run error was the healed mechanics) | Verify `RUN-20261214T125053`: 1 attempt got past the create and failed at step 2 "the invalid e-mail must not be saved" (server saved "not-an-email"); the other 5 attempts across both verifies hit the ENVIRONMENT save error. Matches the earlier MCP walk (11:15-11:17 UTC, value persisted after reload) | Evidence (`BUG-DRAFT-014-3.png`, verify result) added to `BUG-DRAFT-014`. Spec annotation now names BUG-DRAFT-014 (text only); assertion unchanged | ⏳ awaiting verification |
| `tests/features/customers/add-customer.spec.ts:469` (now `:474`) | 04-CUS-ADD-11 | PRODUCT_DEFECT (CUS-D7) | Verify `RUN-20261214T125053`: 1 attempt failed at step 2 `Phone kept "abcxyz" and the server saved it`; other attempts ENVIRONMENT. Matches the MCP walk | Evidence (`BUG-DRAFT-015-2.png`, verify result) added to `BUG-DRAFT-015`. Annotation now names BUG-DRAFT-015 | ⏳ awaiting verification |
| `tests/setup/qa-setup.setup.ts:71` (flaky) | 07-SU-SET-02 | ENVIRONMENT (slow QA server) | Passed on retry in the run; first-attempt error not recorded (`error: ""`, artifacts replaced by later runs). Passed as a dependency in verify `RUN-20261214T115606` (8.7 s), `RUN-20261214T121754` and `RUN-20261214T125053`; failed 0/3 in `RUN-20261214T124232` (12:42-12:44 UTC) only on `page.goto /Admin/Details/284` 30 s timeouts during the server slowdown | No code change; not a test defect | ✅ passes when the server responds (3 of 3 dependency runs) |

**Self-heal changes (this triage):** `src/pages/customer-edit.page.ts` `submit()` reads the SaveCustomer body through `page.route` + `route.fetch()` and passes the response on unchanged (earlier part of this triage). `tests/features/customers/add-customer.spec.ts` and `landing-list.spec.ts`: `issue` annotation text now names BUG-DRAFT-014 / -015 / -016 instead of "bug draft pending" (no step, locator or assertion change; line numbers unchanged). `npm run typecheck` and `npm run lint` pass. No assertion weakened, no skip added.
**Verify runs:** `RUN-20261214T111547` (6/6, earlier), `RUN-20261214T115606` (15 passed / 6 failed = LST-12/15 on CUS-D9), `RUN-20261214T121754` (ADD-05..11: 0/18, ENVIRONMENT), `RUN-20261214T124232` (07-SU-SET-02: 0/3, ENVIRONMENT), `RUN-20261214T125053` (ADD-05..11: 16 ENVIRONMENT + ADD-10/11 1 each on their defects). One earlier verify start (~11:52 UTC) was stopped by triage after a wrong reporter flag; it left `QA-AUTO-308580` active (deactivated below).
**Data hygiene (Customer List, Tech User CWC, Account # "QA-AUTO"):** 13:18 UTC, Active 0, Inactive 82, Both 82. Triage deactivated four stragglers, all with the QA-AUTO- prefix, through Active off + Save & Continue: `QA-AUTO-308580` (stopped run), `QA-AUTO-141228` (triage's manual save probe), `QA-AUTO-305559` and `QA-AUTO-248919` (verify-run cleanups that hit the server error).
**Follow-ups:** (1) Re-run 04-CUS-ADD-05/06/07/08/10/11 with `node scripts/verify-run.mjs … --project serial-state` once SaveCustomer responds in < 30 s again, or via `/run-tests` for @cus. ADD-05..08 are expected to pass and ADD-10/11 to fail on BUG-DRAFT-014/015. (2) Report the QA-server slowdown to DevOps: SaveCustomer ≈30 s and fails with "An unexpected error occurred." from about 12:17 UTC; page loads time out. (3) Under this slowdown a create that reports the error can still persist (QA-AUTO-305559 stayed active), so check QA-AUTO hygiene after every degraded run. (4) Drafts BUG-DRAFT-011, -014, -015, -016, -017 (plus earlier -012, -013) → `/finalize-bug-report`. (5) 07-CUS-PAY-01 stays a defect (BUG-DRAFT-017), not drift. No REQUIREMENT_DRIFT in this run.

### Draft verification — RUN-20261214T132952 verify (2026-12-14)

| Test | TC-ID | Classification | Evidence | Action taken | Result |
|---|---|---|---|---|---|
| `tests/features/customers/add-customer.spec.ts:429` | 04-CUS-ADD-10 | PRODUCT_DEFECT | Verify `RUN-20261214T132952` (serial-state, 3 repeats, no retries, 13:29-13:38 UTC): 0/3 passed, all fail "the invalid e-mail must not be saved"; MCP walk 13:31 UTC (tech_user) on test record QA-AUTO-731401: Email "not-an-email" saved and kept after reload | `BUG-DRAFT-014` updated in place: steps use a new QA-AUTO-<6 digits> test record (old fixed number already used), screenshot -4, MP4 replaced by the walk, confidence 85% | ⏳ awaiting QA approval (finalize-bug-report) |
| `tests/features/customers/add-customer.spec.ts:474` | 04-CUS-ADD-11 | PRODUCT_DEFECT | Same verify run: 0/3 passed, all fail `Phone kept "abcxyz" and the server saved it`; MCP walk 13:33 UTC on test record QA-AUTO-731501: Phone "abcxyz" kept after reload | `BUG-DRAFT-015` updated: same step fix, screenshot -3, MP4 replaced, confidence 85% | ⏳ awaiting QA approval |
| `tests/features/customers/landing-list.spec.ts:162` / `:224` | 01-CUS-LST-12 / 01-CUS-LST-15 | PRODUCT_DEFECT | Re-run taken from verify `RUN-20261214T115606` (0/3 each); MCP walk 13:36 UTC on test record QA-AUTO-731601: table 1346 px in 1045 px container; heading 1816 px vs 1046 px, account number wraps (visible) | `BUG-DRAFT-016` updated: step fix + Account # link opens a new tab; Observed/Expected corrected (account number is visible); screenshots -3/-4, MP4 replaced, confidence 85% | ⏳ awaiting QA approval |
| `tests/features/customers/payments-ar-summary.spec.ts:21` | 07-CUS-PAY-01 | PRODUCT_DEFECT | Re-run taken from the ~11:14 UTC verify (0/3); MCP walk 13:39 UTC (sub_retailer_1) verbatim: 231 / no-match / 231 | `BUG-DRAFT-017` updated: unblurred customer payment rows replaced by blurred screenshots (-1 overwritten, -3, -4) and a blurred walk MP4; trace removed from the report (responses contain customer records) | ⏳ awaiting QA approval |

**Self-heal changes:** none (no code touched).
**Data hygiene (Customer List, Tech User CWC, Account # "QA-AUTO"):** 13:29 UTC before: Active 0, Inactive 88, Both 88. 13:41 UTC after the verify run and walks: Active 0, Inactive 97, Both 97 (6 verify-run records + QA-AUTO-731401/731501/731601, all inactive).
**Follow-ups:** delete `qa/bugs/attachments/BUG-DRAFT-017/BUG-DRAFT-017-trace.zip` by hand before promotion (contains customer payment records; `qa-files.mjs` has no single-attachment delete, so it was left in place and unlisted).

## RUN-20261214T134908 — FAILED

| Field | Value |
|---|---|
| Started | 2026-12-14T13:49:11.375Z |
| Duration | 1288.9s |
| Suite / grep | `@cus` |
| Environment | qa |
| Passed / Failed / Flaky / Skipped / Did not run | 57 / 7 / 0 / 0 / 0 |

| Phase | Status | Passed / Failed / Flaky / Skipped / Did not run |
|---|---|---|
| parallel | failed | 48 / 3 / 0 / 0 / 0 |
| serial | failed | 9 / 4 / 0 / 0 / 0 |

**Failures** (pending triage):

- [ ] `tests/features/customers/filters.spec.ts:278` — chromium › features\customers\filters.spec.ts › Group 02 - Filters and search › Tech User (Cake & Wedding Cottage) › 02-CUS-FLT-10: Search with no match (chromium) [02-CUS-FLT-10]
- [ ] `tests/features/customers/payments-ar-summary.spec.ts:21` — chromium › features\customers\payments-ar-summary.spec.ts › Group 07 - Customer Payments grid › 07-CUS-PAY-01: Customer Payments empty state (chromium) [07-CUS-PAY-01]
- [ ] `tests/features/customers/prospects.spec.ts:54` — chromium › features\customers\prospects.spec.ts › Group 05 - Prospect List › 05-CUS-PRS-03: Prospects search with no match (chromium) [05-CUS-PRS-03]
- [ ] `tests/features/customers/add-customer.spec.ts:429` — serial-state › features\customers\add-customer.spec.ts › Group 04 - Add customer › 04-CUS-ADD-10: Invalid e-mail is rejected (serial-state) [04-CUS-ADD-10]
- [ ] `tests/features/customers/add-customer.spec.ts:474` — serial-state › features\customers\add-customer.spec.ts › Group 04 - Add customer › 04-CUS-ADD-11: Letters in Phone are rejected (serial-state) [04-CUS-ADD-11]
- [ ] `tests/features/customers/landing-list.spec.ts:162` — serial-state › features\customers\landing-list.spec.ts › Group 01 - Customers landing and list page › Tech User (Cake & Wedding Cottage) › Creates one QA-AUTO customer (deactivated afterwards) › 01-CUS-LST-12: Long names in the grid do not break the layout (serial-state) [01-CUS-LST-12]
- [ ] `tests/features/customers/landing-list.spec.ts:224` — serial-state › features\customers\landing-list.spec.ts › Group 01 - Customers landing and list page › Tech User (Cake & Wedding Cottage) › Creates one QA-AUTO customer (deactivated afterwards) › 01-CUS-LST-15: Long company name does not clip the Edit page heading (serial-state) [01-CUS-LST-15]

## RUN-20261215T063552 — FAILED

| Field | Value |
|---|---|
| Started | 2026-12-15T06:35:54.827Z |
| Duration | 1169.8s |
| Suite / grep | `@cus` |
| Environment | qa |
| Passed / Failed / Flaky / Skipped / Did not run | 61 / 7 / 2 / 0 / 0 |

| Phase | Status | Passed / Failed / Flaky / Skipped / Did not run |
|---|---|---|
| parallel | failed | 52 / 3 / 2 / 0 / 0 |
| serial | failed | 9 / 4 / 0 / 0 / 0 |

**Failures** (pending triage):

- [ ] `tests/features/customers/filters.spec.ts:278` — chromium › features\customers\filters.spec.ts › Group 02 - Filters and search › Tech User (Cake & Wedding Cottage) › 02-CUS-FLT-10: Search with no match (chromium) [02-CUS-FLT-10]
- [ ] `tests/features/customers/payments-ar-summary.spec.ts:21` — chromium › features\customers\payments-ar-summary.spec.ts › Group 07 - Customer Payments grid › 07-CUS-PAY-01: Customer Payments empty state (chromium) [07-CUS-PAY-01]
- [ ] `tests/features/customers/prospects.spec.ts:54` — chromium › features\customers\prospects.spec.ts › Group 05 - Prospect List › 05-CUS-PRS-03: Prospects search with no match (chromium) [05-CUS-PRS-03]
- [ ] `tests/features/customers/add-customer.spec.ts:429` — serial-state › features\customers\add-customer.spec.ts › Group 04 - Add customer › 04-CUS-ADD-10: Invalid e-mail is rejected (serial-state) [04-CUS-ADD-10]
- [ ] `tests/features/customers/add-customer.spec.ts:474` — serial-state › features\customers\add-customer.spec.ts › Group 04 - Add customer › 04-CUS-ADD-11: Letters in Phone are rejected (serial-state) [04-CUS-ADD-11]
- [ ] `tests/features/customers/landing-list.spec.ts:162` — serial-state › features\customers\landing-list.spec.ts › Group 01 - Customers landing and list page › Tech User (Cake & Wedding Cottage) › Creates one QA-AUTO customer (deactivated afterwards) › 01-CUS-LST-12: Long names in the grid do not break the layout (serial-state) [01-CUS-LST-12]
- [ ] `tests/features/customers/landing-list.spec.ts:224` — serial-state › features\customers\landing-list.spec.ts › Group 01 - Customers landing and list page › Tech User (Cake & Wedding Cottage) › Creates one QA-AUTO customer (deactivated afterwards) › 01-CUS-LST-15: Long company name does not clip the Edit page heading (serial-state) [01-CUS-LST-15]

**Flaky** (passed on retry):

- `tests/auth/auth.setup.ts:76` — setup › auth\auth.setup.ts › authenticate as non_tech_user
- `tests/auth/auth.setup.ts:76` — setup › auth\auth.setup.ts › authenticate as tech_user

## RUN-20261215T104033 — FAILED

| Field | Value |
|---|---|
| Started | 2026-12-15T10:40:35.615Z |
| Duration | 385.3s |
| Suite / grep | `@smoke` |
| Environment | qa |
| Passed / Failed / Flaky / Skipped / Did not run | 57 / 2 / 5 / 0 / 0 |

| Phase | Status | Passed / Failed / Flaky / Skipped / Did not run |
|---|---|---|
| parallel | failed | 54 / 2 / 5 / 0 / 0 |
| serial | passed | 3 / 0 / 0 / 0 / 0 |

**Failures** (pending triage):

- [ ] `tests/features/configuration/control-sections.spec.ts:58` — chromium › features\configuration\control-sections.spec.ts › Group 06 - Customer Control › Tech User (Cake & Wedding Cottage) › 06-CFG-CCT-01: Customer Control links at CWC (chromium) [06-CFG-CCT-01]
- [ ] `tests/features/inventory/location-quantities-physical.spec.ts:24` — chromium › features\inventory\location-quantities-physical.spec.ts › Group 12 - Location Quantities › 12-INV-LQT-01: Location Quantities is empty until Search, then shows per-location quantities (chromium) [12-INV-LQT-01]

**Flaky** (passed on retry):

- `tests/auth/auth.setup.ts:76` — setup › auth\auth.setup.ts › authenticate as tech_user
- `tests/auth/auth.setup.ts:76` — setup › auth\auth.setup.ts › authenticate as master_retailer
- `tests/features/home-navigation/landing-pages.spec.ts:22` — chromium › features\home-navigation\landing-pages.spec.ts › Group 04 - Module landing pages › Tech User (stored session) › 04-HOME-LND-01: Landing pages open for Tech User
- `tests/features/home-navigation/home-tiles.spec.ts:46` — chromium › features\home-navigation\home-tiles.spec.ts › Group 03 - Home page and tiles › 03-HOME-TIL-07: Home tiles open their target pages
- `tests/features/home-navigation/navbar-user-menu.spec.ts:27` — chromium › features\home-navigation\navbar-user-menu.spec.ts › Group 02 - Navbar and user menu › Tech User (stored session) › 02-HOME-NAV-06: Navbar links open the mapped routes

## RUN-20261215T104740 — PASSED

| Field | Value |
|---|---|
| Started | 2026-12-15T10:47:42.735Z |
| Duration | 173.7s |
| Suite / grep | `@rbac` |
| Environment | qa |
| Passed / Failed / Flaky / Skipped / Did not run | 25 / 0 / 0 / 0 / 0 |

| Phase | Status | Passed / Failed / Flaky / Skipped / Did not run |
|---|---|---|
| parallel | passed | 22 / 0 / 0 / 0 / 0 |
| serial | passed | 3 / 0 / 0 / 0 / 0 |

## RUN-20261215T111546 — FAILED

| Field | Value |
|---|---|
| Started | 2026-12-15T11:15:48.597Z |
| Duration | 107.9s |
| Suite / grep | `@inv` |
| Environment | qa |
| Passed / Failed / Flaky / Skipped / Did not run | 1 / 1 / 1 / 0 / 37 |

| Phase | Status | Passed / Failed / Flaky / Skipped / Did not run |
|---|---|---|
| parallel | failed | 1 / 1 / 1 / 0 / 37 |
| serial | passed | 0 / 0 / 0 / 0 / 0 |

**Failures** (pending triage):

- [ ] `tests/setup/qa-setup.setup.ts:30` — qa-setup › setup\qa-setup.setup.ts › Group 07 - QA setup prerequisites › 07-SU-SET-01: SETUP-01: Orders is enabled for Cake & Wedding Cottage (qa-setup) [07-SU-SET-01]

**Flaky** (passed on retry):

- `tests/setup/qa-setup.setup.ts:71` — qa-setup › setup\qa-setup.setup.ts › Group 07 - QA setup prerequisites › 07-SU-SET-02: SETUP-02: Operational modules are enabled for Evolve

**Did not run** (blocked):

- `tests/features/inventory/buy-down-vendors-manufacturers.spec.ts:21` — chromium › features\inventory\buy-down-vendors-manufacturers.spec.ts › Group 07 - Buy Down and Price Changes › 07-INV-BDN-04: Buy Down product grid columns sort and toggle (chromium)
- `tests/features/inventory/buy-down-vendors-manufacturers.spec.ts:40` — chromium › features\inventory\buy-down-vendors-manufacturers.spec.ts › Group 07 - Buy Down and Price Changes › 07-INV-BDN-05: Buy Down search with no match shows an informational message (chromium)
- `tests/features/inventory/buy-down-vendors-manufacturers.spec.ts:59` — chromium › features\inventory\buy-down-vendors-manufacturers.spec.ts › Group 08 - Vendors › 08-INV-VND-03: Vendors grid columns sort and toggle (chromium)
- `tests/features/inventory/buy-down-vendors-manufacturers.spec.ts:75` — chromium › features\inventory\buy-down-vendors-manufacturers.spec.ts › Group 08 - Vendors › 08-INV-VND-04: Vendors search with no match shows an informational message (chromium)
- `tests/features/inventory/buy-down-vendors-manufacturers.spec.ts:91` — chromium › features\inventory\buy-down-vendors-manufacturers.spec.ts › Group 09 - Manufacturers › 09-INV-MFR-02: Manufacturers grid columns sort and toggle (chromium)
- `tests/features/inventory/buy-down-vendors-manufacturers.spec.ts:106` — chromium › features\inventory\buy-down-vendors-manufacturers.spec.ts › Group 09 - Manufacturers › 09-INV-MFR-03: Manufacturers search with no match shows an informational message (chromium)
- `tests/features/inventory/departments.spec.ts:13` — chromium › features\inventory\departments.spec.ts › Group 10 - Departments and Categories › 10-INV-DPT-03: Departments grid columns sort and toggle (chromium)
- `tests/features/inventory/departments.spec.ts:28` — chromium › features\inventory\departments.spec.ts › Group 10 - Departments and Categories › 10-INV-DPT-04: Departments search with no match shows an informational message (chromium)
- `tests/features/inventory/departments.spec.ts:42` — chromium › features\inventory\departments.spec.ts › Group 10 - Departments and Categories › 10-INV-DPT-05: Sub Category grid columns sort and toggle (chromium)
- `tests/features/inventory/departments.spec.ts:61` — chromium › features\inventory\departments.spec.ts › Group 10 - Departments and Categories › 10-INV-DPT-06: Sub Category search with no match shows an informational message (chromium)
- `tests/features/inventory/inventory-snapshot.spec.ts:24` — chromium › features\inventory\inventory-snapshot.spec.ts › Group 11 - Inventory Snapshot › Non-Tech User (Cake & Wedding Cottage) › 11-INV-SNP-01: Snapshot page content and date search (chromium)
- `tests/features/inventory/inventory-snapshot.spec.ts:111` — chromium › features\inventory\inventory-snapshot.spec.ts › Group 11 - Inventory Snapshot › Tech User (Cake & Wedding Cottage) › 11-INV-SNP-05: Inventory Snapshot grid columns sort and toggle (chromium)
- `tests/features/inventory/inventory-snapshot.spec.ts:130` — chromium › features\inventory\inventory-snapshot.spec.ts › Group 11 - Inventory Snapshot › Tech User (Cake & Wedding Cottage) › 11-INV-SNP-06: Inventory Snapshot search with no match shows an informational message (chromium)
- `tests/features/inventory/inventory-snapshot.spec.ts:146` — chromium › features\inventory\inventory-snapshot.spec.ts › Group 11 - Inventory Snapshot › Master Retailer (Distribu-HQ selected) › 11-INV-SNP-07: master_retailer sees Inventory Snapshot values of its sub-retailers (chromium)
- `tests/features/inventory/landing-access.spec.ts:24` — chromium › features\inventory\landing-access.spec.ts › Group 01 - Inventory landing page and access › Non-Tech User (Cake & Wedding Cottage) › 01-INV-NAV-02: non_tech_user sees the CWC sub-modules plus Inventory Snapshot (chromium)
- `tests/features/inventory/landing-access.spec.ts:51` — chromium › features\inventory\landing-access.spec.ts › Group 01 - Inventory landing page and access › Tech User (Cake & Wedding Cottage) › 01-INV-NAV-04: tech_user opens Inventory Snapshot from the menu and by direct URL (chromium)
- `tests/features/inventory/landing-access.spec.ts:66` — chromium › features\inventory\landing-access.spec.ts › Group 01 - Inventory landing page and access › Tech User (Cake & Wedding Cottage) › 01-INV-NAV-07: tech_user opens a sub-module not enabled for CWC by URL (chromium)
- `tests/features/inventory/landing-access.spec.ts:96` — chromium › features\inventory\landing-access.spec.ts › Group 01 - Inventory landing page and access › Master Retailer (Distribu-HQ selected) › 01-INV-NAV-08: master_retailer opens a sub-module not enabled for HQ by URL (chromium)
- `tests/features/inventory/landing-access.spec.ts:125` — chromium › features\inventory\landing-access.spec.ts › Group 01 - Inventory landing page and access › Sub Retailer 1 (Evolve) › 01-INV-NAV-05: sub_retailer_1 requesting Inventory gets no server error (chromium)
- `tests/features/inventory/landing-access.spec.ts:148` — chromium › features\inventory\landing-access.spec.ts › Group 01 - Inventory landing page and access › Anonymous › 01-INV-NAV-06: Anonymous access to Inventory redirects to login (chromium)
- `tests/features/inventory/location-quantities-physical.spec.ts:24` — chromium › features\inventory\location-quantities-physical.spec.ts › Group 12 - Location Quantities › 12-INV-LQT-01: Location Quantities is empty until Search, then shows per-location quantities (chromium)
- `tests/features/inventory/location-quantities-physical.spec.ts:63` — chromium › features\inventory\location-quantities-physical.spec.ts › Group 13 - Physical Inventory › 13-INV-PHY-04: Physical Inventory grid without data shows an informational message (chromium)
- `tests/features/inventory/price-check.spec.ts:14` — chromium › features\inventory\price-check.spec.ts › Group 04 - Price Check/Change › 04-INV-PRC-02: Full Product Search filters and Reset in Price Check (chromium)
- `tests/features/inventory/price-check.spec.ts:69` — chromium › features\inventory\price-check.spec.ts › Group 04 - Price Check/Change › 04-INV-PRC-07: Price Check Search Results columns sort and toggle (chromium)
- `tests/features/inventory/price-check.spec.ts:91` — chromium › features\inventory\price-check.spec.ts › Group 04 - Price Check/Change › 04-INV-PRC-08: Price Check search with no match shows an informational message (chromium)
- `tests/features/inventory/product-quick-add.spec.ts:15` — chromium › features\inventory\product-quick-add.spec.ts › Group 03 - Product Quick Add › 03-INV-QAD-01: Quick Add page shows the entry controls (chromium)
- `tests/features/inventory/product-quick-add.spec.ts:39` — chromium › features\inventory\product-quick-add.spec.ts › Group 03 - Product Quick Add › 03-INV-QAD-09: Quick Add Search Results columns sort and toggle (chromium)
- `tests/features/inventory/product-quick-add.spec.ts:59` — chromium › features\inventory\product-quick-add.spec.ts › Group 03 - Product Quick Add › 03-INV-QAD-10: Quick Add lookup with an unknown Item Code shows an informational message (chromium)
- `tests/features/inventory/products.spec.ts:24` — chromium › features\inventory\products.spec.ts › Group 02 - Products search and grid › 02-INV-PRD-01: Products page shows all filters and buttons (chromium)
- `tests/features/inventory/products.spec.ts:103` — chromium › features\inventory\products.spec.ts › Group 02 - Products search and grid › 02-INV-PRD-07: Products grid shows the specified columns (chromium)
- `tests/features/inventory/products.spec.ts:137` — chromium › features\inventory\products.spec.ts › Group 02 - Products search and grid › 02-INV-PRD-10: Select Categories and Multi-Category choose several categories (chromium)
- `tests/features/inventory/products.spec.ts:173` — chromium › features\inventory\products.spec.ts › Group 02 - Products search and grid › 02-INV-PRD-13: Search with an Item Code that matches nothing (chromium)
- `tests/features/inventory/products.spec.ts:188` — chromium › features\inventory\products.spec.ts › Group 02 - Products search and grid › 02-INV-PRD-24: Products grid columns sort and toggle (chromium)
- `tests/features/inventory/purchase-orders-transfers.spec.ts:16` — chromium › features\inventory\purchase-orders-transfers.spec.ts › Group 05 - Purchase Orders › 05-INV-PO-06: Purchase Orders grid columns sort and toggle (chromium)
- `tests/features/inventory/purchase-orders-transfers.spec.ts:43` — chromium › features\inventory\purchase-orders-transfers.spec.ts › Group 05 - Purchase Orders › 05-INV-PO-07: Purchase Orders search with no match shows an informational message (chromium)
- `tests/features/inventory/purchase-orders-transfers.spec.ts:60` — chromium › features\inventory\purchase-orders-transfers.spec.ts › Group 06 - Inventory Transfers › Master Retailer (Distribu-HQ selected) › 06-INV-TRF-05: Transfers grid columns sort and toggle (chromium)
- `tests/features/inventory/purchase-orders-transfers.spec.ts:79` — chromium › features\inventory\purchase-orders-transfers.spec.ts › Group 06 - Inventory Transfers › Tech User (Cake & Wedding Cottage) › 06-INV-TRF-06: Transfers grid without transfers shows an informational message (chromium)

## RUN-20261215T112625 — FAILED

| Field | Value |
|---|---|
| Started | 2026-12-15T11:26:27.555Z |
| Duration | 648.9s |
| Suite / grep | `@inv` |
| Environment | qa |
| Passed / Failed / Flaky / Skipped / Did not run | 29 / 7 / 4 / 0 / 0 |

| Phase | Status | Passed / Failed / Flaky / Skipped / Did not run |
|---|---|---|
| parallel | failed | 29 / 7 / 4 / 0 / 0 |
| serial | passed | 0 / 0 / 0 / 0 / 0 |

**Failures** (pending triage):

- [x] `tests/features/inventory/buy-down-vendors-manufacturers.spec.ts:40` — chromium › features\inventory\buy-down-vendors-manufacturers.spec.ts › Group 07 - Buy Down and Price Changes › 07-INV-BDN-05: Buy Down search with no match shows an informational message (chromium) [07-INV-BDN-05]
- [x] `tests/features/inventory/buy-down-vendors-manufacturers.spec.ts:75` — chromium › features\inventory\buy-down-vendors-manufacturers.spec.ts › Group 08 - Vendors › 08-INV-VND-04: Vendors search with no match shows an informational message (chromium) [08-INV-VND-04]
- [x] `tests/features/inventory/location-quantities-physical.spec.ts:24` — chromium › features\inventory\location-quantities-physical.spec.ts › Group 12 - Location Quantities › 12-INV-LQT-01: Location Quantities is empty until Search, then shows per-location quantities (chromium) [12-INV-LQT-01]
- [x] `tests/features/inventory/price-check.spec.ts:91` — chromium › features\inventory\price-check.spec.ts › Group 04 - Price Check/Change › 04-INV-PRC-08: Price Check search with no match shows an informational message (chromium) [04-INV-PRC-08]
- [x] `tests/features/inventory/product-quick-add.spec.ts:59` — chromium › features\inventory\product-quick-add.spec.ts › Group 03 - Product Quick Add › 03-INV-QAD-10: Quick Add lookup with an unknown Item Code shows an informational message (chromium) [03-INV-QAD-10]
- [x] `tests/features/inventory/products.spec.ts:173` — chromium › features\inventory\products.spec.ts › Group 02 - Products search and grid › 02-INV-PRD-13: Search with an Item Code that matches nothing (chromium) [02-INV-PRD-13]
- [x] `tests/features/inventory/purchase-orders-transfers.spec.ts:16` — chromium › features\inventory\purchase-orders-transfers.spec.ts › Group 05 - Purchase Orders › 05-INV-PO-06: Purchase Orders grid columns sort and toggle (chromium) [05-INV-PO-06]

**Flaky** (passed on retry):

- `tests/setup/qa-setup.setup.ts:71` — qa-setup › setup\qa-setup.setup.ts › Group 07 - QA setup prerequisites › 07-SU-SET-02: SETUP-02: Operational modules are enabled for Evolve
- `tests/features/inventory/departments.spec.ts:42` — chromium › features\inventory\departments.spec.ts › Group 10 - Departments and Categories › 10-INV-DPT-05: Sub Category grid columns sort and toggle
- `tests/features/inventory/inventory-snapshot.spec.ts:24` — chromium › features\inventory\inventory-snapshot.spec.ts › Group 11 - Inventory Snapshot › Non-Tech User (Cake & Wedding Cottage) › 11-INV-SNP-01: Snapshot page content and date search
- `tests/features/inventory/inventory-snapshot.spec.ts:111` — chromium › features\inventory\inventory-snapshot.spec.ts › Group 11 - Inventory Snapshot › Tech User (Cake & Wedding Cottage) › 11-INV-SNP-05: Inventory Snapshot grid columns sort and toggle

### Triage — RUN-20261215T112625 (2026-12-15)

| Test | TC-ID | Classification | Evidence | Action taken | Result |
|---|---|---|---|---|---|
| `tests/features/inventory/products.spec.ts:173` | 02-INV-PRD-13 | PRODUCT_DEFECT | verify RUN-20261215T114606 failed 3/3: no-match message cell missing | Linked to BUG-007 (existing, confidence upgraded) | open defect |
| `tests/features/inventory/product-quick-add.spec.ts:59` | 03-INV-QAD-10 | PRODUCT_DEFECT | failed 3/3, same assertion | Linked to BUG-007 (existing) | open defect |
| `tests/features/inventory/price-check.spec.ts:91` | 04-INV-PRC-08 | PRODUCT_DEFECT | first run page.goto timeout (load), verify 3/3 failed on message cell | Linked to BUG-007 (existing) | open defect |
| `tests/features/inventory/buy-down-vendors-manufacturers.spec.ts:40` | 07-INV-BDN-05 | PRODUCT_DEFECT | failed 3/3, same assertion | Linked to BUG-007 (existing) | open defect |
| `tests/features/inventory/buy-down-vendors-manufacturers.spec.ts:75` | 08-INV-VND-04 | PRODUCT_DEFECT | failed 3/3 on waitForResponse; error-context shows "There are no vendors in the system yet." and no on-open grid request | Linked to BUG-007 (existing); on-open load removal may be REQUIREMENT_DRIFT, see BUG-007 note | open defect |
| `tests/features/inventory/location-quantities-physical.spec.ts:24` | 12-INV-LQT-01 | PRODUCT_DEFECT | error toast visible 3/3 in verify | BUG-DRAFT-009 (existing, confidence 40% to 85%) | awaiting verification |
| `tests/features/inventory/purchase-orders-transfers.spec.ts:16` | 05-INV-PO-06 | PRODUCT_DEFECT | failed 3/3 "icon asc but rows are unsorted" | Linked to BUG-008 (existing, verified) | open defect |

Flaky (no action, passed on retry; not re-investigated): 07-SU-SET-02, 10-INV-DPT-05, 11-INV-SNP-01, 11-INV-SNP-05 (server-load pattern also seen in BUG-DRAFT-009 notes).

**Self-heal changes:** none.
**Follow-ups:** live MCP snapshot was not taken in this triage; evidence is the verify run plus error-context snapshots and the 2026-12-11 UI walks recorded in the bugs. Consider `/sync-test-cases` for the Vendors on-open load question.

**Update 2026-12-15 — 08-INV-VND-04 healed (REQUIREMENT_DRIFT, approved):** the Vendors grid loads only after **Search** (OBS-033). Test case updated and the spec now clicks **Search** before `searchByName`. Verify run (3 repeats, no retries): 3/3 passed, so the earlier PRODUCT_DEFECT/BUG-007 attribution for this test was wrong; the Vendors wording part of BUG-007 no longer reproduces.

## RUN-20261215T121442 — FAILED

| Field | Value |
|---|---|
| Started | 2026-12-15T12:14:44.992Z |
| Duration | 773.2s |
| Suite / grep | `@rtl` |
| Environment | qa |
| Passed / Failed / Flaky / Skipped / Did not run | 28 / 3 / 1 / 0 / 0 |

| Phase | Status | Passed / Failed / Flaky / Skipped / Did not run |
|---|---|---|
| parallel | failed | 16 / 3 / 1 / 0 / 0 |
| serial | passed | 12 / 0 / 0 / 0 / 0 |

**Failures** (pending triage):

- [x] `tests/features/multi-retailer/company-selection.spec.ts:172` — chromium › features\multi-retailer\company-selection.spec.ts › Group 03 - Company selection after login › Sub-Retailer 1 signed in (Evolve) › 03-RTL-SEL-13: Sub-Retailer cannot reach other companies through /Account/SelectRetailer (chromium) [03-RTL-SEL-13]
- [x] `tests/features/multi-retailer/master-retailer-scope.spec.ts:145` — chromium › features\multi-retailer\master-retailer-scope.spec.ts › Group 04 - Master Retailer data scope › 04-RTL-MST-05: Master Retailer user menu offers Change Location/Company (chromium) [04-RTL-MST-05]
- [x] `tests/features/multi-retailer/master-retailer-scope.spec.ts:74` — chromium › features\multi-retailer\master-retailer-scope.spec.ts › Group 04 - Master Retailer data scope › 04-RTL-MST-08: Location Quantities columns sort and toggle (chromium) [04-RTL-MST-08]

**Flaky** (passed on retry):

- `tests/features/multi-retailer/master-retailer-scope.spec.ts:60` — chromium › features\multi-retailer\master-retailer-scope.spec.ts › Group 04 - Master Retailer data scope › 04-RTL-MST-03: Location Quantities shows quantity columns per linked company

## RUN-20261215T135637 — FAILED

| Field | Value |
|---|---|
| Started | 2026-12-15T13:56:40.114Z |
| Duration | 99.7s |
| Suite / grep | `@bmp` |
| Environment | qa |
| Passed / Failed / Flaky / Skipped / Did not run | 6 / 4 / 0 / 0 / 0 |

| Phase | Status | Passed / Failed / Flaky / Skipped / Did not run |
|---|---|---|
| parallel | failed | 6 / 4 / 0 / 0 / 0 |
| serial | passed | 0 / 0 / 0 / 0 / 0 |

**Failures** (pending triage):

- [ ] `tests/features/bumpbar/bumpbar-configuration.spec.ts:61` — chromium › features\bumpbar\bumpbar-configuration.spec.ts › Group 01 - Bumpbar Configuration › Tech User › 01-BMP-CFG-09: Network failure while opening Bumpbar Configuration (chromium) [01-BMP-CFG-09]
- [ ] `tests/features/bumpbar/bumpbar-configuration.spec.ts:34` — chromium › features\bumpbar\bumpbar-configuration.spec.ts › Group 01 - Bumpbar Configuration › Tech User › 01-BMP-CFG-08: Refresh and Back/Forward on Bumpbar Configuration (chromium) [01-BMP-CFG-08]
- [ ] `tests/features/bumpbar/bumpbar-configuration.spec.ts:16` — chromium › features\bumpbar\bumpbar-configuration.spec.ts › Group 01 - Bumpbar Configuration › Tech User › 01-BMP-CFG-01: tech_user opens Bumpbar Configuration (chromium) [01-BMP-CFG-01]
- [ ] `tests/features/bumpbar/entry-points.spec.ts:12` — chromium › features\bumpbar\entry-points.spec.ts › Group 03 - Bumpbar entry points › 03-BMP-NAV-01: No role has a top-level Bumpbar navbar entry (chromium) [03-BMP-NAV-01]

## RUN-20261215T135822 — FAILED

| Field | Value |
|---|---|
| Started | 2026-12-15T13:58:24.152Z |
| Duration | 96.3s |
| Suite / grep | `@bmp` |
| Environment | qa |
| Passed / Failed / Flaky / Skipped / Did not run | 6 / 4 / 0 / 0 / 0 |

| Phase | Status | Passed / Failed / Flaky / Skipped / Did not run |
|---|---|---|
| parallel | failed | 6 / 4 / 0 / 0 / 0 |
| serial | passed | 0 / 0 / 0 / 0 / 0 |

**Failures** (pending triage):

- [ ] `tests/features/bumpbar/bumpbar-configuration.spec.ts:61` — chromium › features\bumpbar\bumpbar-configuration.spec.ts › Group 01 - Bumpbar Configuration › Tech User › 01-BMP-CFG-09: Network failure while opening Bumpbar Configuration (chromium) [01-BMP-CFG-09]
- [ ] `tests/features/bumpbar/bumpbar-configuration.spec.ts:34` — chromium › features\bumpbar\bumpbar-configuration.spec.ts › Group 01 - Bumpbar Configuration › Tech User › 01-BMP-CFG-08: Refresh and Back/Forward on Bumpbar Configuration (chromium) [01-BMP-CFG-08]
- [ ] `tests/features/bumpbar/bumpbar-configuration.spec.ts:16` — chromium › features\bumpbar\bumpbar-configuration.spec.ts › Group 01 - Bumpbar Configuration › Tech User › 01-BMP-CFG-01: tech_user opens Bumpbar Configuration (chromium) [01-BMP-CFG-01]
- [ ] `tests/features/bumpbar/entry-points.spec.ts:12` — chromium › features\bumpbar\entry-points.spec.ts › Group 03 - Bumpbar entry points › 03-BMP-NAV-01: No role has a top-level Bumpbar navbar entry (chromium) [03-BMP-NAV-01]

## RUN-20261215T140003 — FAILED

| Field | Value |
|---|---|
| Started | 2026-12-15T14:00:05.230Z |
| Duration | 96.7s |
| Suite / grep | `@bmp` |
| Environment | qa |
| Passed / Failed / Flaky / Skipped / Did not run | 6 / 4 / 0 / 0 / 0 |

| Phase | Status | Passed / Failed / Flaky / Skipped / Did not run |
|---|---|---|
| parallel | failed | 6 / 4 / 0 / 0 / 0 |
| serial | passed | 0 / 0 / 0 / 0 / 0 |

**Failures** (pending triage):

- [ ] `tests/features/bumpbar/bumpbar-configuration.spec.ts:61` — chromium › features\bumpbar\bumpbar-configuration.spec.ts › Group 01 - Bumpbar Configuration › Tech User › 01-BMP-CFG-09: Network failure while opening Bumpbar Configuration (chromium) [01-BMP-CFG-09]
- [ ] `tests/features/bumpbar/bumpbar-configuration.spec.ts:34` — chromium › features\bumpbar\bumpbar-configuration.spec.ts › Group 01 - Bumpbar Configuration › Tech User › 01-BMP-CFG-08: Refresh and Back/Forward on Bumpbar Configuration (chromium) [01-BMP-CFG-08]
- [ ] `tests/features/bumpbar/bumpbar-configuration.spec.ts:16` — chromium › features\bumpbar\bumpbar-configuration.spec.ts › Group 01 - Bumpbar Configuration › Tech User › 01-BMP-CFG-01: tech_user opens Bumpbar Configuration (chromium) [01-BMP-CFG-01]
- [ ] `tests/features/bumpbar/entry-points.spec.ts:12` — chromium › features\bumpbar\entry-points.spec.ts › Group 03 - Bumpbar entry points › 03-BMP-NAV-01: No role has a top-level Bumpbar navbar entry (chromium) [03-BMP-NAV-01]

## RUN-20261215T140420 — FAILED

| Field | Value |
|---|---|
| Started | 2026-12-15T14:04:21.918Z |
| Duration | 0s |
| Suite / grep | `/.*/` |
| Environment | qa |
| Passed / Failed / Flaky / Skipped / Did not run | 0 / 0 / 0 / 0 / 0 |

| Phase | Status | Passed / Failed / Flaky / Skipped / Did not run |
|---|---|---|
| parallel | failed | 0 / 0 / 0 / 0 / 0 |
| serial | passed | 0 / 0 / 0 / 0 / 0 |

## RUN-20261215T140423 — FAILED

| Field | Value |
|---|---|
| Started | 2026-12-15T14:04:24.202Z |
| Duration | 0s |
| Suite / grep | `/.*/` |
| Environment | qa |
| Passed / Failed / Flaky / Skipped / Did not run | 0 / 0 / 0 / 0 / 0 |

| Phase | Status | Passed / Failed / Flaky / Skipped / Did not run |
|---|---|---|
| parallel | failed | 0 / 0 / 0 / 0 / 0 |
| serial | passed | 0 / 0 / 0 / 0 / 0 |

## RUN-20261215T140425 — FAILED

| Field | Value |
|---|---|
| Started | 2026-12-15T14:04:26.462Z |
| Duration | 0s |
| Suite / grep | `/.*/` |
| Environment | qa |
| Passed / Failed / Flaky / Skipped / Did not run | 0 / 0 / 0 / 0 / 0 |

| Phase | Status | Passed / Failed / Flaky / Skipped / Did not run |
|---|---|---|
| parallel | failed | 0 / 0 / 0 / 0 / 0 |
| serial | passed | 0 / 0 / 0 / 0 / 0 |

## RUN-20261215T140430 — FAILED

| Field | Value |
|---|---|
| Started | 2026-12-15T14:04:32.875Z |
| Duration | 97.9s |
| Suite / grep | `@bmp` |
| Environment | qa |
| Passed / Failed / Flaky / Skipped / Did not run | 7 / 3 / 0 / 0 / 0 |

| Phase | Status | Passed / Failed / Flaky / Skipped / Did not run |
|---|---|---|
| parallel | failed | 7 / 3 / 0 / 0 / 0 |
| serial | passed | 0 / 0 / 0 / 0 / 0 |

**Failures** (pending triage):

- [ ] `tests/features/bumpbar/bumpbar-configuration.spec.ts:34` — chromium › features\bumpbar\bumpbar-configuration.spec.ts › Group 01 - Bumpbar Configuration › Tech User › 01-BMP-CFG-08: Refresh and Back/Forward on Bumpbar Configuration (chromium) [01-BMP-CFG-08]
- [ ] `tests/features/bumpbar/bumpbar-configuration.spec.ts:16` — chromium › features\bumpbar\bumpbar-configuration.spec.ts › Group 01 - Bumpbar Configuration › Tech User › 01-BMP-CFG-01: tech_user opens Bumpbar Configuration (chromium) [01-BMP-CFG-01]
- [ ] `tests/features/bumpbar/entry-points.spec.ts:12` — chromium › features\bumpbar\entry-points.spec.ts › Group 03 - Bumpbar entry points › 03-BMP-NAV-01: No role has a top-level Bumpbar navbar entry (chromium) [03-BMP-NAV-01]

## RUN-20261215T140613 — FAILED

| Field | Value |
|---|---|
| Started | 2026-12-15T14:06:15.425Z |
| Duration | 95.4s |
| Suite / grep | `@bmp` |
| Environment | qa |
| Passed / Failed / Flaky / Skipped / Did not run | 7 / 3 / 0 / 0 / 0 |

| Phase | Status | Passed / Failed / Flaky / Skipped / Did not run |
|---|---|---|
| parallel | failed | 7 / 3 / 0 / 0 / 0 |
| serial | passed | 0 / 0 / 0 / 0 / 0 |

**Failures** (pending triage):

- [ ] `tests/features/bumpbar/bumpbar-configuration.spec.ts:34` — chromium › features\bumpbar\bumpbar-configuration.spec.ts › Group 01 - Bumpbar Configuration › Tech User › 01-BMP-CFG-08: Refresh and Back/Forward on Bumpbar Configuration (chromium) [01-BMP-CFG-08]
- [ ] `tests/features/bumpbar/bumpbar-configuration.spec.ts:16` — chromium › features\bumpbar\bumpbar-configuration.spec.ts › Group 01 - Bumpbar Configuration › Tech User › 01-BMP-CFG-01: tech_user opens Bumpbar Configuration (chromium) [01-BMP-CFG-01]
- [ ] `tests/features/bumpbar/entry-points.spec.ts:12` — chromium › features\bumpbar\entry-points.spec.ts › Group 03 - Bumpbar entry points › 03-BMP-NAV-01: No role has a top-level Bumpbar navbar entry (chromium) [03-BMP-NAV-01]

## RUN-20261215T140753 — FAILED

| Field | Value |
|---|---|
| Started | 2026-12-15T14:07:55.346Z |
| Duration | 109.9s |
| Suite / grep | `@bmp` |
| Environment | qa |
| Passed / Failed / Flaky / Skipped / Did not run | 7 / 3 / 0 / 0 / 0 |

| Phase | Status | Passed / Failed / Flaky / Skipped / Did not run |
|---|---|---|
| parallel | failed | 7 / 3 / 0 / 0 / 0 |
| serial | passed | 0 / 0 / 0 / 0 / 0 |

**Failures** (pending triage):

- [ ] `tests/features/bumpbar/bumpbar-configuration.spec.ts:34` — chromium › features\bumpbar\bumpbar-configuration.spec.ts › Group 01 - Bumpbar Configuration › Tech User › 01-BMP-CFG-08: Refresh and Back/Forward on Bumpbar Configuration (chromium) [01-BMP-CFG-08]
- [ ] `tests/features/bumpbar/bumpbar-configuration.spec.ts:16` — chromium › features\bumpbar\bumpbar-configuration.spec.ts › Group 01 - Bumpbar Configuration › Tech User › 01-BMP-CFG-01: tech_user opens Bumpbar Configuration (chromium) [01-BMP-CFG-01]
- [ ] `tests/features/bumpbar/entry-points.spec.ts:12` — chromium › features\bumpbar\entry-points.spec.ts › Group 03 - Bumpbar entry points › 03-BMP-NAV-01: No role has a top-level Bumpbar navbar entry (chromium) [03-BMP-NAV-01]

## RUN-20261215T141827 — PASSED

| Field | Value |
|---|---|
| Started | 2026-12-15T14:18:27.263Z |
| Duration | 58.3s |
| Suite / grep | `@bmp` |
| Environment | qa |
| Passed / Failed / Flaky / Skipped / Did not run | 10 / 0 / 0 / 0 / 0 |

## RUN-20261215T141932 — PASSED

| Field | Value |
|---|---|
| Started | 2026-12-15T14:19:32.433Z |
| Duration | 54.4s |
| Suite / grep | `@bmp` |
| Environment | qa |
| Passed / Failed / Flaky / Skipped / Did not run | 10 / 0 / 0 / 0 / 0 |

## RUN-20261215T142030 — PASSED

| Field | Value |
|---|---|
| Started | 2026-12-15T14:20:30.112Z |
| Duration | 56s |
| Suite / grep | `@bmp` |
| Environment | qa |
| Passed / Failed / Flaky / Skipped / Did not run | 10 / 0 / 0 / 0 / 0 |

## RUN-20261215T142206 — PASSED

| Field | Value |
|---|---|
| Started | 2026-12-15T14:22:06.395Z |
| Duration | 51.6s |
| Suite / grep | `@bmp` |
| Environment | qa |
| Passed / Failed / Flaky / Skipped / Did not run | 10 / 0 / 0 / 0 / 0 |

## RUN-20261215T142718 — PASSED

| Field | Value |
|---|---|
| Started | 2026-12-15T14:27:18.211Z |
| Duration | 74.9s |
| Suite / grep | `@bmp` |
| Environment | qa |
| Passed / Failed / Flaky / Skipped / Did not run | 10 / 0 / 0 / 0 / 0 |

## RUN-20261221T062822 — FAILED

| Field | Value |
|---|---|
| Started | 2026-12-21T06:28:22.368Z |
| Duration | 129.9s |
| Suite / grep | `/.*/` |
| Environment | qa |
| Passed / Failed / Flaky / Skipped / Did not run | 6 / 1 / 0 / 0 / 0 |

**Failures** (pending triage):

- [x] `tests/features/inventory/price-check.spec.ts:118` — chromium › features\inventory\price-check.spec.ts › Group 04 - Price Check/Change › Tech User (Cake & Wedding Cottage) › 04-INV-PRC-08: Price Check search with no match shows an informational message (chromium) [04-INV-PRC-08]

## RUN-20261221T084115 — FAILED

| Field | Value |
|---|---|
| Started | 2026-12-21T08:41:18.191Z |
| Duration | 110s |
| Suite / grep | `@rpt` |
| Environment | qa |
| Passed / Failed / Flaky / Skipped / Did not run | 16 / 2 / 0 / 0 / 0 |

| Phase | Status | Passed / Failed / Flaky / Skipped / Did not run |
|---|---|---|
| parallel | failed | 16 / 2 / 0 / 0 / 0 |
| serial | passed | 0 / 0 / 0 / 0 / 0 |

**Failures** (pending triage):

- [x] `tests/features/reports/execution.spec.ts:19` — chromium › features\reports\execution.spec.ts › Group 03 - Report execution › 03-RPT-EXE-08: Server error or network drop while generating a report (chromium) [03-RPT-EXE-08]
- [x] `tests/features/reports/execution.spec.ts:58` — chromium › features\reports\execution.spec.ts › Group 03 - Report execution › 03-RPT-EXE-12: Special characters in free-text report parameters (chromium) [03-RPT-EXE-12]

## RUN-20261221T084808 — FAILED

| Field | Value |
|---|---|
| Started | 2026-12-21T08:48:10.538Z |
| Duration | 107.7s |
| Suite / grep | `@rpt` |
| Environment | qa |
| Passed / Failed / Flaky / Skipped / Did not run | 16 / 2 / 0 / 0 / 0 |

| Phase | Status | Passed / Failed / Flaky / Skipped / Did not run |
|---|---|---|
| parallel | failed | 16 / 2 / 0 / 0 / 0 |
| serial | passed | 0 / 0 / 0 / 0 / 0 |

**Failures** (pending triage):

- [x] `tests/features/reports/execution.spec.ts:19` — chromium › features\reports\execution.spec.ts › Group 03 - Report execution › 03-RPT-EXE-08: Server error or network drop while generating a report (chromium) [03-RPT-EXE-08]
- [x] `tests/features/reports/execution.spec.ts:58` — chromium › features\reports\execution.spec.ts › Group 03 - Report execution › 03-RPT-EXE-12: Special characters in free-text report parameters (chromium) [03-RPT-EXE-12]

## RUN-20261221T091109 — FAILED

| Field | Value |
|---|---|
| Started | 2026-12-21T09:11:12.009Z |
| Duration | 224.8s |
| Suite / grep | `(01-HOME-SIN-03|01-HOME-SIN-05|01-HOME-SIN-06|01-HOME-SIN-07|01-HOME-SIN-08|01-HOME-SIN-09|01-HOME-SIN-10|01-HOME-SIN-11|01-HOME-SIN-12|01-HOME-SIN-13|01-HOME-SIN-14|01-HOME-SIN-15|01-HOME-SIN-16|01-HOME-SIN-17|01-HOME-SIN-18|01-HOME-SIN-19|02-HOME-NAV-07|02-HOME-NAV-10|02-HOME-NAV-11|02-HOME-NAV-12|02-HOME-NAV-14|02-HOME-NAV-15|02-HOME-NAV-16|02-HOME-NAV-17|02-HOME-NAV-18|02-HOME-NAV-21|03-HOME-TIL-01|03-HOME-TIL-02|03-HOME-TIL-08|03-HOME-TIL-09|04-HOME-LND-02|04-HOME-LND-03|06-HOME-SES-01|06-HOME-SES-02|06-HOME-SES-03|06-HOME-SES-04|06-HOME-SES-05|06-HOME-SES-06|06-HOME-SES-07):` |
| Environment | qa |
| Passed / Failed / Flaky / Skipped / Did not run | 41 / 1 / 0 / 0 / 0 |

| Phase | Status | Passed / Failed / Flaky / Skipped / Did not run |
|---|---|---|
| parallel | failed | 39 / 1 / 0 / 0 / 0 |
| serial | passed | 2 / 0 / 0 / 0 / 0 |

**Failures** (pending triage):

- [x] `tests/features/home-navigation/session-cookies.spec.ts:57` — chromium › features\home-navigation\session-cookies.spec.ts › Group 02 - Navbar and user menu › 02-HOME-NAV-21: Sign-in cookie is not accepted after sign out (chromium) [02-HOME-NAV-21]

## RUN-20261221T091511 — FAILED

| Field | Value |
|---|---|
| Started | 2026-12-21T09:15:13.283Z |
| Duration | 172s |
| Suite / grep | `(01-CFG-PAG-02|01-CFG-PAG-04|01-CFG-PAG-05|01-CFG-PAG-06|01-CFG-PAG-07|01-CFG-PAG-08|01-CFG-PAG-10|02-CFG-COM-02|02-CFG-COM-04|02-CFG-COM-05|02-CFG-COM-06|02-CFG-COM-07|02-CFG-COM-09|03-CFG-USR-01|03-CFG-USR-03|04-CFG-RRC-01|05-CFG-OSC-01|06-CFG-CCT-02|06-CFG-CCT-03|06-CFG-CCT-04|06-CFG-CCT-05|06-CFG-CCT-06|06-CFG-CCT-07|07-CFG-PIC-02|07-CFG-PIC-04|08-CFG-SDC-01|08-CFG-SDC-02|08-CFG-SDC-03|10-CFG-TEC-02|10-CFG-TEC-04|11-CFG-VIS-02|11-CFG-VIS-04|11-CFG-VIS-05|11-CFG-VIS-06|11-CFG-VIS-08|12-CFG-SAV-02|12-CFG-SAV-05|12-CFG-SAV-06):` |
| Environment | qa |
| Passed / Failed / Flaky / Skipped / Did not run | 39 / 2 / 0 / 0 / 0 |

| Phase | Status | Passed / Failed / Flaky / Skipped / Did not run |
|---|---|---|
| parallel | failed | 38 / 2 / 0 / 0 / 0 |
| serial | passed | 1 / 0 / 0 / 0 / 0 |

**Failures** (pending triage):

- [x] `tests/features/configuration/configuration-page.spec.ts:116` — chromium › features\configuration\configuration-page.spec.ts › Group 01 - Configuration page and accordions › Tech User › 01-CFG-PAG-10: Sub-page titles and headings (chromium) [01-CFG-PAG-10]
- [x] `tests/features/configuration/control-sections.spec.ts:267` — chromium › features\configuration\control-sections.spec.ts › Group 08 - Shipping & Delivery Control › Tech User (Cake & Wedding Cottage) › 08-CFG-SDC-02: Bumpbar Configuration heading at CWC (chromium) [08-CFG-SDC-02]

## RUN-20261221T091808 — FAILED

| Field | Value |
|---|---|
| Started | 2026-12-21T09:18:10.765Z |
| Duration | 475.6s |
| Suite / grep | `(01-SU-NAV-03|02-SU-LST-02|02-SU-LST-03|02-SU-LST-06|02-SU-LST-07|02-SU-LST-08|02-SU-LST-09|02-SU-LST-10|02-SU-LST-12|02-SU-LST-13|02-SU-LST-14|02-SU-LST-15|02-SU-LST-18|02-SU-LST-21|03-SU-DET-02|03-SU-DET-04|03-SU-DET-07|03-SU-DET-09|04-SU-MOD-02|04-SU-MOD-03|04-SU-MOD-05|04-SU-MOD-06|04-SU-MOD-07|05-SU-OPT-02|05-SU-OPT-05|05-SU-OPT-06|06-SU-ACC-04):` |
| Environment | qa |
| Passed / Failed / Flaky / Skipped / Did not run | 25 / 3 / 2 / 0 / 0 |

| Phase | Status | Passed / Failed / Flaky / Skipped / Did not run |
|---|---|---|
| parallel | failed | 22 / 1 / 2 / 0 / 0 |
| serial | failed | 3 / 2 / 0 / 0 / 0 |

**Failures** (pending triage):

- [x] `tests/features/super-user/modules-tab.spec.ts:52` — chromium › features\super-user\modules-tab.spec.ts › Group 04 - Modules tab › Distribu-HQ (read only) › 04-SU-MOD-06: Module items are keyboard operable and expose their checked state (chromium) [04-SU-MOD-06]
- [x] `tests/features/super-user/modules-tab.spec.ts:141` — serial-state › features\super-user\modules-tab.spec.ts › Group 04 - Modules tab › Cake & Wedding Cottage (QA-safe, state-changing) › Save Modules persistence › 04-SU-MOD-05: Double-click on Save Modules saves once (serial-state) [04-SU-MOD-05]
- [x] `tests/features/super-user/options-global-settings.spec.ts:108` — serial-state › features\super-user\options-global-settings.spec.ts › Group 05 - Options and Global Settings › 05-SU-OPT-06: Retailer Groups search with no match shows an informational message (serial-state) [05-SU-OPT-06]

**Flaky** (passed on retry):

- `tests/features/super-user/company-details.spec.ts:70` — chromium › features\super-user\company-details.spec.ts › Group 03 - Company details › Distribu-HQ (read only) › 03-SU-DET-04: Details tab shows General Information fields
- `tests/features/super-user/company-details.spec.ts:109` — chromium › features\super-user\company-details.spec.ts › Group 03 - Company details › 03-SU-DET-09: Company Users grid columns sort and toggle

## RUN-20261221T102948 — PASSED

| Field | Value |
|---|---|
| Started | 2026-12-21T10:29:48.573Z |
| Duration | 8.4s |
| Suite / grep | `tech_user` |
| Environment | qa |
| Passed / Failed / Flaky / Skipped / Did not run | 2 / 0 / 0 / 0 / 0 |

## RUN-20261221T103046 — PASSED

| Field | Value |
|---|---|
| Started | 2026-12-21T10:30:46.926Z |
| Duration | 96.1s |
| Suite / grep | `/.*/` |
| Environment | qa |
| Passed / Failed / Flaky / Skipped / Did not run | 11 / 0 / 0 / 0 / 0 |

## RUN-20261221T140927 — FAILED

| Field | Value |
|---|---|
| Started | 2026-12-21T14:09:29.254Z |
| Duration | 304.7s |
| Suite / grep | `/.*/` |
| Environment | qa |
| Passed / Failed / Flaky / Skipped / Did not run | 55 / 3 / 0 / 0 / 0 |

| Phase | Status | Passed / Failed / Flaky / Skipped / Did not run |
|---|---|---|
| parallel | failed | 53 / 3 / 0 / 0 / 0 |
| serial | passed | 2 / 0 / 0 / 0 / 0 |

**Failures** (pending triage):

- [ ] `tests/features/home-navigation/route-edge-cases.spec.ts:65` — chromium › features\home-navigation\route-edge-cases.spec.ts › Group 02 - Navbar and user menu › Tech User (stored session) › 02-HOME-NAV-22: Invalid record ID shows a friendly error, not a server exception (chromium) [02-HOME-NAV-22]
- [ ] `tests/features/home-navigation/route-edge-cases.spec.ts:91` — chromium › features\home-navigation\route-edge-cases.spec.ts › Group 02 - Navbar and user menu › Tech User (stored session) › 02-HOME-NAV-23: Markup in the page address does not cause a server error (chromium) [02-HOME-NAV-23]
- [ ] `tests/features/home-navigation/session-cookies.spec.ts:57` — chromium › features\home-navigation\session-cookies.spec.ts › Group 02 - Navbar and user menu › 02-HOME-NAV-21: Sign-in cookie is not accepted after sign out (chromium) [02-HOME-NAV-21]

## RUN-20261229T053500 — FAILED

| Field | Value |
|---|---|
| Started | 2026-12-29T05:35:03.405Z |
| Duration | 491.8s |
| Suite / grep | `@cfg` |
| Environment | qa |
| Passed / Failed / Flaky / Skipped / Did not run | 48 / 6 / 0 / 0 / 0 |

| Phase | Status | Passed / Failed / Flaky / Skipped / Did not run |
|---|---|---|
| parallel | failed | 47 / 6 / 0 / 0 / 0 |
| serial | passed | 1 / 0 / 0 / 0 / 0 |

**Failures** (pending triage):

- [x] `tests/features/configuration/company-control.spec.ts:118` — chromium › features\configuration\company-control.spec.ts › Group 02 - Company Control › Tech User › 02-CFG-COM-10: Payment Types grid columns sort and toggle (chromium) [02-CFG-COM-10]
- [x] `tests/features/configuration/control-sections.spec.ts:62` — chromium › features\configuration\control-sections.spec.ts › Group 06 - Customer Control › Tech User (Cake & Wedding Cottage) › 06-CFG-CCT-01: Customer Control links at CWC (chromium) [06-CFG-CCT-01]
- [x] `tests/features/configuration/control-sections.spec.ts:259` — chromium › features\configuration\control-sections.spec.ts › Group 07 - Product & Inventory Control › Non-Tech User (Cake & Wedding Cottage) › 07-CFG-PIC-05: A package type of another company cannot be opened by changing the address (chromium) [07-CFG-PIC-05]
- [x] `tests/features/configuration/control-sections.spec.ts:311` — chromium › features\configuration\control-sections.spec.ts › Group 08 - Shipping & Delivery Control › Tech User (Cake & Wedding Cottage) › 08-CFG-SDC-04: Shipping Carriers search with markup is handled cleanly (chromium) [08-CFG-SDC-04]
- [x] `tests/features/configuration/control-sections.spec.ts:356` — chromium › features\configuration\control-sections.spec.ts › Group 09 - Pomodo POS Control › 09-CFG-POS-02: POS Registers grid columns sort and toggle (chromium) [09-CFG-POS-02]
- [x] `tests/features/configuration/tech-visibility.spec.ts:129` — chromium › features\configuration\tech-visibility.spec.ts › Group 11 - Tech versus Non-Tech visibility › 11-CFG-VIS-09: Non-Tech User cannot read Tech User Config Options data (chromium) [11-CFG-VIS-09]

### Triage — RUN-20261229T053500 (2026-12-29)

| Test | TC-ID | Classification | Evidence | Action taken | Result |
|---|---|---|---|---|---|
| `tests/features/configuration/company-control.spec.ts:118` | 02-CFG-COM-10 | PRODUCT_DEFECT | verify 3/3 failed; live: Type column unsorted after click 1, unchanged after click 2 | BUG-DRAFT-027 (existing, confidence upgraded 92% -> 97%) | open defect |
| `tests/features/configuration/control-sections.spec.ts:62` | 06-CFG-CCT-01 | REQUIREMENT_DRIFT | verify 3/3 failed; live snapshot: CWC Customer Control lists 8 links incl. Account Receivable Options and Customer Loyalty; AR page opens normally (screenshot `qa/exploration/screenshots/2026-12-29-cfg-cwc-customer-control-ar.png`) | No code or test-case change; recorded for /sync-test-cases (Q-CFG-014) | awaiting PO/QA decision |
| `tests/features/configuration/control-sections.spec.ts:259` | 07-CFG-PIC-05 | PRODUCT_DEFECT | verify 3/3 failed; live (non_tech_user): PackageType/100 returns RetailerId 57 and fills the form | BUG-DRAFT-024 (existing, confidence upgraded 90% -> 97%) | open defect |
| `tests/features/configuration/control-sections.spec.ts:311` | 08-CFG-SDC-04 | PRODUCT_DEFECT | verify 3/3 failed; live: `<b>x</b>` in Carrier gives "An unexpected error occurred while fetching shipping carriers." (HTTP 200) | BUG-DRAFT-025 (existing, confidence upgraded 90% -> 97%) | open defect |
| `tests/features/configuration/control-sections.spec.ts:356` | 09-CFG-POS-02 | PRODUCT_DEFECT | verify 3/3 failed; live: Sync Active reads No, Yes, Yes after both clicks | BUG-DRAFT-028 (existing, confidence upgraded 92% -> 97%) | open defect |
| `tests/features/configuration/tech-visibility.spec.ts:129` | 11-CFG-VIS-09 | PRODUCT_DEFECT | verify 3/3 failed; live (non_tech_user): page refused, GetTechUserConfigOptions answers 200 with settings | BUG-DRAFT-026 (existing, confidence upgraded 88% -> 97%) | open defect |

**Self-heal changes:** none (no locator, wait or test-data fault found; no assertion changed).
**Follow-ups:** /finalize-bug-report for BUG-DRAFT-024 to 028 (paused for approval); /sync-test-cases for 06-CFG-CCT-01 (REQ-CFG-008/016, Q-CFG-014). 06-CFG-CCT-01 also shows as failed in 2026-12-15 runs with no triage row found.

## RUN-20261229T092810 — FAILED

| Field | Value |
|---|---|
| Started | 2026-12-29T09:28:12.207Z |
| Duration | 3604.2s |
| Suite / grep | `/.*/` |
| Environment | qa |
| Passed / Failed / Flaky / Skipped / Did not run | 110 / 23 / 1 / 1 / 0 |

| Phase | Status | Passed / Failed / Flaky / Skipped / Did not run |
|---|---|---|
| parallel | failed | 99 / 12 / 1 / 1 / 0 |
| serial | failed | 11 / 11 / 0 / 0 / 0 |

**Failures** (pending triage):

- [x] `tests/features/customers/filters.spec.ts:278` — chromium › features\customers\filters.spec.ts › Group 02 - Filters and search › Tech User (Cake & Wedding Cottage) › 02-CUS-FLT-10: Search with no match (chromium) [02-CUS-FLT-10]
- [x] `tests/features/customers/payments-ar-summary.spec.ts:21` — chromium › features\customers\payments-ar-summary.spec.ts › Group 07 - Customer Payments grid › 07-CUS-PAY-01: Customer Payments empty state (chromium) [07-CUS-PAY-01]
- [x] `tests/features/customers/prospects.spec.ts:54` — chromium › features\customers\prospects.spec.ts › Group 05 - Prospect List › 05-CUS-PRS-03: Prospects search with no match (chromium) [05-CUS-PRS-03]
- [x] `tests/features/inventory/buy-down-vendors-manufacturers.spec.ts:40` — chromium › features\inventory\buy-down-vendors-manufacturers.spec.ts › Group 07 - Buy Down and Price Changes › 07-INV-BDN-05: Buy Down search with no match shows an informational message (chromium) [07-INV-BDN-05]
- [x] `tests/features/inventory/price-check.spec.ts:118` — chromium › features\inventory\price-check.spec.ts › Group 04 - Price Check/Change › Tech User (Cake & Wedding Cottage) › 04-INV-PRC-08: Price Check search with no match shows an informational message (chromium) [04-INV-PRC-08]
- [x] `tests/features/inventory/product-quick-add.spec.ts:59` — chromium › features\inventory\product-quick-add.spec.ts › Group 03 - Product Quick Add › 03-INV-QAD-10: Quick Add lookup with an unknown Item Code shows an informational message (chromium) [03-INV-QAD-10]
- [x] `tests/features/inventory/products.spec.ts:183` — chromium › features\inventory\products.spec.ts › Group 02 - Products search and grid › 02-INV-PRD-18: Network failure during Search shows a recoverable error (chromium) [02-INV-PRD-18]
- [x] `tests/features/inventory/products.spec.ts:310` — chromium › features\inventory\products.spec.ts › Group 02 - Products search and grid › 02-INV-PRD-13: Search with an Item Code that matches nothing (chromium) [02-INV-PRD-13]
- [x] `tests/features/inventory/products.spec.ts:345` — chromium › features\inventory\products.spec.ts › Group 02 - Products search and grid › 02-INV-PRD-25: A "<" character in a filter does not cause a server error (chromium) [02-INV-PRD-25]
- [x] `tests/features/inventory/purchase-orders-transfers.spec.ts:21` — chromium › features\inventory\purchase-orders-transfers.spec.ts › Group 05 - Purchase Orders › 05-INV-PO-06: Purchase Orders grid columns sort and toggle (chromium) [05-INV-PO-06]
- [x] `tests/features/orders/filters.spec.ts:88` — chromium › features\orders\filters.spec.ts › Group 02 - Filters and search › 02-ORD-FLT-16: Double-click Search and Search All Tabs (chromium) [02-ORD-FLT-16]
- [x] `tests/features/orders/filters.spec.ts:116` — chromium › features\orders\filters.spec.ts › Group 02 - Filters and search › Cake & Wedding Cottage › 02-ORD-FLT-18: A "<" character in a filter does not cause a server error (chromium) [02-ORD-FLT-18]
- [x] `tests/features/customers/add-customer.spec.ts:430` — serial-state › features\customers\add-customer.spec.ts › Group 04 - Add customer › 04-CUS-ADD-10: Invalid e-mail is rejected (serial-state) [04-CUS-ADD-10]
- [x] `tests/features/customers/add-customer.spec.ts:475` — serial-state › features\customers\add-customer.spec.ts › Group 04 - Add customer › 04-CUS-ADD-11: Letters in Phone are rejected (serial-state) [04-CUS-ADD-11]
- [x] `tests/features/customers/landing-list.spec.ts:162` — serial-state › features\customers\landing-list.spec.ts › Group 01 - Customers landing and list page › Tech User (Cake & Wedding Cottage) › Creates one QA-AUTO customer (deactivated afterwards) › 01-CUS-LST-12: Long names in the grid do not break the layout (serial-state) [01-CUS-LST-12]
- [x] `tests/features/customers/landing-list.spec.ts:224` — serial-state › features\customers\landing-list.spec.ts › Group 01 - Customers landing and list page › Tech User (Cake & Wedding Cottage) › Creates one QA-AUTO customer (deactivated afterwards) › 01-CUS-LST-15: Long company name does not clip the Edit page heading (serial-state) [01-CUS-LST-15]
- [x] `tests/features/orders/order-editor.spec.ts:69` — serial-state › features\orders\order-editor.spec.ts › Group 01 - Order editor › Creates an order (state-changing) › 01-ORD-ADD-12: A decimal quantity in quick add is not silently changed (serial-state) [01-ORD-ADD-12]
- [x] `tests/features/orders/order-editor.spec.ts:89` — serial-state › features\orders\order-editor.spec.ts › Group 01 - Order editor › Creates an order (state-changing) › 01-ORD-ADD-13: A negative shipping charge is rejected (serial-state) [01-ORD-ADD-13]
- [x] `tests/features/orders/order-editor.spec.ts:113` — serial-state › features\orders\order-editor.spec.ts › Group 01 - Order editor › Creates an order (state-changing) › 01-ORD-ADD-14: An inactive customer cannot be selected on an order (serial-state) [01-ORD-ADD-14]
- [x] `tests/features/orders/order-editor.spec.ts:140` — serial-state › features\orders\order-editor.spec.ts › Group 01 - Order editor › Creates an order (state-changing) › 01-ORD-ADD-15: Adding an item commits stock and deleting the order restores it (serial-state) [01-ORD-ADD-15]
- [x] `tests/features/orders/order-editor.spec.ts:176` — serial-state › features\orders\order-editor.spec.ts › Group 01 - Order editor › Creates an order (state-changing) › 01-ORD-ADD-16: Shipping is added to the total and an unsaved change warns on leave (serial-state) [01-ORD-ADD-16]
- [x] `tests/features/orders/order-editor.spec.ts:197` — serial-state › features\orders\order-editor.spec.ts › Group 01 - Order editor › Creates an order (state-changing) › 01-ORD-ADD-19: Qty Available on an order line reflects stock on hand (serial-state) [01-ORD-ADD-19]
- [x] `tests/features/orders/order-editor.spec.ts:217` — serial-state › features\orders\order-editor.spec.ts › Group 01 - Order editor › Creates an order (state-changing) › 01-ORD-ADD-20: A multi-item order with partial stock commits and restores each item (serial-state) [01-ORD-ADD-20]

**Flaky** (passed on retry):

- `tests/features/inventory/inventory-snapshot.spec.ts:146` — chromium › features\inventory\inventory-snapshot.spec.ts › Group 11 - Inventory Snapshot › Master Retailer (Distribu-HQ selected) › 11-INV-SNP-07: master_retailer sees Inventory Snapshot values of its sub-retailers

**Skipped** (reason):

- `tests/features/inventory/location-quantities-physical.spec.ts:78` — chromium › features\inventory\location-quantities-physical.spec.ts › Group 13 - Physical Inventory › 13-INV-PHY-03: Physical Inventory grid columns sort and toggle [13-INV-PHY-03]: Blocked: 0 physical inventories at CWC; sorting needs at least 2.

### Triage — RUN-20261229T092810 (2026-12-29)

| Test | TC-ID | Classification | Evidence | Action taken | Result |
|---|---|---|---|---|---|
| `tests/features/customers/filters.spec.ts:278` | 02-CUS-FLT-10 | PRODUCT_DEFECT | last-run error matches the signature of BUG-010; failed incl. retry; not re-run in this triage | BUG-010 (existing) linked | open defect |
| `tests/features/customers/payments-ar-summary.spec.ts:21` | 07-CUS-PAY-01 | PRODUCT_DEFECT | last-run error matches the signature of BUG-016; failed incl. retry; not re-run in this triage | BUG-016 (existing) linked | open defect |
| `tests/features/customers/prospects.spec.ts:54` | 05-CUS-PRS-03 | PRODUCT_DEFECT | last-run error matches the signature of BUG-010; failed incl. retry; not re-run in this triage | BUG-010 (existing) linked | open defect |
| `tests/features/inventory/buy-down-vendors-manufacturers.spec.ts:40` | 07-INV-BDN-05 | PRODUCT_DEFECT | last-run error matches the signature of BUG-007; failed incl. retry; not re-run in this triage | BUG-007 (existing) linked | open defect |
| `tests/features/inventory/price-check.spec.ts:118` | 04-INV-PRC-08 | PRODUCT_DEFECT | last-run error matches the signature of BUG-007; failed incl. retry; not re-run in this triage | BUG-007 (existing) linked | open defect |
| `tests/features/inventory/product-quick-add.spec.ts:59` | 03-INV-QAD-10 | PRODUCT_DEFECT | last-run error matches the signature of BUG-007; failed incl. retry; not re-run in this triage | BUG-007 (existing) linked | open defect |
| `tests/features/inventory/products.spec.ts:183` | 02-INV-PRD-18 | PRODUCT_DEFECT | last-run error matches the signature of BUG-019; failed incl. retry; not re-run in this triage | BUG-019 (existing) linked | open defect |
| `tests/features/inventory/products.spec.ts:310` | 02-INV-PRD-13 | PRODUCT_DEFECT | last-run error matches the signature of BUG-007; failed incl. retry; not re-run in this triage | BUG-007 (existing) linked | open defect |
| `tests/features/inventory/products.spec.ts:345` | 02-INV-PRD-25 | PRODUCT_DEFECT | last-run error matches the signature of BUG-DRAFT-031; failed incl. retry; not re-run in this triage | BUG-DRAFT-031 (existing) linked | open defect |
| `tests/features/inventory/purchase-orders-transfers.spec.ts:21` | 05-INV-PO-06 | PRODUCT_DEFECT | last-run error matches the signature of BUG-008; failed incl. retry; not re-run in this triage | BUG-008 (existing) linked | open defect |
| `tests/features/orders/filters.spec.ts:88` | 02-ORD-FLT-16 | PRODUCT_DEFECT | last-run error matches the signature of BUG-018; failed incl. retry; not re-run in this triage | BUG-018 (existing) linked | open defect |
| `tests/features/orders/filters.spec.ts:116` | 02-ORD-FLT-18 | PRODUCT_DEFECT | last-run error matches the signature of BUG-DRAFT-032; failed incl. retry; not re-run in this triage | BUG-DRAFT-032 (existing) linked | open defect |
| `tests/features/customers/add-customer.spec.ts:430` | 04-CUS-ADD-10 | PRODUCT_DEFECT | last-run error matches the signature of BUG-013; failed incl. retry; not re-run in this triage | BUG-013 (existing) linked | open defect |
| `tests/features/customers/add-customer.spec.ts:475` | 04-CUS-ADD-11 | PRODUCT_DEFECT | last-run error matches the signature of BUG-014; failed incl. retry; not re-run in this triage | BUG-014 (existing) linked | open defect |
| `tests/features/customers/landing-list.spec.ts:162` | 01-CUS-LST-12 | PRODUCT_DEFECT | last-run error matches the signature of BUG-015; failed incl. retry; not re-run in this triage | BUG-015 (existing) linked | open defect |
| `tests/features/customers/landing-list.spec.ts:224` | 01-CUS-LST-15 | PRODUCT_DEFECT | last-run error matches the signature of BUG-015; failed incl. retry; not re-run in this triage | BUG-015 (existing) linked | open defect |
| `tests/features/orders/order-editor.spec.ts:69` | 01-ORD-ADD-12 | PRODUCT_DEFECT | 3/3: "3.7 silently saved as 1" | BUG-DRAFT-029 linked | open defect |
| `tests/features/orders/order-editor.spec.ts:89` | 01-ORD-ADD-13 | PRODUCT_DEFECT | 3/3: Shipping -100 saved, Total 100 | BUG-DRAFT-030 linked (PO to confirm rule) | open defect |
| `tests/features/orders/order-editor.spec.ts:113` | 01-ORD-ADD-14 | PRODUCT_DEFECT | 3/3: no-match message not shown (soft assertion); run failure was SaveCustomer server error | BUG-010 linked | open defect |
| `tests/features/orders/order-editor.spec.ts:140` | 01-ORD-ADD-15 | FLAKY_TIMING | run: product row not rendered in 10 s; verify 3/3 passed before any edit | longer wait in readStock | passes 3/3 |
| `tests/features/orders/order-editor.spec.ts:176` | 01-ORD-ADD-16 | FLAKY_TIMING | run: Enter press exceeded 10 s; verify 3/3 passed before any edit | longer press timeout | passes 3/3 |
| `tests/features/orders/order-editor.spec.ts:197` | 01-ORD-ADD-19 | PRODUCT_DEFECT | 3/3: Qty Available -2, expected 3 | BUG-DRAFT-033 linked | open defect |
| `tests/features/orders/order-editor.spec.ts:217` | 01-ORD-ADD-20 | FLAKY_TIMING | run: product row not rendered in 10 s; first verify 2/3 (Enter press timeout once) | longer press and readStock waits | passes 3/3 |
| `tests/features/inventory/inventory-snapshot.spec.ts:146` | 11-INV-SNP-07 | FLAKY_TIMING | passed on retry in the run; not investigated | none | flaky, watch |

**Self-heal changes:** `src/pages/order-edit.page.ts` (quick-add Enter press uses the request timeout); `src/pages/products.page.ts` `readStock` (waits for idle, row check uses the request timeout). No assertion changed. 01-ORD-ADD-12/13/14 failed in the run at SaveCustomer "An unexpected error occurred" (not seen in the verify run).
**Follow-ups:** /finalize-bug-report for BUG-DRAFT-029 to 033 (needs approval). QA-AUTO order/customer cleanup and stock restore not checked live.

## RUN-20261229T134030 — FAILED

| Field | Value |
|---|---|
| Started | 2026-12-29T13:40:33.091Z |
| Duration | 4541.8s |
| Suite / grep | `/.*/` |
| Environment | qa |
| Passed / Failed / Flaky / Skipped / Did not run | 316 / 39 / 4 / 1 / 0 |

| Phase | Status | Passed / Failed / Flaky / Skipped / Did not run |
|---|---|---|
| parallel | failed | 281 / 29 / 4 / 1 / 0 |
| serial | failed | 35 / 10 / 0 / 0 / 0 |

**Failures** (pending triage):

- [ ] `tests/features/configuration/control-sections.spec.ts:259` — chromium › features\configuration\control-sections.spec.ts › Group 07 - Product & Inventory Control › Non-Tech User (Cake & Wedding Cottage) › 07-CFG-PIC-05: A package type of another company cannot be opened by changing the address (chromium) [07-CFG-PIC-05]
- [ ] `tests/features/configuration/control-sections.spec.ts:62` — chromium › features\configuration\control-sections.spec.ts › Group 06 - Customer Control › Tech User (Cake & Wedding Cottage) › 06-CFG-CCT-01: Customer Control links at CWC (chromium) [06-CFG-CCT-01]
- [ ] `tests/features/configuration/control-sections.spec.ts:311` — chromium › features\configuration\control-sections.spec.ts › Group 08 - Shipping & Delivery Control › Tech User (Cake & Wedding Cottage) › 08-CFG-SDC-04: Shipping Carriers search with markup is handled cleanly (chromium) [08-CFG-SDC-04]
- [ ] `tests/features/configuration/tech-visibility.spec.ts:129` — chromium › features\configuration\tech-visibility.spec.ts › Group 11 - Tech versus Non-Tech visibility › 11-CFG-VIS-09: Non-Tech User cannot read Tech User Config Options data (chromium) [11-CFG-VIS-09]
- [ ] `tests/features/configuration/company-control.spec.ts:118` — chromium › features\configuration\company-control.spec.ts › Group 02 - Company Control › Tech User › 02-CFG-COM-10: Payment Types grid columns sort and toggle (chromium) [02-CFG-COM-10]
- [ ] `tests/features/configuration/control-sections.spec.ts:356` — chromium › features\configuration\control-sections.spec.ts › Group 09 - Pomodo POS Control › 09-CFG-POS-02: POS Registers grid columns sort and toggle (chromium) [09-CFG-POS-02]
- [ ] `tests/features/customers/filters.spec.ts:278` — chromium › features\customers\filters.spec.ts › Group 02 - Filters and search › Tech User (Cake & Wedding Cottage) › 02-CUS-FLT-10: Search with no match (chromium) [02-CUS-FLT-10]
- [ ] `tests/features/customers/payments-ar-summary.spec.ts:21` — chromium › features\customers\payments-ar-summary.spec.ts › Group 07 - Customer Payments grid › 07-CUS-PAY-01: Customer Payments empty state (chromium) [07-CUS-PAY-01]
- [ ] `tests/features/customers/prospects.spec.ts:54` — chromium › features\customers\prospects.spec.ts › Group 05 - Prospect List › 05-CUS-PRS-03: Prospects search with no match (chromium) [05-CUS-PRS-03]
- [x] `tests/features/home-navigation/landing-pages.spec.ts:93` — chromium › features\home-navigation\landing-pages.spec.ts › Group 04 - Module landing pages › Sub Retailer 1 - Evolve (stored session) › 04-HOME-LND-03: Sub Retailer direct URL to Inventory (chromium) [04-HOME-LND-03]
- [ ] `tests/features/inventory/buy-down-vendors-manufacturers.spec.ts:40` — chromium › features\inventory\buy-down-vendors-manufacturers.spec.ts › Group 07 - Buy Down and Price Changes › 07-INV-BDN-05: Buy Down search with no match shows an informational message (chromium) [07-INV-BDN-05]
- [ ] `tests/features/inventory/location-quantities-physical.spec.ts:24` — chromium › features\inventory\location-quantities-physical.spec.ts › Group 12 - Location Quantities › 12-INV-LQT-01: Location Quantities is empty until Search, then shows per-location quantities (chromium) [12-INV-LQT-01]
- [ ] `tests/features/inventory/price-check.spec.ts:118` — chromium › features\inventory\price-check.spec.ts › Group 04 - Price Check/Change › Tech User (Cake & Wedding Cottage) › 04-INV-PRC-08: Price Check search with no match shows an informational message (chromium) [04-INV-PRC-08]
- [x] `tests/features/inventory/inventory-snapshot.spec.ts:111` — chromium › features\inventory\inventory-snapshot.spec.ts › Group 11 - Inventory Snapshot › Tech User (Cake & Wedding Cottage) › 11-INV-SNP-05: Inventory Snapshot grid columns sort and toggle (chromium) [11-INV-SNP-05]
- [ ] `tests/features/inventory/product-quick-add.spec.ts:59` — chromium › features\inventory\product-quick-add.spec.ts › Group 03 - Product Quick Add › 03-INV-QAD-10: Quick Add lookup with an unknown Item Code shows an informational message (chromium) [03-INV-QAD-10]
- [ ] `tests/features/inventory/products.spec.ts:183` — chromium › features\inventory\products.spec.ts › Group 02 - Products search and grid › 02-INV-PRD-18: Network failure during Search shows a recoverable error (chromium) [02-INV-PRD-18]
- [ ] `tests/features/inventory/products.spec.ts:310` — chromium › features\inventory\products.spec.ts › Group 02 - Products search and grid › 02-INV-PRD-13: Search with an Item Code that matches nothing (chromium) [02-INV-PRD-13]
- [ ] `tests/features/inventory/products.spec.ts:345` — chromium › features\inventory\products.spec.ts › Group 02 - Products search and grid › 02-INV-PRD-25: A "<" character in a filter does not cause a server error (chromium) [02-INV-PRD-25]
- [ ] `tests/features/multi-retailer/company-selection.spec.ts:172` — chromium › features\multi-retailer\company-selection.spec.ts › Group 03 - Company selection after login › Sub-Retailer 1 signed in (Evolve) › 03-RTL-SEL-13: Sub-Retailer cannot reach other companies through /Account/SelectRetailer (chromium) [03-RTL-SEL-13]
- [ ] `tests/features/inventory/purchase-orders-transfers.spec.ts:21` — chromium › features\inventory\purchase-orders-transfers.spec.ts › Group 05 - Purchase Orders › 05-INV-PO-06: Purchase Orders grid columns sort and toggle (chromium) [05-INV-PO-06]
- [ ] `tests/features/orders/filters.spec.ts:88` — chromium › features\orders\filters.spec.ts › Group 02 - Filters and search › 02-ORD-FLT-16: Double-click Search and Search All Tabs (chromium) [02-ORD-FLT-16]
- [ ] `tests/features/orders/filters.spec.ts:116` — chromium › features\orders\filters.spec.ts › Group 02 - Filters and search › Cake & Wedding Cottage › 02-ORD-FLT-18: A "<" character in a filter does not cause a server error (chromium) [02-ORD-FLT-18]
- [ ] `tests/features/reports/execution.spec.ts:19` — chromium › features\reports\execution.spec.ts › Group 03 - Report execution › 03-RPT-EXE-08: Server error or network drop while generating a report (chromium) [03-RPT-EXE-08]
- [ ] `tests/features/reports/execution.spec.ts:58` — chromium › features\reports\execution.spec.ts › Group 03 - Report execution › 03-RPT-EXE-12: Special characters in free-text report parameters (chromium) [03-RPT-EXE-12]
- [ ] `tests/features/home-navigation/route-edge-cases.spec.ts:65` — chromium › features\home-navigation\route-edge-cases.spec.ts › Group 02 - Navbar and user menu › Tech User (stored session) › 02-HOME-NAV-22: Invalid record ID shows a friendly error, not a server exception (chromium) [02-HOME-NAV-22]
- [ ] `tests/features/home-navigation/route-edge-cases.spec.ts:91` — chromium › features\home-navigation\route-edge-cases.spec.ts › Group 02 - Navbar and user menu › Tech User (stored session) › 02-HOME-NAV-23: Markup in the page address does not cause a server error (chromium) [02-HOME-NAV-23]
- [x] `tests/features/multi-retailer/master-retailer-scope.spec.ts:74` — chromium › features\multi-retailer\master-retailer-scope.spec.ts › Group 04 - Master Retailer data scope › 04-RTL-MST-08: Location Quantities columns sort and toggle (chromium) [04-RTL-MST-08]
- [ ] `tests/features/super-user/modules-tab.spec.ts:52` — chromium › features\super-user\modules-tab.spec.ts › Group 04 - Modules tab › Distribu-HQ (read only) › 04-SU-MOD-06: Module items are keyboard operable and expose their checked state (chromium) [04-SU-MOD-06]
- [ ] `tests/features/home-navigation/session-cookies.spec.ts:57` — chromium › features\home-navigation\session-cookies.spec.ts › Group 02 - Navbar and user menu › 02-HOME-NAV-21: Sign-in cookie is not accepted after sign out (chromium) [02-HOME-NAV-21]
- [ ] `tests/features/customers/add-customer.spec.ts:430` — serial-state › features\customers\add-customer.spec.ts › Group 04 - Add customer › 04-CUS-ADD-10: Invalid e-mail is rejected (serial-state) [04-CUS-ADD-10]
- [ ] `tests/features/customers/add-customer.spec.ts:475` — serial-state › features\customers\add-customer.spec.ts › Group 04 - Add customer › 04-CUS-ADD-11: Letters in Phone are rejected (serial-state) [04-CUS-ADD-11]
- [ ] `tests/features/customers/landing-list.spec.ts:162` — serial-state › features\customers\landing-list.spec.ts › Group 01 - Customers landing and list page › Tech User (Cake & Wedding Cottage) › Creates one QA-AUTO customer (deactivated afterwards) › 01-CUS-LST-12: Long names in the grid do not break the layout (serial-state) [01-CUS-LST-12]
- [ ] `tests/features/customers/landing-list.spec.ts:224` — serial-state › features\customers\landing-list.spec.ts › Group 01 - Customers landing and list page › Tech User (Cake & Wedding Cottage) › Creates one QA-AUTO customer (deactivated afterwards) › 01-CUS-LST-15: Long company name does not clip the Edit page heading (serial-state) [01-CUS-LST-15]
- [ ] `tests/features/orders/order-editor.spec.ts:69` — serial-state › features\orders\order-editor.spec.ts › Group 01 - Order editor › Creates an order (state-changing) › 01-ORD-ADD-12: A decimal quantity in quick add is not silently changed (serial-state) [01-ORD-ADD-12]
- [ ] `tests/features/orders/order-editor.spec.ts:89` — serial-state › features\orders\order-editor.spec.ts › Group 01 - Order editor › Creates an order (state-changing) › 01-ORD-ADD-13: A negative shipping charge is rejected (serial-state) [01-ORD-ADD-13]
- [ ] `tests/features/orders/order-editor.spec.ts:113` — serial-state › features\orders\order-editor.spec.ts › Group 01 - Order editor › Creates an order (state-changing) › 01-ORD-ADD-14: An inactive customer cannot be selected on an order (serial-state) [01-ORD-ADD-14]
- [ ] `tests/features/orders/order-editor.spec.ts:197` — serial-state › features\orders\order-editor.spec.ts › Group 01 - Order editor › Creates an order (state-changing) › 01-ORD-ADD-19: Qty Available on an order line reflects stock on hand (serial-state) [01-ORD-ADD-19]
- [ ] `tests/features/super-user/modules-tab.spec.ts:141` — serial-state › features\super-user\modules-tab.spec.ts › Group 04 - Modules tab › Cake & Wedding Cottage (QA-safe, state-changing) › Save Modules persistence › 04-SU-MOD-05: Double-click on Save Modules saves once (serial-state) [04-SU-MOD-05]
- [ ] `tests/features/super-user/options-global-settings.spec.ts:108` — serial-state › features\super-user\options-global-settings.spec.ts › Group 05 - Options and Global Settings › 05-SU-OPT-06: Retailer Groups search with no match shows an informational message (serial-state) [05-SU-OPT-06]

**Flaky** (passed on retry):

- `tests/features/home-navigation/navbar-user-menu.spec.ts:238` — chromium › features\home-navigation\navbar-user-menu.spec.ts › Group 02 - Navbar and user menu › Own fresh session (signs out) › 02-HOME-NAV-14: Protected pages are not reachable after sign out
- `tests/features/inventory/products.spec.ts:123` — chromium › features\inventory\products.spec.ts › Group 02 - Products search and grid › 02-INV-PRD-05: Active? filter restricts results
- `tests/features/inventory/products.spec.ts:274` — chromium › features\inventory\products.spec.ts › Group 02 - Products search and grid › 02-INV-PRD-10: Select Categories and Multi-Category choose several categories
- `tests/features/rbac/sessions.spec.ts:10` — chromium › features\rbac\sessions.spec.ts › Group 06 - Sessions and dialogs › 06-RBAC-SES-01: Concurrent Super User sessions both stay valid

**Skipped** (reason):

- `tests/features/inventory/location-quantities-physical.spec.ts:78` — chromium › features\inventory\location-quantities-physical.spec.ts › Group 13 - Physical Inventory › 13-INV-PHY-03: Physical Inventory grid columns sort and toggle [13-INV-PHY-03]: Blocked: 0 physical inventories at CWC; sorting needs at least 2.

### Triage — RUN-20261229T134030 (2026-12-29)

Targeted pass: 7 specs only; every other failure (including `06-CFG-CCT-01`) is left unticked.

| Test | TC-ID | Classification | Evidence | Action taken | Result |
|---|---|---|---|---|---|
| `tests/features/home-navigation/landing-pages.spec.ts:93` | 04-HOME-LND-03 | FLAKY_TIMING | Run error: `locator.click` 10 s timeout on navbar "Configuration" (link visible, enabled, stable). Loader-covers-navbar cause taken from the interrupted triage and the earlier identical finding (RUN-20261215T121442); the run's screenshot was not re-inspected (test-results cleared by verify runs) | `waitForIdle()` before the navbar click in `navigation-helpers.ts` | passes 3/3 (spec only, `--no-deps`; 3/3 also with setup projects) |
| `tests/features/inventory/inventory-snapshot.spec.ts:111` | 11-INV-SNP-05 | FLAKY_TIMING | Run error: "grid request still running" past the 30 s poll on the second click of "Total Weighted Average Cost Value". Unchanged spec passed 3/3 in isolation (33 s total), so the slowness is load-related | Sort budget 90 s for this test only (`SORT_WAIT`); assertions unchanged | passes 3/3 |
| `tests/features/multi-retailer/master-retailer-scope.spec.ts:74` | 04-RTL-MST-08 | PRODUCT_DEFECT | Verify 0/3: 2 repeats "icon asc but rows are unsorted" on "Item Code" (BUG-005); 1 repeat search error toast with no rows (BUG-017). Run failure ("no range label") matches the BUG-017 symptom (inferred; run artifacts gone). Live MCP search 3/3 `Success:true` in 21.5-25.5 s, close to the ~30 s limit. No distinct defect | BUG-005 and BUG-017 (both existing): run ref added, scores unchanged. No new draft | open defects |
| `tests/features/inventory/products.spec.ts:274` | 02-INV-PRD-10 (flaky) | FLAKY_TIMING | Reproduced 1 of 3: Select Categories grid still loading (spinner) past the 10 s wait | Range-label wait raised to 30 s; expected text unchanged | passes 3/3 after the change |
| `tests/features/inventory/products.spec.ts:123` | 02-INV-PRD-05 (flaky) | FLAKY_TIMING (suspected) | 3/3 passed. First-attempt error not available. Likely cause from code (not reproduced): `search()` waits for the response, not the re-render, so `rows.first()` can match the previous result's rows | No change | monitor |
| `tests/features/home-navigation/navbar-user-menu.spec.ts:238` | 02-HOME-NAV-14 (flaky) | FLAKY_TIMING (suspected, load) | 3/3 passed. First-attempt error not available; cause not established | No change | monitor |
| `tests/features/rbac/sessions.spec.ts:10` | 06-RBAC-SES-01 (flaky) | FLAKY_TIMING (suspected, load) | 3/3 passed. First-attempt error not available; cause not established | No change | monitor |

**Self-heal changes:** `tests/features/home-navigation/navigation-helpers.ts` (idle wait before navbar click); `tests/features/inventory/inventory-snapshot.spec.ts` (90 s sort budget, 11-INV-SNP-05); `tests/features/inventory/products.spec.ts` (30 s wait, 02-INV-PRD-10 dialog grid). No assertion weakened, no skips.
**Follow-ups:** if 02-INV-PRD-05 flakes again, wait for the grid to re-render after `search()`. BUG-005 and BUG-017 stay open.

## RUN-20261229T161226 — FAILED

| Field | Value |
|---|---|
| Started | 2026-12-29T16:12:27.730Z |
| Duration | 268.8s |
| Suite / grep | `/.*/` |
| Environment | qa |
| Passed / Failed / Flaky / Skipped / Did not run | 17 / 4 / 0 / 0 / 0 |

| Phase | Status | Passed / Failed / Flaky / Skipped / Did not run |
|---|---|---|
| parallel | failed | 17 / 4 / 0 / 0 / 0 |
| serial | passed | 0 / 0 / 0 / 0 / 0 |

**Failures** (pending triage):

- [x] `tests/features/reports/execution.spec.ts:29` — chromium › features\reports\execution.spec.ts › Group 03 - Report execution › 03-RPT-EXE-08: Server error or network drop while generating a report (chromium) [03-RPT-EXE-08]
- [x] `tests/features/reports/execution.spec.ts:68` — chromium › features\reports\execution.spec.ts › Group 03 - Report execution › 03-RPT-EXE-12: Special characters in free-text report parameters (chromium) [03-RPT-EXE-12]
- [x] `tests/features/reports/execution.spec.ts:103` — chromium › features\reports\execution.spec.ts › Group 03 - Report execution › 03-RPT-EXE-16: A date typed in From/To is the date the report uses (chromium) [03-RPT-EXE-16]
- [x] `tests/features/reports/document-access.spec.ts:14` — chromium › features\reports\document-access.spec.ts › Group 03 - Report execution › 03-RPT-EXE-17: A report document cannot be read without a session (chromium) [03-RPT-EXE-17]

### Triage — RUN-20261229T161226 (2026-12-29)

| Test | TC-ID | Classification | Evidence | Action taken | Result |
|---|---|---|---|---|---|
| `tests/features/reports/execution.spec.ts:29` | 03-RPT-EXE-08 | PRODUCT_DEFECT (known) | verify-run 3/3 failed; MCP: aborted request gives no error alert, Show Report still disabled after 15 s | BUG-021 (existing): run linked, confidence unchanged at 95% | Fails, known defect |
| `tests/features/reports/execution.spec.ts:68` | 03-RPT-EXE-12 | PRODUCT_DEFECT (known) | verify-run 3/3 failed; MCP: markup in Item Description gives the error alert | BUG-020 (existing): run linked, confidence unchanged at 95% | Fails, known defect |
| `tests/features/reports/execution.spec.ts:103` | 03-RPT-EXE-16 | PRODUCT_DEFECT (draft on file) | verify-run 3/3 failed on both reports; MCP: typed 01/01/2020 stays in From, request sends today (Product Sales By Date) | BUG-DRAFT-034 (existing, confidence upgraded 85% to 95%) | Awaiting verification |
| `tests/features/reports/document-access.spec.ts:14` | 03-RPT-EXE-17 | PRODUCT_DEFECT (draft on file) | verify-run x2: 5 of 6 attempts read document content without a session, 1 stopped at the owner-read precondition; no separate MCP walk (keeps the document ID out of tool output) | BUG-DRAFT-035 (existing, confidence upgraded 82% to 95%); noted the automated report is Product Sales By Date | Awaiting verification |

**Self-heal changes:** none. No test, page object or locator was edited.
**Follow-ups:**
- `/finalize-bug-report` for BUG-DRAFT-034 and BUG-DRAFT-035.
- 03-RPT-EXE-17: the owner-read of the first report page failed once in 6 verify attempts (cause not established); watch for recurrence.
- Console "6 skipped": the six `setup` logins skip when a saved session is reused; the execution-log reporter leaves those out on purpose, so last-run.json records 0.

## RUN-20261229T190900 — FAILED

| Field | Value |
|---|---|
| Started | 2026-12-29T19:09:01.867Z |
| Duration | 277.3s |
| Suite / grep | `/.*/` |
| Environment | qa |
| Passed / Failed / Flaky / Skipped / Did not run | 30 / 6 / 0 / 0 / 0 |

| Phase | Status | Passed / Failed / Flaky / Skipped / Did not run |
|---|---|---|
| parallel | failed | 30 / 5 / 0 / 0 / 0 |
| serial | failed | 0 / 1 / 0 / 0 / 0 |

**Failures** (pending triage):

- [x] `tests/features/super-user/modules-tab.spec.ts:52` — chromium › features\super-user\modules-tab.spec.ts › Group 04 - Modules tab › Distribu-HQ (read only) › 04-SU-MOD-06: Module items are keyboard operable and expose their checked state (chromium) [04-SU-MOD-06]
- [x] `tests/features/super-user/company-listing-errors.spec.ts:14` — chromium › features\super-user\company-listing-errors.spec.ts › Group 02 - Company Listing › 02-SU-LST-22: Failed listing search shows an error and Search stays usable (chromium) [02-SU-LST-22]
- [x] `tests/features/super-user/data-isolation.spec.ts:24` — chromium › features\super-user\data-isolation.spec.ts › Group 03 - Company details › 03-SU-DET-10: Company page does not receive user password data (chromium) [03-SU-DET-10]
- [x] `tests/features/super-user/data-isolation.spec.ts:45` — chromium › features\super-user\data-isolation.spec.ts › Group 06 - Portal access control › 06-SU-ACC-07: Retailer roles cannot read another company's users (chromium) [06-SU-ACC-07]
- [x] `tests/features/super-user/data-isolation.spec.ts:78` — chromium › features\super-user\data-isolation.spec.ts › Group 06 - Portal access control › 06-SU-ACC-08: Retailer roles cannot read another company's registers or accounting settings (chromium) [06-SU-ACC-08]
- [x] `tests/features/super-user/options-global-settings.spec.ts:108` — serial-state › features\super-user\options-global-settings.spec.ts › Group 05 - Options and Global Settings › 05-SU-OPT-06: Retailer Groups search with no match shows an informational message (serial-state) [05-SU-OPT-06]

### Triage — RUN-20261229T190900 (2026-12-30)

| Test | TC-ID | Classification | Evidence | Action taken | Result |
|---|---|---|---|---|---|
| `tests/features/super-user/modules-tab.spec.ts:52` | 04-SU-MOD-06 | PRODUCT_DEFECT (known) | verify-run 3/3 failed; MCP: Orders cannot take focus, no checkbox/switch role | BUG-004 (existing, confidence upgraded 85% to 95%) | Fails, known defect |
| `tests/features/super-user/company-listing-errors.spec.ts:14` | 02-SU-LST-22 | PRODUCT_DEFECT (draft on file) | verify-run 3/3 failed; MCP: aborted search gives no alert, Search stays disabled after network restored | BUG-DRAFT-039 (existing, confidence upgraded 85% to 95%) | Awaiting verification |
| `tests/features/super-user/data-isolation.spec.ts:24` | 03-SU-DET-10 | PRODUCT_DEFECT (draft on file) | verify-run 3/3 failed (4 records with a password hash); live walk from exploration the same day, not repeated in triage | BUG-DRAFT-038 (existing, confidence upgraded 85% to 95%) | Awaiting verification |
| `tests/features/super-user/data-isolation.spec.ts:45` | 06-SU-ACC-07 | PRODUCT_DEFECT (draft on file) | verify-run 3/3 failed (other company users answered with HTTP 200); live walk from exploration the same day, not repeated in triage | BUG-DRAFT-036 (existing): run linked, confidence stays 95% | Awaiting verification |
| `tests/features/super-user/data-isolation.spec.ts:78` | 06-SU-ACC-08 | PRODUCT_DEFECT (draft on file) | verify-run 3/3 failed (other company registers answered with HTTP 200); live walk from exploration the same day, not repeated in triage | BUG-DRAFT-037 (existing): run linked, confidence stays 95% | Awaiting verification |
| `tests/features/super-user/options-global-settings.spec.ts:108` | 05-SU-OPT-06 | PRODUCT_DEFECT (known) | verify-run (serial-state) 3/3 failed; MCP: search returns 200, grid keeps the pre-search text | BUG-006 (existing, confidence upgraded 85% to 95%) | Fails, known defect |

**Self-heal changes:** none. No test, page object or locator was edited.
**Follow-ups:**
- `/finalize-bug-report` for BUG-DRAFT-036, 037, 038 and 039.
- Re-runs used `--no-deps --workers=1`; no data-changing test was re-run.

## RUN-20261230T045447 — FAILED

| Field | Value |
|---|---|
| Started | 2026-12-30T04:54:47.946Z |
| Duration | 444.9s |
| Suite / grep | `/.*/` |
| Environment | qa |
| Passed / Failed / Flaky / Skipped / Did not run | 22 / 3 / 0 / 0 / 0 |

**Failures** (pending triage):

- [x] `tests/features/multi-retailer/company-selection.spec.ts:172` — chromium › features\multi-retailer\company-selection.spec.ts › Group 03 - Company selection after login › Sub-Retailer 1 signed in (Evolve) › 03-RTL-SEL-13: Sub-Retailer cannot reach other companies through /Account/SelectRetailer (chromium) [03-RTL-SEL-13]
- [x] `tests/features/multi-retailer/master-retailer-scope.spec.ts:76` — chromium › features\multi-retailer\master-retailer-scope.spec.ts › Group 04 - Master Retailer data scope › 04-RTL-MST-08: Location Quantities columns sort and toggle (chromium) [04-RTL-MST-08]
- [x] `tests/features/multi-retailer/master-retailer-scope.spec.ts:125` — chromium › features\multi-retailer\master-retailer-scope.spec.ts › Group 04 - Master Retailer data scope › 04-RTL-MST-10: Location Quantities search accepts text containing "<" (chromium) [04-RTL-MST-10]

### Triage — RUN-20261230T045447 (2026-12-30)

| Test | TC-ID | Classification | Evidence | Action taken | Result |
|---|---|---|---|---|---|
| `tests/features/multi-retailer/company-selection.spec.ts:172` | 03-RTL-SEL-13 | PRODUCT_DEFECT (known) | verify-run 3/3 failed; MCP (sub_retailer_1): /Account/SelectRetailer lists dishq, dismn and diswh, each with Select | BUG-001 (existing): run linked, confidence stays 97% | Fails, known defect |
| `tests/features/multi-retailer/master-retailer-scope.spec.ts:76` | 04-RTL-MST-08 | PRODUCT_DEFECT (known) | verify-run 3/3 failed "icon asc but rows are unsorted"; MCP: same first-page Item Code order with ascending icon | BUG-005 (existing): run linked, confidence stays 96%; BUG-017 not the cause of this failure, not changed | Fails, known defect |
| `tests/features/multi-retailer/master-retailer-scope.spec.ts:125` | 04-RTL-MST-10 | PRODUCT_DEFECT (draft on file) | verify-run 3/3 failed with the error message for Item Code `<b>x</b>`; MCP: same (HTTP 200, Success false, 65 ms) | BUG-DRAFT-040 (existing, confidence upgraded 85% to 95%), screenshot added | Awaiting verification |

**Self-heal changes:** none. No test, page object or locator was edited.
**Follow-ups:**
- `/finalize-bug-report` for BUG-DRAFT-040.
- The application build is now 1.0.8.0 (the older bug reports cite 1.0.7.1).
- Live side observation: one unfiltered Location Quantities search failed with the same error after 30.3 s (BUG-017 pattern). No automated reproduction in this run, so BUG-017 is unchanged.
- The header comment of `master-retailer-scope.spec.ts` (lines 17-18) still says 04-RTL-MST-10 searches `a < b` and fails on OBS-054; the test now uses Item Code `<b>x</b>` and fails on BUG-DRAFT-040.

## RUN-20261230T054056 — FAILED

| Field | Value |
|---|---|
| Started | 2026-12-30T05:40:56.152Z |
| Duration | 95.1s |
| Suite / grep | `/.*/` |
| Environment | qa |
| Passed / Failed / Flaky / Skipped / Did not run | 13 / 1 / 0 / 0 / 0 |

**Failures** (pending triage):

- [x] `tests/features/bumpbar/queue-screen.spec.ts:76` — chromium › features\bumpbar\queue-screen.spec.ts › Group 04 - Bumpbar queue screen › 04-BMP-SCR-05: Markup in Customer Name search (chromium) [04-BMP-SCR-05]

### Triage — RUN-20261230T054056 (2026-12-30)

| Test | TC-ID | Classification | Evidence | Action taken | Result |
|---|---|---|---|---|---|
| `tests/features/bumpbar/queue-screen.spec.ts:76` | 04-BMP-SCR-05 | PRODUCT_DEFECT | Fails 3/3 on re-run; live tech_user search for `<b>x</b>` answered HTTP 200 with Success=false and the toast "Unexpected error while getting shipments" | BUG-DRAFT-041 (existing, confidence upgraded 85% to 95%); no new draft | Awaiting verification |

**Self-heal changes:** none
**Follow-ups:** run `/finalize-bug-report` for BUG-DRAFT-041. No written requirement covers this expectation in the draft (Q-BMP-006). The stage had been marked skipped by the run step although one failure was pending.

### Triage — verify runs 2027-01-01 (no RUN-ID; not listed as run failures above, so nothing to tick)

| Test | TC-ID | Classification | Evidence | Action taken | Result |
|---|---|---|---|---|---|
| `tests/features/orders/queues-grid.spec.ts:26` | 03-ORD-QUE-02 | PRODUCT_DEFECT (draft on file) | dishq: tab "Deleted (73)" while the grid shows the empty message; same root cause as BUG-DRAFT-047 | BUG-DRAFT-047: TC and spec linked; no new draft | Awaiting verification |
| `tests/features/orders/filters.spec.ts:133` | 02-ORD-FLT-17 | PRODUCT_DEFECT | Date Created, Date Last Updated, Total Order Price, QTY of Items and QTY Back Ordered controls have no accessible name (dishq; CWC for the default columns); TC requires a label for every filter | New draft BUG-DRAFT-049 (95%) | Awaiting verification |
| `tests/features/rbac/sessions.spec.ts:84` | 06-RBAC-SES-05 | REQUIREMENT_DRIFT | CWC tech_user, 2/2 live, 10 Tab + 10 Shift+Tab: focus only on the dialog, Resume, Log Out and `body`; no page control reached; focusing a background link by script is pulled back into the dialog; Esc leaves it open. The spec counts `body` as outside | No draft, no code change. For `sync-test-cases`: expected result "no page control behind the dialog receives focus"; the spec assertion changes only after that is approved | Fails until the TC is decided |
| `tests/features/inventory/product-vendor-creation.spec.ts:102` | 02-INV-PRD-17 | REQUIREMENT_DRIFT | SaveProductData with `<script>` in Description: HTTP 200, Success false, "Input is not valid"; toast shown, nothing created, no console error or dialog. REQ-INV-017 does not require the text to be saved | No draft, no code change. For `sync-test-cases`: expected result is rejection with a validation message | Fails until the TC is decided |
| (configuration) | 06-CFG-CCT-01 | REQUIREMENT_DRIFT | 8 Customer Control links live; the new one is Account Receivable Options (`/Configuration/AccountReceivable`) | For `sync-test-cases`; not changed | Awaiting TC decision |

**Self-heal changes:** none.
**Follow-ups:** `/finalize-bug-report` for BUG-DRAFT-047 and BUG-DRAFT-049; `sync-test-cases` for 06-RBAC-SES-05, 02-INV-PRD-17 and 06-CFG-CCT-01.

## RUN-20270101T111116 — FAILED

| Field | Value |
|---|---|
| Started | 2027-01-01T11:11:16.562Z |
| Duration | 1571.4s |
| Suite / grep | `/.*/` |
| Environment | qa |
| Passed / Failed / Flaky / Skipped / Did not run | 308 / 39 / 5 / 1 / 0 |

**Failures** (pending triage):

- [x] `tests/features/bumpbar/queue-screen.spec.ts:76` — chromium › features\bumpbar\queue-screen.spec.ts › Group 04 - Bumpbar queue screen › 04-BMP-SCR-05: Markup in Customer Name search (chromium) [04-BMP-SCR-05]
- [x] `tests/features/configuration/control-sections.spec.ts:257` — chromium › features\configuration\control-sections.spec.ts › Group 07 - Product & Inventory Control › Non-Tech User (Cake & Wedding Cottage) › 07-CFG-PIC-05: A package type of another company cannot be opened by changing the address (chromium) [07-CFG-PIC-05]
- [x] `tests/features/configuration/control-sections.spec.ts:309` — chromium › features\configuration\control-sections.spec.ts › Group 08 - Shipping & Delivery Control › Tech User (Cake & Wedding Cottage) › 08-CFG-SDC-04: Shipping Carriers search with markup is handled cleanly (chromium) [08-CFG-SDC-04]
- [x] `tests/features/configuration/company-control.spec.ts:144` — chromium › features\configuration\company-control.spec.ts › Group 02 - Company Control › Tech User › 02-CFG-COM-10: Payment Types grid columns sort and toggle (chromium) [02-CFG-COM-10]
- [x] `tests/features/configuration/tech-visibility.spec.ts:129` — chromium › features\configuration\tech-visibility.spec.ts › Group 11 - Tech versus Non-Tech visibility › 11-CFG-VIS-09: Non-Tech User cannot read Tech User Config Options data (chromium) [11-CFG-VIS-09]
- [x] `tests/features/configuration/control-sections.spec.ts:365` — chromium › features\configuration\control-sections.spec.ts › Group 09 - Pomodo POS Control › 09-CFG-POS-02: POS Registers grid columns sort and toggle (chromium) [09-CFG-POS-02]
- [x] `tests/features/customers/filters.spec.ts:281` — chromium › features\customers\filters.spec.ts › Group 02 - Filters and search › Tech User (Cake & Wedding Cottage) › 02-CUS-FLT-10: Search with no match (chromium) [02-CUS-FLT-10]
- [x] `tests/features/customers/grid-options-export.spec.ts:61` — chromium › features\customers\grid-options-export.spec.ts › Group 03 - Grid options and export › Tech User (Cake & Wedding Cottage) › 03-CUS-GRD-09: Export Grid downloads a file (chromium) [03-CUS-GRD-09]
- [x] `tests/features/customers/filters.spec.ts:384` — chromium › features\customers\filters.spec.ts › Group 02 - Filters and search › Tech User (Cake & Wedding Cottage) › 02-CUS-FLT-14: Customer Since boundary and invalid dates (chromium) [02-CUS-FLT-14]
- [x] `tests/features/customers/payments-ar-summary.spec.ts:21` — chromium › features\customers\payments-ar-summary.spec.ts › Group 07 - Customer Payments grid › 07-CUS-PAY-01: Customer Payments empty state (chromium) [07-CUS-PAY-01]
- [x] `tests/features/customers/prospects.spec.ts:54` — chromium › features\customers\prospects.spec.ts › Group 05 - Prospect List › 05-CUS-PRS-03: Prospects search with no match (chromium) [05-CUS-PRS-03]
- [x] `tests/features/inventory/buy-down-vendors-manufacturers.spec.ts:41` — chromium › features\inventory\buy-down-vendors-manufacturers.spec.ts › Group 07 - Buy Down and Price Changes › 07-INV-BDN-05: Buy Down search with no match shows an informational message (chromium) [07-INV-BDN-05]
- [x] `tests/features/inventory/location-quantities-physical.spec.ts:24` — chromium › features\inventory\location-quantities-physical.spec.ts › Group 12 - Location Quantities › 12-INV-LQT-01: Location Quantities is empty until Search, then shows per-location quantities (chromium) [12-INV-LQT-01]
- [x] `tests/features/inventory/price-check.spec.ts:118` — chromium › features\inventory\price-check.spec.ts › Group 04 - Price Check/Change › Tech User (Cake & Wedding Cottage) › 04-INV-PRC-08: Price Check search with no match shows an informational message (chromium) [04-INV-PRC-08]
- [x] `tests/features/inventory/product-vendor-creation.spec.ts:40` — chromium › features\inventory\product-vendor-creation.spec.ts › Products and vendors: create and make inactive › 02-INV-PRD-14: Add product with required fields empty is rejected (chromium) [02-INV-PRD-14]
- [x] `tests/features/inventory/product-quick-add.spec.ts:59` — chromium › features\inventory\product-quick-add.spec.ts › Group 03 - Product Quick Add › 03-INV-QAD-10: Quick Add lookup with an unknown Item Code shows an informational message (chromium) [03-INV-QAD-10]
- [x] `tests/features/inventory/products.spec.ts:214` — chromium › features\inventory\products.spec.ts › Group 02 - Products search and grid › 02-INV-PRD-18: Network failure during Search shows a recoverable error (chromium) [02-INV-PRD-18]
- [x] `tests/features/inventory/products.spec.ts:344` — chromium › features\inventory\products.spec.ts › Group 02 - Products search and grid › 02-INV-PRD-13: Search with an Item Code that matches nothing (chromium) [02-INV-PRD-13]
- [x] `tests/features/inventory/products.spec.ts:379` — chromium › features\inventory\products.spec.ts › Group 02 - Products search and grid › 02-INV-PRD-25: A "<" character in a filter does not cause a server error (chromium) [02-INV-PRD-25]
- [x] `tests/features/multi-retailer/company-selection.spec.ts:172` — chromium › features\multi-retailer\company-selection.spec.ts › Group 03 - Company selection after login › Sub-Retailer 1 signed in (Evolve) › 03-RTL-SEL-13: Sub-Retailer cannot reach other companies through /Account/SelectRetailer (chromium) [03-RTL-SEL-13]
- [x] `tests/features/multi-retailer/master-retailer-scope.spec.ts:125` — chromium › features\multi-retailer\master-retailer-scope.spec.ts › Group 04 - Master Retailer data scope › 04-RTL-MST-10: Location Quantities search accepts text containing "<" (chromium) [04-RTL-MST-10]
- [x] `tests/features/inventory/purchase-orders-transfers.spec.ts:21` — chromium › features\inventory\purchase-orders-transfers.spec.ts › Group 05 - Purchase Orders › 05-INV-PO-06: Purchase Orders grid columns sort and toggle (chromium) [05-INV-PO-06]
- [x] `tests/features/orders/filters.spec.ts:108` — chromium › features\orders\filters.spec.ts › Group 02 - Filters and search › 02-ORD-FLT-16: Double-click Search and Search All Tabs (chromium) [02-ORD-FLT-16]
- [x] `tests/features/orders/filters.spec.ts:195` — chromium › features\orders\filters.spec.ts › Group 02 - Filters and search › Cake & Wedding Cottage › 02-ORD-FLT-18: A "<" character in a filter does not cause a server error (chromium) [02-ORD-FLT-18]
- [x] `tests/features/orders/filters.spec.ts:133` — chromium › features\orders\filters.spec.ts › Group 02 - Filters and search › 02-ORD-FLT-17: Filters and tabs are keyboard-operable and labelled (chromium) [02-ORD-FLT-17]
- [x] `tests/features/orders/queues-grid.spec.ts:25` — chromium › features\orders\queues-grid.spec.ts › Orders queues and grid › 03-ORD-QUE-02: Switch between queue tabs (chromium) [03-ORD-QUE-02]
- [x] `tests/features/reports/execution.spec.ts:68` — chromium › features\reports\execution.spec.ts › Group 03 - Report execution › 03-RPT-EXE-12: Special characters in free-text report parameters (chromium) [03-RPT-EXE-12]
- [x] `tests/features/reports/execution.spec.ts:29` — chromium › features\reports\execution.spec.ts › Group 03 - Report execution › 03-RPT-EXE-08: Server error or network drop while generating a report (chromium) [03-RPT-EXE-08]
- [x] `tests/features/reports/execution.spec.ts:103` — chromium › features\reports\execution.spec.ts › Group 03 - Report execution › 03-RPT-EXE-16: A date typed in From/To is the date the report uses (chromium) [03-RPT-EXE-16]
- [x] `tests/features/multi-retailer/master-retailer-scope.spec.ts:76` — chromium › features\multi-retailer\master-retailer-scope.spec.ts › Group 04 - Master Retailer data scope › 04-RTL-MST-08: Location Quantities columns sort and toggle (chromium) [04-RTL-MST-08]
- [x] `tests/features/home-navigation/route-edge-cases.spec.ts:65` — chromium › features\home-navigation\route-edge-cases.spec.ts › Group 02 - Navbar and user menu › Tech User (stored session) › 02-HOME-NAV-22: Invalid record ID shows a friendly error, not a server exception (chromium) [02-HOME-NAV-22]
- [x] `tests/features/home-navigation/route-edge-cases.spec.ts:91` — chromium › features\home-navigation\route-edge-cases.spec.ts › Group 02 - Navbar and user menu › Tech User (stored session) › 02-HOME-NAV-23: Markup in the page address does not cause a server error (chromium) [02-HOME-NAV-23]
- [x] `tests/features/reports/document-access.spec.ts:14` — chromium › features\reports\document-access.spec.ts › Group 03 - Report execution › 03-RPT-EXE-17: A report document cannot be read without a session (chromium) [03-RPT-EXE-17]
- [x] `tests/features/super-user/data-isolation.spec.ts:24` — chromium › features\super-user\data-isolation.spec.ts › Group 03 - Company details › 03-SU-DET-10: Company page does not receive user password data (chromium) [03-SU-DET-10]
- [x] `tests/features/super-user/modules-tab.spec.ts:52` — chromium › features\super-user\modules-tab.spec.ts › Group 04 - Modules tab › Distribu-HQ (read only) › 04-SU-MOD-06: Module items are keyboard operable and expose their checked state (chromium) [04-SU-MOD-06]
- [x] `tests/features/super-user/data-isolation.spec.ts:78` — chromium › features\super-user\data-isolation.spec.ts › Group 06 - Portal access control › 06-SU-ACC-08: Retailer roles cannot read another company's registers or accounting settings (chromium) [06-SU-ACC-08]
- [x] `tests/features/super-user/data-isolation.spec.ts:45` — chromium › features\super-user\data-isolation.spec.ts › Group 06 - Portal access control › 06-SU-ACC-07: Retailer roles cannot read another company's users (chromium) [06-SU-ACC-07]
- [x] `tests/features/super-user/company-listing-errors.spec.ts:14` — chromium › features\super-user\company-listing-errors.spec.ts › Group 02 - Company Listing › 02-SU-LST-22: Failed listing search shows an error and Search stays usable (chromium) [02-SU-LST-22]
- [x] `tests/features/home-navigation/session-cookies.spec.ts:57` — chromium › features\home-navigation\session-cookies.spec.ts › Group 02 - Navbar and user menu › 02-HOME-NAV-21: Sign-in cookie is not accepted after sign out (chromium) [02-HOME-NAV-21]

**Flaky** (passed on retry):

- `tests/features/inventory/products.spec.ts:136` — chromium › features\inventory\products.spec.ts › Group 02 - Products search and grid › 02-INV-PRD-02: Products grid is empty until Search is clicked
- `tests/features/inventory/products.spec.ts:243` — chromium › features\inventory\products.spec.ts › Group 02 - Products search and grid › 02-INV-PRD-22: Refresh and Back after a Search
- `tests/features/rbac/sessions.spec.ts:34` — chromium › features\rbac\sessions.spec.ts › Group 06 - Sessions and dialogs › 06-RBAC-SES-01: Concurrent Super User sessions both stay valid
- `tests/features/super-user/portal-navigation.spec.ts:14` — chromium › features\super-user\portal-navigation.spec.ts › Group 01 - Login and portal navigation › signed out › 01-SU-NAV-01: Super User lands on System Administration after login
- `tests/features/super-user/portal-navigation.spec.ts:65` — chromium › features\super-user\portal-navigation.spec.ts › Group 01 - Login and portal navigation › signed in as Super User › 01-SU-NAV-03: Inactivity Warning keeps or ends the Super User session

**Skipped** (reason):

- `tests/features/inventory/location-quantities-physical.spec.ts:78` — chromium › features\inventory\location-quantities-physical.spec.ts › Group 13 - Physical Inventory › 13-INV-PHY-03: Physical Inventory grid columns sort and toggle [13-INV-PHY-03]: Blocked: 0 physical inventories at CWC; sorting needs at least 2.

### Triage — RUN-20270101T111116 (2027-01-01)

Scope: `--project chromium --project mobile --no-deps`, `sub_retailer_2` removed from TEST_ROLES; serial-state,
qa-setup (07-SU-SET-01..03), 01-RTL-ENA-11 and 01-RTL-ENA-12 were not run.

| Test | TC-ID | Classification | Evidence | Action taken | Result |
|---|---|---|---|---|---|
| `tests/features/bumpbar/queue-screen.spec.ts:76` | 04-BMP-SCR-05 | PRODUCT_DEFECT (known) | Failed incl. retry with the bug's symptom | BUG-039 (existing, run linked) | Open |
| `tests/features/configuration/control-sections.spec.ts:257` | 07-CFG-PIC-05 | PRODUCT_DEFECT (known) | Failed incl. retry with the bug's symptom | BUG-024 (existing, run linked) | Open |
| `tests/features/configuration/control-sections.spec.ts:309` | 08-CFG-SDC-04 | PRODUCT_DEFECT (known) | Failed incl. retry with the bug's symptom | BUG-025 (existing, run linked) | Open |
| `tests/features/configuration/company-control.spec.ts:144` | 02-CFG-COM-10 | PRODUCT_DEFECT (known) | Failed incl. retry with the bug's symptom | BUG-027 (existing, run linked) | Open |
| `tests/features/configuration/tech-visibility.spec.ts:129` | 11-CFG-VIS-09 | PRODUCT_DEFECT (known) | Failed incl. retry with the bug's symptom | BUG-026 (existing, run linked) | Open |
| `tests/features/configuration/control-sections.spec.ts:365` | 09-CFG-POS-02 | PRODUCT_DEFECT (known) | Failed incl. retry with the bug's symptom | BUG-028 (existing, run linked) | Open |
| `tests/features/customers/filters.spec.ts:281` | 02-CUS-FLT-10 | PRODUCT_DEFECT (known) | Failed incl. retry with the bug's symptom | BUG-010 (existing, run linked) | Open |
| `tests/features/customers/grid-options-export.spec.ts:61` | 03-CUS-GRD-09 | REQUIREMENT_DRIFT | File is `Customers-1_1_2027.csv`; TC and spec expect two-digit month and day (first run on a single-digit date) | No code or TC change; proposed `M_D_YYYY`, awaiting approval | Open |
| `tests/features/customers/filters.spec.ts:384` | 02-CUS-FLT-14 | PRODUCT_DEFECT (known) | Failed incl. retry with the bug's symptom | BUG-044 (existing, run linked) | Open |
| `tests/features/customers/payments-ar-summary.spec.ts:21` | 07-CUS-PAY-01 | PRODUCT_DEFECT (known) | Failed incl. retry with the bug's symptom | BUG-016 (existing, run linked) | Open |
| `tests/features/customers/prospects.spec.ts:54` | 05-CUS-PRS-03 | PRODUCT_DEFECT (known) | Failed incl. retry with the bug's symptom | BUG-010 (existing, run linked) | Open |
| `tests/features/inventory/buy-down-vendors-manufacturers.spec.ts:41` | 07-INV-BDN-05 | PRODUCT_DEFECT (known) | Failed incl. retry with the bug's symptom | BUG-007 (existing, run linked) | Open |
| `tests/features/inventory/location-quantities-physical.spec.ts:24` | 12-INV-LQT-01 | PRODUCT_DEFECT (known) | Failed incl. retry with the bug's symptom | BUG-017 (existing, run linked) | Open |
| `tests/features/inventory/price-check.spec.ts:118` | 04-INV-PRC-08 | PRODUCT_DEFECT (known) | Failed incl. retry with the bug's symptom | BUG-007 (existing, run linked) | Open |
| `tests/features/inventory/product-vendor-creation.spec.ts:40` | 02-INV-PRD-14 | FLAKY_TIMING | 30 s response timeout, no retry allowed in this spec; verify run 3/3 passed | No change | Passes 3/3 |
| `tests/features/inventory/product-quick-add.spec.ts:59` | 03-INV-QAD-10 | PRODUCT_DEFECT (known) | Failed incl. retry with the bug's symptom | BUG-007 (existing, run linked) | Open |
| `tests/features/inventory/products.spec.ts:214` | 02-INV-PRD-18 | PRODUCT_DEFECT (known) | Failed incl. retry with the bug's symptom | BUG-019 (existing, run linked) | Open |
| `tests/features/inventory/products.spec.ts:344` | 02-INV-PRD-13 | PRODUCT_DEFECT (known) | Failed incl. retry with the bug's symptom | BUG-007 (existing, run linked) | Open |
| `tests/features/inventory/products.spec.ts:379` | 02-INV-PRD-25 | PRODUCT_DEFECT (known) | Failed incl. retry with the bug's symptom | BUG-031 (existing, run linked) | Open |
| `tests/features/multi-retailer/company-selection.spec.ts:172` | 03-RTL-SEL-13 | PRODUCT_DEFECT (known) | Failed incl. retry with the bug's symptom | BUG-001 (existing, run linked) | Open |
| `tests/features/multi-retailer/master-retailer-scope.spec.ts:125` | 04-RTL-MST-10 | PRODUCT_DEFECT (known) | Failed incl. retry with the bug's symptom | BUG-038 (existing, run linked) | Open |
| `tests/features/inventory/purchase-orders-transfers.spec.ts:21` | 05-INV-PO-06 | PRODUCT_DEFECT (known) | Failed incl. retry with the bug's symptom | BUG-008 (existing, run linked) | Open |
| `tests/features/orders/filters.spec.ts:108` | 02-ORD-FLT-16 | PRODUCT_DEFECT (known) | Failed incl. retry with the bug's symptom | BUG-018 (existing, run linked) | Open |
| `tests/features/orders/filters.spec.ts:195` | 02-ORD-FLT-18 | PRODUCT_DEFECT (known) | Failed incl. retry with the bug's symptom | BUG-032 (existing, run linked) | Open |
| `tests/features/orders/filters.spec.ts:133` | 02-ORD-FLT-17 | PRODUCT_DEFECT (known) | Failed incl. retry with the bug's symptom | BUG-042 (existing, run linked) | Open |
| `tests/features/orders/queues-grid.spec.ts:25` | 03-ORD-QUE-02 | PRODUCT_DEFECT (known) | Failed incl. retry with the bug's symptom | BUG-040 (existing, run linked) | Open |
| `tests/features/reports/execution.spec.ts:68` | 03-RPT-EXE-12 | PRODUCT_DEFECT (known) | Failed incl. retry with the bug's symptom | BUG-020 (existing, run linked) | Open |
| `tests/features/reports/execution.spec.ts:29` | 03-RPT-EXE-08 | PRODUCT_DEFECT (known) | Failed incl. retry with the bug's symptom | BUG-021 (existing, run linked) | Open |
| `tests/features/reports/execution.spec.ts:103` | 03-RPT-EXE-16 | PRODUCT_DEFECT (known) | Failed incl. retry with the bug's symptom | BUG-034 (existing, run linked) | Open |
| `tests/features/multi-retailer/master-retailer-scope.spec.ts:76` | 04-RTL-MST-08 | PRODUCT_DEFECT (known) | Failed incl. retry with the bug's symptom | BUG-017 (existing, run linked) | Open |
| `tests/features/home-navigation/route-edge-cases.spec.ts:65` | 02-HOME-NAV-22 | PRODUCT_DEFECT (known) | Failed incl. retry with the bug's symptom | BUG-022 (existing, run linked) | Open |
| `tests/features/home-navigation/route-edge-cases.spec.ts:91` | 02-HOME-NAV-23 | PRODUCT_DEFECT (known) | Failed incl. retry with the bug's symptom | BUG-023 (existing, run linked) | Open |
| `tests/features/reports/document-access.spec.ts:14` | 03-RPT-EXE-17 | PRODUCT_DEFECT (known) | Failed incl. retry with the bug's symptom | BUG-033 (existing, run linked) | Open |
| `tests/features/super-user/data-isolation.spec.ts:24` | 03-SU-DET-10 | PRODUCT_DEFECT (known) | Failed incl. retry with the bug's symptom | BUG-037 (existing, run linked) | Open |
| `tests/features/super-user/modules-tab.spec.ts:52` | 04-SU-MOD-06 | PRODUCT_DEFECT (known) | Failed incl. retry with the bug's symptom | BUG-004 (existing, run linked) | Open |
| `tests/features/super-user/data-isolation.spec.ts:78` | 06-SU-ACC-08 | PRODUCT_DEFECT (known) | Failed incl. retry with the bug's symptom | BUG-036 (existing, run linked) | Open |
| `tests/features/super-user/data-isolation.spec.ts:45` | 06-SU-ACC-07 | PRODUCT_DEFECT (known) | Failed incl. retry with the bug's symptom | BUG-035 (existing, run linked) | Open |
| `tests/features/super-user/company-listing-errors.spec.ts:14` | 02-SU-LST-22 | PRODUCT_DEFECT (known) | Failed incl. retry with the bug's symptom | BUG-041 (existing, run linked) | Open |
| `tests/features/home-navigation/session-cookies.spec.ts:57` | 02-HOME-NAV-21 | PRODUCT_DEFECT (known) | Failed incl. retry with the bug's symptom | BUG-002 (existing, run linked) | Open |

**Flaky (timeouts, passed on retry):** 02-INV-PRD-02, 02-INV-PRD-22, 06-RBAC-SES-01, 01-SU-NAV-01, 01-SU-NAV-03.
**Self-heal changes:** none.
**Follow-ups:** approve the 03-CUS-GRD-09 file-name change. No new bug drafts. BUG-DRAFT-033 stays held (01-ORD-ADD-19 is `@cascade`, not run).

## RUN-20270101T123326 — FAILED

| Field | Value |
|---|---|
| Started | 2027-01-01T12:33:26.057Z |
| Duration | 589.2s |
| Suite / grep | `/.*/` |
| Environment | qa |
| Passed / Failed / Flaky / Skipped / Did not run | 97 / 10 / 3 / 0 / 0 |

**Failures** (pending triage):

- [x] `tests/features/configuration/control-sections.spec.ts:307` — chromium › features\configuration\control-sections.spec.ts › Group 07 - Product & Inventory Control › Non-Tech User (Cake & Wedding Cottage) › 07-CFG-PIC-05: A package type of another company cannot be opened by changing the address (chromium) [07-CFG-PIC-05]
- [x] `tests/features/configuration/control-sections.spec.ts:359` — chromium › features\configuration\control-sections.spec.ts › Group 08 - Shipping & Delivery Control › Tech User (Cake & Wedding Cottage) › 08-CFG-SDC-04: Shipping Carriers search with markup is handled cleanly (chromium) [08-CFG-SDC-04]
- [x] `tests/features/configuration/tech-visibility.spec.ts:129` — chromium › features\configuration\tech-visibility.spec.ts › Group 11 - Tech versus Non-Tech visibility › 11-CFG-VIS-09: Non-Tech User cannot read Tech User Config Options data (chromium) [11-CFG-VIS-09]
- [x] `tests/features/configuration/company-control.spec.ts:144` — chromium › features\configuration\company-control.spec.ts › Group 02 - Company Control › Tech User › 02-CFG-COM-10: Payment Types grid columns sort and toggle (chromium) [02-CFG-COM-10]
- [x] `tests/features/configuration/control-sections.spec.ts:415` — chromium › features\configuration\control-sections.spec.ts › Group 09 - Pomodo POS Control › 09-CFG-POS-02: POS Registers grid columns sort and toggle (chromium) [09-CFG-POS-02]
- [x] `tests/features/inventory/product-catalogue.spec.ts:12` — chromium › features\inventory\product-catalogue.spec.ts › Group 14 - Assembly products › 14-INV-ASM-01: Add Product offers the Assembly item type (chromium) [14-INV-ASM-01]
- [x] `tests/features/inventory/products.spec.ts:344` — chromium › features\inventory\products.spec.ts › Group 02 - Products search and grid › 02-INV-PRD-13: Search with an Item Code that matches nothing (chromium) [02-INV-PRD-13]
- [x] `tests/features/inventory/products.spec.ts:214` — chromium › features\inventory\products.spec.ts › Group 02 - Products search and grid › 02-INV-PRD-18: Network failure during Search shows a recoverable error (chromium) [02-INV-PRD-18]
- [x] `tests/features/inventory/products.spec.ts:379` — chromium › features\inventory\products.spec.ts › Group 02 - Products search and grid › 02-INV-PRD-25: A "<" character in a filter does not cause a server error (chromium) [02-INV-PRD-25]
- [x] `tests/features/super-user/modules-tab.spec.ts:52` — chromium › features\super-user\modules-tab.spec.ts › Group 04 - Modules tab › Distribu-HQ (read only) › 04-SU-MOD-06: Module items are keyboard operable and expose their checked state (chromium) [04-SU-MOD-06]

**Flaky** (passed on retry):

- `tests/features/inventory/products.spec.ts:57` — chromium › features\inventory\products.spec.ts › Group 02 - Products search and grid › 02-INV-PRD-01: Products page shows all filters and buttons
- `tests/features/inventory/products.spec.ts:243` — chromium › features\inventory\products.spec.ts › Group 02 - Products search and grid › 02-INV-PRD-22: Refresh and Back after a Search
- `tests/features/inventory/products.spec.ts:572` — chromium › features\inventory\products.spec.ts › Group 02 - Products search and grid › 02-INV-PRD-23: Very long Description in the grid

### Triage — RUN-20270101T123326 (2027-01-01)

Scope: `--project chromium --no-deps`, specs sharing the pages changed for the catalogue automation; `sub_retailer_2`
removed from TEST_ROLES; Master Retailer groups, `@cascade`, 01-HOME-SIN-12 and 01-RTL-ENA-11/12 were not run.

| Test | TC-ID | Classification | Evidence | Action taken | Result |
|---|---|---|---|---|---|
| `tests/features/configuration/control-sections.spec.ts:307` | 07-CFG-PIC-05 | PRODUCT_DEFECT (known) | Failed incl. retry with the bug's symptom | BUG-024 (existing, run linked) | Open |
| `tests/features/configuration/control-sections.spec.ts:359` | 08-CFG-SDC-04 | PRODUCT_DEFECT (known) | Failed incl. retry with the bug's symptom | BUG-025 (existing, run linked) | Open |
| `tests/features/configuration/tech-visibility.spec.ts:129` | 11-CFG-VIS-09 | PRODUCT_DEFECT (known) | Failed incl. retry with the bug's symptom | BUG-026 (existing, run linked) | Open |
| `tests/features/configuration/company-control.spec.ts:144` | 02-CFG-COM-10 | PRODUCT_DEFECT (known) | Failed incl. retry with the bug's symptom | BUG-027 (existing, run linked) | Open |
| `tests/features/configuration/control-sections.spec.ts:415` | 09-CFG-POS-02 | PRODUCT_DEFECT (known) | Failed incl. retry with the bug's symptom | BUG-028 (existing, run linked) | Open |
| `tests/features/inventory/product-catalogue.spec.ts:12` | 14-INV-ASM-01 | REQUIREMENT_DRIFT | Assembly is hidden in Item Type while Enable Assembly Feature is off at CWC; the TC has no such precondition (Q-INV-029) | No TC or spec change; fix proposed to QA | Open |
| `tests/features/inventory/products.spec.ts:344` | 02-INV-PRD-13 | PRODUCT_DEFECT (known) | Failed incl. retry with the bug's symptom | BUG-007 (existing, run linked) | Open |
| `tests/features/inventory/products.spec.ts:214` | 02-INV-PRD-18 | PRODUCT_DEFECT (known) | Failed incl. retry with the bug's symptom | BUG-019 (existing, run linked) | Open |
| `tests/features/inventory/products.spec.ts:379` | 02-INV-PRD-25 | PRODUCT_DEFECT (known) | Failed incl. retry with the bug's symptom | BUG-031 (existing, run linked) | Open |
| `tests/features/super-user/modules-tab.spec.ts:52` | 04-SU-MOD-06 | PRODUCT_DEFECT (known) | Failed incl. retry with the bug's symptom | BUG-004 (existing, run linked) | Open |

**Flaky (timeouts in `products.page.ts` or a filter click, passed on retry):** 02-INV-PRD-01, 02-INV-PRD-22, 02-INV-PRD-23.
**Self-heal changes:** none. **New bug drafts:** none. BUG-DRAFT-033 stays held.

## RUN-20270101T145405 — FAILED

| Field | Value |
|---|---|
| Started | 2027-01-01T14:54:05.441Z |
| Duration | 2254.6s |
| Suite / grep | `/.*/` |
| Environment | qa |
| Passed / Failed / Flaky / Skipped / Did not run | 323 / 45 / 10 / 1 / 0 |

**Failures** (pending triage):

- [x] `tests/features/bumpbar/queue-screen.spec.ts:76` — chromium › features\bumpbar\queue-screen.spec.ts › Group 04 - Bumpbar queue screen › 04-BMP-SCR-05: Markup in Customer Name search (chromium) [04-BMP-SCR-05]
- [x] `tests/features/configuration/control-sections.spec.ts:307` — chromium › features\configuration\control-sections.spec.ts › Group 07 - Product & Inventory Control › Non-Tech User (Cake & Wedding Cottage) › 07-CFG-PIC-05: A package type of another company cannot be opened by changing the address (chromium) [07-CFG-PIC-05]
- [x] `tests/features/configuration/control-sections.spec.ts:359` — chromium › features\configuration\control-sections.spec.ts › Group 08 - Shipping & Delivery Control › Tech User (Cake & Wedding Cottage) › 08-CFG-SDC-04: Shipping Carriers search with markup is handled cleanly (chromium) [08-CFG-SDC-04]
- [x] `tests/features/configuration/company-control.spec.ts:144` — chromium › features\configuration\company-control.spec.ts › Group 02 - Company Control › Tech User › 02-CFG-COM-10: Payment Types grid columns sort and toggle (chromium) [02-CFG-COM-10]
- [x] `tests/features/configuration/tech-visibility.spec.ts:129` — chromium › features\configuration\tech-visibility.spec.ts › Group 11 - Tech versus Non-Tech visibility › 11-CFG-VIS-09: Non-Tech User cannot read Tech User Config Options data (chromium) [11-CFG-VIS-09]
- [x] `tests/features/configuration/control-sections.spec.ts:415` — chromium › features\configuration\control-sections.spec.ts › Group 09 - Pomodo POS Control › 09-CFG-POS-02: POS Registers grid columns sort and toggle (chromium) [09-CFG-POS-02]
- [x] `tests/features/customers/ar-credits-statements.spec.ts:15` — chromium › features\customers\ar-credits-statements.spec.ts › Group 09 - Auto Apply AR Credits and Customer Statements › 09-CUS-ARC-01: Lists do not claim there are no records before a search (chromium) [09-CUS-ARC-01]
- [x] `tests/features/customers/filters.spec.ts:281` — chromium › features\customers\filters.spec.ts › Group 02 - Filters and search › Tech User (Cake & Wedding Cottage) › 02-CUS-FLT-10: Search with no match (chromium) [02-CUS-FLT-10]
- [x] `tests/features/customers/ar-credits-statements.spec.ts:52` — chromium › features\customers\ar-credits-statements.spec.ts › Group 10 - UI copy › 10-CUS-CPY-01: Button, report header and empty-list messages are spelled correctly (chromium) [10-CUS-CPY-01]
- [x] `tests/features/customers/filters.spec.ts:384` — chromium › features\customers\filters.spec.ts › Group 02 - Filters and search › Tech User (Cake & Wedding Cottage) › 02-CUS-FLT-14: Customer Since boundary and invalid dates (chromium) [02-CUS-FLT-14]
- [x] `tests/features/customers/payments-ar-summary.spec.ts:21` — chromium › features\customers\payments-ar-summary.spec.ts › Group 07 - Customer Payments grid › 07-CUS-PAY-01: Customer Payments empty state (chromium) [07-CUS-PAY-01]
- [x] `tests/features/customers/prospects.spec.ts:54` — chromium › features\customers\prospects.spec.ts › Group 05 - Prospect List › 05-CUS-PRS-03: Prospects search with no match (chromium) [05-CUS-PRS-03]
- [x] `tests/features/inventory/buy-down-vendors-manufacturers.spec.ts:41` — chromium › features\inventory\buy-down-vendors-manufacturers.spec.ts › Group 07 - Buy Down and Price Changes › 07-INV-BDN-05: Buy Down search with no match shows an informational message (chromium) [07-INV-BDN-05]
- [x] `tests/features/inventory/buy-down-vendors-manufacturers.spec.ts:138` — chromium › features\inventory\buy-down-vendors-manufacturers.spec.ts › Group 08 - Vendors › 08-INV-VND-05: A failed Vendors search stops the spinner and shows an error (chromium) [08-INV-VND-05]
- [x] `tests/features/inventory/inventory-snapshot.spec.ts:214` — chromium › features\inventory\inventory-snapshot.spec.ts › Group 11 - Inventory Snapshot › Master Retailer (Distribu-HQ selected) › 11-INV-SNP-08: A non-numeric BatchId is not silently ignored (chromium) [11-INV-SNP-08]
- [x] `tests/features/inventory/location-quantities-physical.spec.ts:24` — chromium › features\inventory\location-quantities-physical.spec.ts › Group 12 - Location Quantities › 12-INV-LQT-01: Location Quantities is empty until Search, then shows per-location quantities (chromium) [12-INV-LQT-01]
- [x] `tests/features/inventory/price-check.spec.ts:120` — chromium › features\inventory\price-check.spec.ts › Group 04 - Price Check/Change › Tech User (Cake & Wedding Cottage) › 04-INV-PRC-08: Price Check search with no match shows an informational message (chromium) [04-INV-PRC-08]
- [x] `tests/features/inventory/product-quick-add.spec.ts:59` — chromium › features\inventory\product-quick-add.spec.ts › Group 03 - Product Quick Add › 03-INV-QAD-10: Quick Add lookup with an unknown Item Code shows an informational message (chromium) [03-INV-QAD-10]
- [x] `tests/features/inventory/products.spec.ts:344` — chromium › features\inventory\products.spec.ts › Group 02 - Products search and grid › 02-INV-PRD-13: Search with an Item Code that matches nothing (chromium) [02-INV-PRD-13]
- [x] `tests/features/inventory/products.spec.ts:214` — chromium › features\inventory\products.spec.ts › Group 02 - Products search and grid › 02-INV-PRD-18: Network failure during Search shows a recoverable error (chromium) [02-INV-PRD-18]
- [x] `tests/features/inventory/products.spec.ts:379` — chromium › features\inventory\products.spec.ts › Group 02 - Products search and grid › 02-INV-PRD-25: A "<" character in a filter does not cause a server error (chromium) [02-INV-PRD-25]
- [x] `tests/features/multi-retailer/company-selection.spec.ts:172` — chromium › features\multi-retailer\company-selection.spec.ts › Group 03 - Company selection after login › Sub-Retailer 1 signed in (Evolve) › 03-RTL-SEL-13: Sub-Retailer cannot reach other companies through /Account/SelectRetailer (chromium) [03-RTL-SEL-13]
- [x] `tests/features/inventory/purchase-orders-transfers.spec.ts:21` — chromium › features\inventory\purchase-orders-transfers.spec.ts › Group 05 - Purchase Orders › 05-INV-PO-06: Purchase Orders grid columns sort and toggle (chromium) [05-INV-PO-06]
- [x] `tests/features/multi-retailer/master-retailer-scope.spec.ts:125` — chromium › features\multi-retailer\master-retailer-scope.spec.ts › Group 04 - Master Retailer data scope › 04-RTL-MST-10: Location Quantities search accepts text containing "<" (chromium) [04-RTL-MST-10]
- [x] `tests/features/orders/filters.spec.ts:138` — chromium › features\orders\filters.spec.ts › Group 02 - Filters and search › 02-ORD-FLT-09: Search for a non-existing order (chromium) [02-ORD-FLT-09]
- [x] `tests/features/orders/filters.spec.ts:96` — chromium › features\orders\filters.spec.ts › Group 02 - Filters and search › 02-ORD-FLT-08: Search by Order Number, Customer and Item Code (chromium) [02-ORD-FLT-08]
- [x] `tests/features/orders/filters.spec.ts:321` — chromium › features\orders\filters.spec.ts › Group 02 - Filters and search › 02-ORD-FLT-16: Double-click Search and Search All Tabs (chromium) [02-ORD-FLT-16]
- [x] `tests/features/multi-retailer/master-retailer-scope.spec.ts:76` — chromium › features\multi-retailer\master-retailer-scope.spec.ts › Group 04 - Master Retailer data scope › 04-RTL-MST-08: Location Quantities columns sort and toggle (chromium) [04-RTL-MST-08]
- [x] `tests/features/orders/filters.spec.ts:408` — chromium › features\orders\filters.spec.ts › Group 02 - Filters and search › Cake & Wedding Cottage › 02-ORD-FLT-18: A "<" character in a filter does not cause a server error (chromium) [02-ORD-FLT-18]
- [x] `tests/features/orders/filters.spec.ts:346` — chromium › features\orders\filters.spec.ts › Group 02 - Filters and search › 02-ORD-FLT-17: Filters and tabs are keyboard-operable and labelled (chromium) [02-ORD-FLT-17]
- [x] `tests/features/orders/queues-grid.spec.ts:29` — chromium › features\orders\queues-grid.spec.ts › Orders queues and grid › 03-ORD-QUE-02: Switch between queue tabs (chromium) [03-ORD-QUE-02]
- [x] `tests/features/reports/execution.spec.ts:106` — chromium › features\reports\execution.spec.ts › Group 03 - Report execution › 03-RPT-EXE-08: Server error or network drop while generating a report (chromium) [03-RPT-EXE-08]
- [x] `tests/features/reports/execution.spec.ts:57` — chromium › features\reports\execution.spec.ts › Group 03 - Report execution › 03-RPT-EXE-05: Date report with start date after end date (chromium) [03-RPT-EXE-05]
- [x] `tests/features/reports/execution.spec.ts:145` — chromium › features\reports\execution.spec.ts › Group 03 - Report execution › 03-RPT-EXE-12: Special characters in free-text report parameters (chromium) [03-RPT-EXE-12]
- [x] `tests/features/reports/execution.spec.ts:253` — chromium › features\reports\execution.spec.ts › Group 03 - Report execution (Distribu-HQ) › 03-RPT-EXE-09: Report over a date range with no data (chromium) [03-RPT-EXE-09]
- [x] `tests/features/reports/execution.spec.ts:180` — chromium › features\reports\execution.spec.ts › Group 03 - Report execution › 03-RPT-EXE-16: A date typed in From/To is the date the report uses (chromium) [03-RPT-EXE-16]
- [x] `tests/features/home-navigation/route-edge-cases.spec.ts:65` — chromium › features\home-navigation\route-edge-cases.spec.ts › Group 02 - Navbar and user menu › Tech User (stored session) › 02-HOME-NAV-22: Invalid record ID shows a friendly error, not a server exception (chromium) [02-HOME-NAV-22]
- [x] `tests/features/home-navigation/route-edge-cases.spec.ts:91` — chromium › features\home-navigation\route-edge-cases.spec.ts › Group 02 - Navbar and user menu › Tech User (stored session) › 02-HOME-NAV-23: Markup in the page address does not cause a server error (chromium) [02-HOME-NAV-23]
- [x] `tests/features/reports/document-access.spec.ts:14` — chromium › features\reports\document-access.spec.ts › Group 03 - Report execution › 03-RPT-EXE-17: A report document cannot be read without a session (chromium) [03-RPT-EXE-17]
- [x] `tests/features/super-user/data-isolation.spec.ts:24` — chromium › features\super-user\data-isolation.spec.ts › Group 03 - Company details › 03-SU-DET-10: Company page does not receive user password data (chromium) [03-SU-DET-10]
- [x] `tests/features/super-user/modules-tab.spec.ts:52` — chromium › features\super-user\modules-tab.spec.ts › Group 04 - Modules tab › Distribu-HQ (read only) › 04-SU-MOD-06: Module items are keyboard operable and expose their checked state (chromium) [04-SU-MOD-06]
- [x] `tests/features/super-user/data-isolation.spec.ts:78` — chromium › features\super-user\data-isolation.spec.ts › Group 06 - Portal access control › 06-SU-ACC-08: Retailer roles cannot read another company's registers or accounting settings (chromium) [06-SU-ACC-08]
- [x] `tests/features/super-user/data-isolation.spec.ts:45` — chromium › features\super-user\data-isolation.spec.ts › Group 06 - Portal access control › 06-SU-ACC-07: Retailer roles cannot read another company's users (chromium) [06-SU-ACC-07]
- [x] `tests/features/super-user/company-listing-errors.spec.ts:14` — chromium › features\super-user\company-listing-errors.spec.ts › Group 02 - Company Listing › 02-SU-LST-22: Failed listing search shows an error and Search stays usable (chromium) [02-SU-LST-22]
- [x] `tests/features/home-navigation/session-cookies.spec.ts:57` — chromium › features\home-navigation\session-cookies.spec.ts › Group 02 - Navbar and user menu › 02-HOME-NAV-21: Sign-in cookie is not accepted after sign out (chromium) [02-HOME-NAV-21]

**Flaky** (passed on retry):

- `tests/features/home-navigation/navbar-user-menu.spec.ts:238` — chromium › features\home-navigation\navbar-user-menu.spec.ts › Group 02 - Navbar and user menu › Own fresh session (signs out) › 02-HOME-NAV-14: Protected pages are not reachable after sign out
- `tests/features/home-navigation/navbar-user-menu.spec.ts:272` — chromium › features\home-navigation\navbar-user-menu.spec.ts › Group 02 - Navbar and user menu › Signed out at start › 02-HOME-NAV-15: Unauthenticated direct URL redirects to sign-in
- `tests/features/inventory/departments.spec.ts:61` — chromium › features\inventory\departments.spec.ts › Group 10 - Departments and Categories › 10-INV-DPT-06: Sub Category search with no match shows an informational message
- `tests/features/inventory/departments.spec.ts:42` — chromium › features\inventory\departments.spec.ts › Group 10 - Departments and Categories › 10-INV-DPT-05: Sub Category grid columns sort and toggle
- `tests/features/inventory/product-catalogue.spec.ts:12` — chromium › features\inventory\product-catalogue.spec.ts › Group 16 - Product pricing › 16-INV-PPR-01: Pricing tab offers the markup and discount controls
- `tests/features/inventory/products.spec.ts:57` — chromium › features\inventory\products.spec.ts › Group 02 - Products search and grid › 02-INV-PRD-01: Products page shows all filters and buttons
- `tests/features/multi-retailer/master-retailer-scope.spec.ts:115` — chromium › features\multi-retailer\master-retailer-scope.spec.ts › Group 04 - Master Retailer data scope › 04-RTL-MST-09: Location Quantities shows an informational message before the first search
- `tests/features/orders/filters.spec.ts:224` — chromium › features\orders\filters.spec.ts › Group 02 - Filters and search › 02-ORD-FLT-12: Script text in text filters
- `tests/features/orders/filters.spec.ts:183` — chromium › features\orders\filters.spec.ts › Group 02 - Filters and search › 02-ORD-FLT-11: Amount boundaries
- `tests/features/super-user/company-details.spec.ts:16` — chromium › features\super-user\company-details.spec.ts › Group 03 - Company details › 03-SU-DET-01: Open a company detail page from the listing

**Skipped** (reason):

- `tests/features/inventory/location-quantities-physical.spec.ts:78` — chromium › features\inventory\location-quantities-physical.spec.ts › Group 13 - Physical Inventory › 13-INV-PHY-03: Physical Inventory grid columns sort and toggle [13-INV-PHY-03]: Blocked: 0 physical inventories at CWC; sorting needs at least 2.

### Triage — RUN-20270101T145405 (2027-01-01)

Scope: full default read-only run (`--project chromium --no-deps`); `@houston-mutation`, `@writes-cwc` and `@cascade`
were not run. Result: 323 passed, 45 failed, 10 flaky, 1 skipped. Failures: 41 on verified bugs, 3 candidate defects, 1 test error.

**Headline 368 → 365 of 430 (84.9%):** net −3, from 8 tests passed → flaky (02-HOME-NAV-14, 02-HOME-NAV-15, 10-INV-DPT-05,
10-INV-DPT-06, 16-INV-PPR-01, 04-RTL-MST-09, 02-ORD-FLT-12, 03-SU-DET-01) less 5 flaky → passed (02-INV-PRD-22, 02-INV-PRD-23,
06-RBAC-SES-01, 01-SU-NAV-01, 01-SU-NAV-03).

| Test | TC-ID | Classification | Evidence | Action taken | Result |
|---|---|---|---|---|---|
| `tests/features/bumpbar/queue-screen.spec.ts:76` | 04-BMP-SCR-05 | PRODUCT_DEFECT (known) | Failed in the run | BUG-039 (existing, run linked) | Open |
| `tests/features/configuration/control-sections.spec.ts:307` | 07-CFG-PIC-05 | PRODUCT_DEFECT (known) | Failed in the run | BUG-024 (existing, run linked) | Open |
| `tests/features/configuration/control-sections.spec.ts:359` | 08-CFG-SDC-04 | PRODUCT_DEFECT (known) | Failed in the run | BUG-025 (existing, run linked) | Open |
| `tests/features/configuration/company-control.spec.ts:144` | 02-CFG-COM-10 | PRODUCT_DEFECT (known) | Failed in the run | BUG-027 (existing, run linked) | Open |
| `tests/features/configuration/tech-visibility.spec.ts:129` | 11-CFG-VIS-09 | PRODUCT_DEFECT (known) | Failed in the run | BUG-026 (existing, run linked) | Open |
| `tests/features/configuration/control-sections.spec.ts:415` | 09-CFG-POS-02 | PRODUCT_DEFECT (known) | Failed in the run | BUG-028 (existing, run linked) | Open |
| `tests/features/customers/ar-credits-statements.spec.ts:15` | 09-CUS-ARC-01 | PRODUCT_DEFECT (known) | Failed in the run | BUG-046 (existing, run linked) | Open |
| `tests/features/customers/filters.spec.ts:281` | 02-CUS-FLT-10 | PRODUCT_DEFECT (known) | Failed in the run | BUG-010 (existing, run linked) | Open |
| `tests/features/customers/ar-credits-statements.spec.ts:52` | 10-CUS-CPY-01 | PRODUCT_DEFECT (known) | Failed in the run | BUG-047 (existing, run linked) | Open |
| `tests/features/customers/filters.spec.ts:384` | 02-CUS-FLT-14 | PRODUCT_DEFECT (known) | Failed in the run | BUG-044 (existing, run linked) | Open |
| `tests/features/customers/payments-ar-summary.spec.ts:21` | 07-CUS-PAY-01 | PRODUCT_DEFECT (known) | Failed in the run | BUG-016 (existing, run linked) | Open |
| `tests/features/customers/prospects.spec.ts:54` | 05-CUS-PRS-03 | PRODUCT_DEFECT (known) | Failed in the run | BUG-010 (existing, run linked) | Open |
| `tests/features/inventory/buy-down-vendors-manufacturers.spec.ts:41` | 07-INV-BDN-05 | PRODUCT_DEFECT (known) | Failed in the run | BUG-007 (existing, run linked) | Open |
| `tests/features/inventory/buy-down-vendors-manufacturers.spec.ts:138` | 08-INV-VND-05 | PRODUCT_DEFECT (known) | Failed in the run | BUG-043 (existing, run linked) | Open |
| `tests/features/inventory/inventory-snapshot.spec.ts:214` | 11-INV-SNP-08 | PRODUCT_DEFECT (known) | 30 s `waitForResponse` timeout; the bug assertion was not reached | BUG-045 (existing, run linked) | Open; symptom not reconfirmed |
| `tests/features/inventory/location-quantities-physical.spec.ts:24` | 12-INV-LQT-01 | PRODUCT_DEFECT (known) | Failed in the run | BUG-017 (existing, run linked) | Open |
| `tests/features/inventory/price-check.spec.ts:120` | 04-INV-PRC-08 | PRODUCT_DEFECT (known) | Failed in the run | BUG-007 (existing, run linked) | Open |
| `tests/features/inventory/product-quick-add.spec.ts:59` | 03-INV-QAD-10 | PRODUCT_DEFECT (known) | Failed in the run | BUG-007 (existing, run linked) | Open |
| `tests/features/inventory/products.spec.ts:344` | 02-INV-PRD-13 | PRODUCT_DEFECT (known) | Failed in the run | BUG-007 (existing, run linked) | Open |
| `tests/features/inventory/products.spec.ts:214` | 02-INV-PRD-18 | PRODUCT_DEFECT (known) | Failed in the run | BUG-019 (existing, run linked) | Open |
| `tests/features/inventory/products.spec.ts:379` | 02-INV-PRD-25 | PRODUCT_DEFECT (known) | Failed in the run | BUG-031 (existing, run linked) | Open |
| `tests/features/multi-retailer/company-selection.spec.ts:172` | 03-RTL-SEL-13 | PRODUCT_DEFECT (known) | Failed in the run | BUG-001 (existing, run linked) | Open |
| `tests/features/inventory/purchase-orders-transfers.spec.ts:21` | 05-INV-PO-06 | PRODUCT_DEFECT (known) | Failed in the run | BUG-008 (existing, run linked) | Open |
| `tests/features/multi-retailer/master-retailer-scope.spec.ts:125` | 04-RTL-MST-10 | PRODUCT_DEFECT (known) | Failed in the run | BUG-038 (existing, run linked) | Open |
| `tests/features/orders/filters.spec.ts:138` | 02-ORD-FLT-09 | PRODUCT_DEFECT (candidate) | Failed on the CD-7 behaviour | CD-7 recorded; no draft (held by QA) | Open |
| `tests/features/orders/filters.spec.ts:96` | 02-ORD-FLT-08 | TEST_DATA (test error) | Compared with the queue tab count, which follows the filter | Count is now read before filtering; re-run 3/3 passed | Fixed |
| `tests/features/orders/filters.spec.ts:321` | 02-ORD-FLT-16 | PRODUCT_DEFECT (known) | Failed in the run | BUG-018 (existing, run linked) | Open |
| `tests/features/multi-retailer/master-retailer-scope.spec.ts:76` | 04-RTL-MST-08 | PRODUCT_DEFECT (known) | Failed in the run | BUG-017 (existing, run linked) | Open |
| `tests/features/orders/filters.spec.ts:408` | 02-ORD-FLT-18 | PRODUCT_DEFECT (known) | Failed in the run | BUG-032 (existing, run linked) | Open |
| `tests/features/orders/filters.spec.ts:346` | 02-ORD-FLT-17 | PRODUCT_DEFECT (known) | Failed in the run | BUG-042 (existing, run linked) | Open |
| `tests/features/orders/queues-grid.spec.ts:29` | 03-ORD-QUE-02 | PRODUCT_DEFECT (known) | Failed in the run | BUG-040 (existing, run linked) | Open |
| `tests/features/reports/execution.spec.ts:106` | 03-RPT-EXE-08 | PRODUCT_DEFECT (known) | Failed in the run | BUG-021 (existing, run linked) | Open |
| `tests/features/reports/execution.spec.ts:57` | 03-RPT-EXE-05 | PRODUCT_DEFECT (candidate) | Failed on the CD-17 behaviour | CD-17 recorded; no draft (held by QA) | Open |
| `tests/features/reports/execution.spec.ts:145` | 03-RPT-EXE-12 | PRODUCT_DEFECT (known) | Failed in the run | BUG-020 (existing, run linked) | Open |
| `tests/features/reports/execution.spec.ts:253` | 03-RPT-EXE-09 | PRODUCT_DEFECT (candidate) | Failed on the CD-18 behaviour | CD-18 recorded; no draft (held by QA) | Open |
| `tests/features/reports/execution.spec.ts:180` | 03-RPT-EXE-16 | PRODUCT_DEFECT (known) | Failed in the run | BUG-034 (existing, run linked) | Open |
| `tests/features/home-navigation/route-edge-cases.spec.ts:65` | 02-HOME-NAV-22 | PRODUCT_DEFECT (known) | Failed in the run | BUG-022 (existing, run linked) | Open |
| `tests/features/home-navigation/route-edge-cases.spec.ts:91` | 02-HOME-NAV-23 | PRODUCT_DEFECT (known) | Failed in the run | BUG-023 (existing, run linked) | Open |
| `tests/features/reports/document-access.spec.ts:14` | 03-RPT-EXE-17 | PRODUCT_DEFECT (known) | Failed in the run | BUG-033 (existing, run linked) | Open |
| `tests/features/super-user/data-isolation.spec.ts:24` | 03-SU-DET-10 | PRODUCT_DEFECT (known) | Failed in the run | BUG-037 (existing, run linked) | Open |
| `tests/features/super-user/modules-tab.spec.ts:52` | 04-SU-MOD-06 | PRODUCT_DEFECT (known) | Failed in the run | BUG-004 (existing, run linked) | Open |
| `tests/features/super-user/data-isolation.spec.ts:78` | 06-SU-ACC-08 | PRODUCT_DEFECT (known) | Failed in the run | BUG-036 (existing, run linked) | Open |
| `tests/features/super-user/data-isolation.spec.ts:45` | 06-SU-ACC-07 | PRODUCT_DEFECT (known) | Failed in the run | BUG-035 (existing, run linked) | Open |
| `tests/features/super-user/company-listing-errors.spec.ts:14` | 02-SU-LST-22 | PRODUCT_DEFECT (known) | Failed in the run | BUG-041 (existing, run linked) | Open |
| `tests/features/home-navigation/session-cookies.spec.ts:57` | 02-HOME-NAV-21 | PRODUCT_DEFECT (known) | Failed in the run | BUG-002 (existing, run linked) | Open |

**Flaky (passed on retry):** 02-HOME-NAV-14, 02-HOME-NAV-15, 10-INV-DPT-06, 10-INV-DPT-05, 16-INV-PPR-01, 02-INV-PRD-01, 04-RTL-MST-09, 02-ORD-FLT-12, 02-ORD-FLT-11, 03-SU-DET-01.
**Self-heal changes:** 02-ORD-FLT-08 only. **New bug drafts:** none. BUG-DRAFT-033 stays held.

## RUN-20270101T162230 — FAILED

| Field | Value |
|---|---|
| Started | 2027-01-01T16:22:30.718Z |
| Duration | 359.8s |
| Suite / grep | `/.*/` |
| Environment | qa |
| Passed / Failed / Flaky / Skipped / Did not run | 22 / 4 / 2 / 0 / 0 |

**Failures** (pending triage):

- [x] `tests/features/orders/filters.spec.ts:323` — chromium › features\orders\filters.spec.ts › Group 02 - Filters and search › 02-ORD-FLT-16: Double-click Search and Search All Tabs (chromium) [02-ORD-FLT-16]
- [x] `tests/features/orders/filters.spec.ts:410` — chromium › features\orders\filters.spec.ts › Group 02 - Filters and search › Cake & Wedding Cottage › 02-ORD-FLT-18: A "<" character in a filter does not cause a server error (chromium) [02-ORD-FLT-18]
- [x] `tests/features/orders/filters.spec.ts:348` — chromium › features\orders\filters.spec.ts › Group 02 - Filters and search › 02-ORD-FLT-17: Filters and tabs are keyboard-operable and labelled (chromium) [02-ORD-FLT-17]
- [x] `tests/features/orders/queues-grid.spec.ts:29` — chromium › features\orders\queues-grid.spec.ts › Orders queues and grid › 03-ORD-QUE-02: Switch between queue tabs (chromium) [03-ORD-QUE-02]

**Flaky** (passed on retry):

- `tests/features/orders/filters.spec.ts:226` — chromium › features\orders\filters.spec.ts › Group 02 - Filters and search › 02-ORD-FLT-12: Script text in text filters
- `tests/features/orders/filters.spec.ts:96` — chromium › features\orders\filters.spec.ts › Group 02 - Filters and search › 02-ORD-FLT-08: Search by Order Number, Customer and Item Code

### Triage — RUN-20270101T162230 (2027-01-01)

Scope: `tests/features/orders`, `--project chromium --no-deps`, no write flags (state-changing tests excluded), run for the
Quote audit. Result: 22 passed, 4 failed, 2 flaky.

| Test | TC-ID | Classification | Evidence | Action taken | Result |
|---|---|---|---|---|---|
| `tests/features/orders/filters.spec.ts:323` | 02-ORD-FLT-16 | PRODUCT_DEFECT (known) | Failed in the run | BUG-018 (existing, run linked) | Open |
| `tests/features/orders/filters.spec.ts:410` | 02-ORD-FLT-18 | PRODUCT_DEFECT (known) | Failed in the run | BUG-032 (existing, run linked) | Open |
| `tests/features/orders/filters.spec.ts:348` | 02-ORD-FLT-17 | PRODUCT_DEFECT (known) | Failed in the run | BUG-042 (existing, run linked) | Open |
| `tests/features/orders/queues-grid.spec.ts:29` | 03-ORD-QUE-02 | PRODUCT_DEFECT (known) | Failed in the run | BUG-040 (existing, run linked) | Open |

**Flaky (passed on retry):** 02-ORD-FLT-08 (Item Code search returned "Unexpected error occurred while searching for
orders": CD-7), 02-ORD-FLT-12 (loading overlay still shown at the 60 s test timeout: timing).
**Self-heal changes:** none. **New bug drafts from this run:** none. BUG-DRAFT-050 comes from exploration; BUG-DRAFT-033 stays held.

## RUN-20270101T163549 — FAILED

| Field | Value |
|---|---|
| Started | 2027-01-01T16:35:49.249Z |
| Duration | 545.5s |
| Suite / grep | `/.*/` |
| Environment | qa |
| Passed / Failed / Flaky / Skipped / Did not run | 27 / 7 / 1 / 0 / 0 |

**Failures** (pending triage):

- [x] `tests/features/orders/filters.spec.ts:226` — chromium › features\orders\filters.spec.ts › Group 02 - Filters and search › 02-ORD-FLT-12: Script text in text filters (chromium) [02-ORD-FLT-12]
- [x] `tests/features/orders/filters.spec.ts:140` — chromium › features\orders\filters.spec.ts › Group 02 - Filters and search › 02-ORD-FLT-09: Search for a non-existing order (chromium) [02-ORD-FLT-09]
- [x] `tests/features/orders/filters.spec.ts:323` — chromium › features\orders\filters.spec.ts › Group 02 - Filters and search › 02-ORD-FLT-16: Double-click Search and Search All Tabs (chromium) [02-ORD-FLT-16]
- [x] `tests/features/orders/filters.spec.ts:410` — chromium › features\orders\filters.spec.ts › Group 02 - Filters and search › Cake & Wedding Cottage › 02-ORD-FLT-18: A "<" character in a filter does not cause a server error (chromium) [02-ORD-FLT-18]
- [x] `tests/features/orders/filters.spec.ts:348` — chromium › features\orders\filters.spec.ts › Group 02 - Filters and search › 02-ORD-FLT-17: Filters and tabs are keyboard-operable and labelled (chromium) [02-ORD-FLT-17]
- [x] `tests/features/orders/queues-grid.spec.ts:29` — chromium › features\orders\queues-grid.spec.ts › Orders queues and grid › 03-ORD-QUE-02: Switch between queue tabs (chromium) [03-ORD-QUE-02]
- [x] `tests/features/orders/quotes.spec.ts:188` — chromium › features\orders\quotes.spec.ts › Quotes › Evolve › 06-ORD-QTE-08: Emailing a quote does not call it an invoice (chromium) [06-ORD-QTE-08]

**Flaky** (passed on retry):

- `tests/features/orders/order-editor.spec.ts:362` — chromium › features\orders\order-editor.spec.ts › Group 01 - Order editor › 01-ORD-ADD-17: An unknown order or customer ID shows no data

### Triage — RUN-20270101T163549 (2027-01-01)

Scope: `tests/features/orders` including the new `quotes.spec.ts`, `--project chromium --no-deps`, no write flags.
Result: 27 passed, 7 failed, 1 flaky, 0 skipped. Before it, the seven Quote specs alone gave 6 passed, 1 failed
(06-ORD-QTE-08).

| Test | TC-ID | Classification | Evidence | Action taken | Result |
|---|---|---|---|---|---|
| `tests/features/orders/filters.spec.ts:226` | 02-ORD-FLT-12 | FLAKY_TIMING | Orders page load exceeded 30 s; re-run 3/3 passed | None | Passed on re-run |
| `tests/features/orders/filters.spec.ts:140` | 02-ORD-FLT-09 | PRODUCT_DEFECT (candidate) / timing | Item Code search gave no answer in 60 s; re-run 3/3 passed | CD-7 (intermittent); no draft | Open |
| `tests/features/orders/filters.spec.ts:323` | 02-ORD-FLT-16 | PRODUCT_DEFECT (known) | Failed in the run | BUG-018 (existing, run linked) | Open |
| `tests/features/orders/filters.spec.ts:410` | 02-ORD-FLT-18 | PRODUCT_DEFECT (known) | Failed in the run | BUG-032 (existing, run linked) | Open |
| `tests/features/orders/filters.spec.ts:348` | 02-ORD-FLT-17 | PRODUCT_DEFECT (known) | Failed in the run | BUG-042 (existing, run linked) | Open |
| `tests/features/orders/queues-grid.spec.ts:29` | 03-ORD-QUE-02 | PRODUCT_DEFECT (known) | Failed in the run | BUG-040 (existing, run linked) | Open |
| `tests/features/orders/quotes.spec.ts:188` | 06-ORD-QTE-08 | PRODUCT_DEFECT (draft) | Subject, message and attachment say "Invoice" | BUG-DRAFT-050 (linked, not promoted) | Open |

**Flaky (passed on retry):** 01-ORD-ADD-17 (timing).
**Self-heal changes:** none. **New bug drafts:** none. BUG-DRAFT-033 and BUG-DRAFT-050 stay held.

### Bug promotion — BUG-048 (2027-01-01)

`BUG-DRAFT-050` promoted to `qa/bugs/verified/06-ORD-QTE-08__BUG-048-ord-quote-email/BUG-048.md` (S3, 95%), approved by
S M Tasnimul Hasan. Re-run of 06-ORD-QTE-08 failed 3/3 with the invoice wording; the steps were walked as written for
quote 2007 on Evolve (read-only, dialog cancelled, nothing sent). The video is still named `video.mp4`.
BUG-DRAFT-033 stays held.

## RUN-20270101T170859 — FAILED

| Field | Value |
|---|---|
| Started | 2027-01-01T17:08:59.222Z |
| Duration | 279.7s |
| Suite / grep | `/.*/` |
| Environment | qa |
| Passed / Failed / Flaky / Skipped / Did not run | 29 / 5 / 1 / 0 / 0 |

**Failures** (pending triage):

- [x] `tests/features/orders/filters.spec.ts:323` — chromium › features\orders\filters.spec.ts › Group 02 - Filters and search › 02-ORD-FLT-16: Double-click Search and Search All Tabs (chromium) [02-ORD-FLT-16]
- [x] `tests/features/orders/filters.spec.ts:410` — chromium › features\orders\filters.spec.ts › Group 02 - Filters and search › Cake & Wedding Cottage › 02-ORD-FLT-18: A "<" character in a filter does not cause a server error (chromium) [02-ORD-FLT-18]
- [x] `tests/features/orders/filters.spec.ts:348` — chromium › features\orders\filters.spec.ts › Group 02 - Filters and search › 02-ORD-FLT-17: Filters and tabs are keyboard-operable and labelled (chromium) [02-ORD-FLT-17]
- [x] `tests/features/orders/queues-grid.spec.ts:29` — chromium › features\orders\queues-grid.spec.ts › Orders queues and grid › 03-ORD-QUE-02: Switch between queue tabs (chromium) [03-ORD-QUE-02]
- [x] `tests/features/orders/quotes.spec.ts:188` — chromium › features\orders\quotes.spec.ts › Quotes › Evolve › 06-ORD-QTE-08: Emailing a quote does not call it an invoice (chromium) [06-ORD-QTE-08]

**Flaky** (passed on retry):

- `tests/features/orders/filters.spec.ts:185` — chromium › features\orders\filters.spec.ts › Group 02 - Filters and search › 02-ORD-FLT-11: Amount boundaries

### Triage — RUN-20270101T170859 (2027-01-01)

Scope: `tests/features/orders`, `--project chromium --no-deps`, no write flags (Return review). 29 passed, 5 failed,
1 flaky, 0 skipped. No Return test case has an automated read-only spec yet.

| Test | TC-ID | Classification | Evidence | Action taken | Result |
|---|---|---|---|---|---|
| `tests/features/orders/filters.spec.ts:323` | 02-ORD-FLT-16 | PRODUCT_DEFECT (known) | 2 SearchOrders requests for a double-click | BUG-018 (run linked) | Open |
| `tests/features/orders/filters.spec.ts:410` | 02-ORD-FLT-18 | PRODUCT_DEFECT (known) | "Unexpected error occurred while searching for orders" | BUG-032 (run linked) | Open |
| `tests/features/orders/filters.spec.ts:348` | 02-ORD-FLT-17 | PRODUCT_DEFECT (known) | Date Created filter has no accessible label | BUG-042 (run linked) | Open |
| `tests/features/orders/queues-grid.spec.ts:29` | 03-ORD-QUE-02 | PRODUCT_DEFECT (known) | "Deleted (73)" says the queue is empty | BUG-040 (run linked) | Open |
| `tests/features/orders/quotes.spec.ts:188` | 06-ORD-QTE-08 | PRODUCT_DEFECT (known) | Email subject "Report of Invoice No. 2007" | BUG-048 (report not edited, by request) | Open |
| `tests/features/orders/filters.spec.ts:185` | 02-ORD-FLT-11 | FLAKY_TIMING | Date Created filter stayed hidden after Show All Columns; passed on retry | None | Passed on retry |

**Self-heal changes:** none. **New bug drafts:** none. BUG-DRAFT-033 stays held.

## RUN-20270101T172039 — FAILED

| Field | Value |
|---|---|
| Started | 2027-01-01T17:20:39.552Z |
| Duration | 443.9s |
| Suite / grep | `/.*/` |
| Environment | qa |
| Passed / Failed / Flaky / Skipped / Did not run | 31 / 5 / 2 / 0 / 0 |

**Failures** (pending triage):

- [x] `tests/features/orders/filters.spec.ts:323` — chromium › features\orders\filters.spec.ts › Group 02 - Filters and search › 02-ORD-FLT-16: Double-click Search and Search All Tabs (chromium) [02-ORD-FLT-16]
- [x] `tests/features/orders/filters.spec.ts:348` — chromium › features\orders\filters.spec.ts › Group 02 - Filters and search › 02-ORD-FLT-17: Filters and tabs are keyboard-operable and labelled (chromium) [02-ORD-FLT-17]
- [x] `tests/features/orders/filters.spec.ts:410` — chromium › features\orders\filters.spec.ts › Group 02 - Filters and search › Cake & Wedding Cottage › 02-ORD-FLT-18: A "<" character in a filter does not cause a server error (chromium) [02-ORD-FLT-18]
- [x] `tests/features/orders/queues-grid.spec.ts:29` — chromium › features\orders\queues-grid.spec.ts › Orders queues and grid › 03-ORD-QUE-02: Switch between queue tabs (chromium) [03-ORD-QUE-02]
- [x] `tests/features/orders/quotes.spec.ts:188` — chromium › features\orders\quotes.spec.ts › Quotes › Evolve › 06-ORD-QTE-08: Emailing a quote does not call it an invoice (chromium) [06-ORD-QTE-08]

**Flaky** (passed on retry):

- `tests/features/orders/filters.spec.ts:165` — chromium › features\orders\filters.spec.ts › Group 02 - Filters and search › 02-ORD-FLT-10: Non-numeric text in Total
- `tests/features/orders/filters.spec.ts:140` — chromium › features\orders\filters.spec.ts › Group 02 - Filters and search › 02-ORD-FLT-09: Search for a non-existing order

### Triage — RUN-20270101T172039 (2027-01-01)

Scope: `tests/features/orders` including the new `returns.spec.ts`, `--project chromium --no-deps`, no write flags.
31 passed, 5 failed, 2 flaky, 0 skipped. 07-ORD-RET-01, -03 and -04 passed (verify-run before it: 9/9).

| Test | TC-ID | Classification | Evidence | Action taken | Result |
|---|---|---|---|---|---|
| `tests/features/orders/filters.spec.ts:323` | 02-ORD-FLT-16 | PRODUCT_DEFECT (known) | 2 SearchOrders requests for a double-click | BUG-018 (run linked) | Open |
| `tests/features/orders/filters.spec.ts:410` | 02-ORD-FLT-18 | PRODUCT_DEFECT (known) | "Unexpected error occurred while searching for orders" | BUG-032 (run linked) | Open |
| `tests/features/orders/filters.spec.ts:348` | 02-ORD-FLT-17 | PRODUCT_DEFECT (known) | Date Created filter has no accessible label | BUG-042 (run linked) | Open |
| `tests/features/orders/queues-grid.spec.ts:29` | 03-ORD-QUE-02 | PRODUCT_DEFECT (known) | "Deleted (73)" says the queue is empty | BUG-040 (run linked) | Open |
| `tests/features/orders/quotes.spec.ts:188` | 06-ORD-QTE-08 | PRODUCT_DEFECT (known) | Email subject "Report of Invoice No. 2007" | BUG-048 (report not edited, by request) | Open |
| `tests/features/orders/filters.spec.ts:140` | 02-ORD-FLT-09 | PRODUCT_DEFECT (candidate) / timing | Item Code search answered with an error; passed on retry | CD-7; no draft | Passed on retry |
| `tests/features/orders/filters.spec.ts:165` | 02-ORD-FLT-10 | FLAKY_TIMING | Loading spinner still shown at the 60 s test timeout; passed on retry | None | Passed on retry |

**Self-heal changes:** none. **New bug drafts:** none. BUG-DRAFT-033 stays held.
