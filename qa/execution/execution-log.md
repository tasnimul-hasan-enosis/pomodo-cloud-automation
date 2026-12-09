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
