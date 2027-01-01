import { defineConfig, devices } from '@playwright/test';
import { allowCwcWrites, allowHoustonMutation, env } from './src/config/env';
import { defaultRole, storageStateFor } from './src/config/roles';

/**
 * Playwright configuration.
 *
 * Projects:
 *   setup    — logs in every role from TEST_ROLES once (tests/auth/auth.setup.ts)
 *   chromium — main desktop suite, reuses the DEFAULT_ROLE session
 *   mobile   — responsive checks; only runs tests tagged @mobile
 *
 * Suites are grouped with tags: @smoke, @regression, @<feature>.
 *   npm run test:smoke            → --grep @smoke
 *   npm run test:feature -- @cart → --grep @cart
 *
 * Two-phase runs (automation-plan §1.4, QA decision 2026-12-10): `npm test` and friends call
 * scripts/run-suite.mjs, which runs the parallel projects first (QA_RUN_PHASE=parallel) and then
 * the state-changing `serial-state` project (QA_RUN_PHASE=serial), even when phase 1 failed.
 * Each phase keeps its own HTML report / JSON / artifacts folder, so phase 2 never wipes phase 1.
 * A bare `npx playwright test` leaves `serial-state` out (it would overlap the parallel suite);
 * name it explicitly (`--project serial-state`) to run cascade tests on their own.
 *
 * State-changing tests are EXCLUDED unless their flag is set in the shell or CI job for that run:
 *   @houston-mutation, @cascade → ALLOW_HOUSTON_MUTATION=1
 *   @writes-cwc                 → ALLOW_CWC_WRITES=1
 * A test carrying tags of both kinds needs both. When allowed they run in `serial-state` only. The gate
 * applies to every way of starting Playwright (run-suite, verify-run, UI mode, a bare CLI call).
 */
const phase = process.env.QA_RUN_PHASE; // 'parallel' | 'serial' | undefined
// Workers reload this config without the CLI args, so the "--project serial-state" decision is
// stored in an env var (inherited by workers) to keep the project list identical everywhere.
if (phase !== 'parallel' && process.argv.some((a) => a.includes('serial-state')))
  process.env.QA_INCLUDE_SERIAL = '1';
const includeSerial = phase === 'serial' || process.env.QA_INCLUDE_SERIAL === '1';
const includeParallel = phase !== 'serial';
const phaseSuffix = phase === 'serial' ? '/serial-state' : '';
const STATE_CHANGING = /@houston-mutation|@writes-cwc|@cascade/;
const mutationGate = [
  ...(allowHoustonMutation ? [] : [/@houston-mutation|@cascade/]),
  ...(allowCwcWrites ? [] : [/@writes-cwc/]),
];

export default defineConfig({
  testDir: './tests',
  outputDir: `./test-results${phaseSuffix}`,
  fullyParallel: true,
  forbidOnly: env.isCI,
  retries: env.isCI ? 2 : 1,
  workers: env.workers ?? (env.isCI ? 2 : undefined),
  timeout: 60_000,
  expect: { timeout: 10_000 },

  reporter: [
    ['list'],
    ['html', { open: 'never', outputFolder: `playwright-report${phaseSuffix}` }],
    ['json', { outputFile: `test-results${phaseSuffix}/results.json` }],
    ['./src/reporters/execution-log.reporter.ts'],
    ...(env.isCI ? ([['github']] as const) : []),
  ],

  use: {
    baseURL: env.baseUrl,
    headless: env.headless,
    actionTimeout: env.actionTimeout,
    navigationTimeout: env.navigationTimeout,
    testIdAttribute: 'data-testid',
    // QA environment serves an expired/self-signed TLS certificate (preflight: CERT_HAS_EXPIRED).
    ignoreHTTPSErrors: true,
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
    // Videos are converted to JIRA-friendly .mp4 by scripts/convert-videos.mjs
    video: 'retain-on-failure',
  },

  projects: [
    {
      name: 'setup',
      testMatch: /auth\.setup\.ts/,
    },
    {
      // QA environment prerequisites (automation-plan §2.4, TC group 07-SU-SET): idempotent, never restored.
      name: 'qa-setup',
      testMatch: /qa-setup\.setup\.ts/,
      use: { ...devices['Desktop Chrome'] },
      dependencies: ['setup'],
    },
    ...(includeParallel
      ? [
          {
            name: 'chromium',
            use: { ...devices['Desktop Chrome'], storageState: storageStateFor(defaultRole()) },
            dependencies: ['qa-setup'],
            grepInvert: [/@mobile-only|@retailer-switch/, STATE_CHANGING],
          },
        ]
      : []),
    ...(includeSerial
      ? [
          {
            // Tests that change shared server state (module enablement, retailer context) — one at a
            // time. Depends only on qa-setup, so a failure in the parallel suite no longer blocks it;
            // scripts/run-suite.mjs runs it as a second step after the parallel suite (§1.4).
            name: 'serial-state',
            use: { ...devices['Desktop Chrome'], storageState: storageStateFor(defaultRole()) },
            dependencies: ['qa-setup'],
            grep: [STATE_CHANGING, /@retailer-switch/],
            grepInvert: [/@mobile-only/, ...mutationGate],
            fullyParallel: false,
            workers: 1,
          },
        ]
      : []),
    ...(includeParallel
      ? [
          {
            name: 'mobile',
            use: { ...devices['Pixel 7'], storageState: storageStateFor(defaultRole()) },
            dependencies: ['setup'],
            grep: /@mobile/,
            grepInvert: mutationGate,
          },
        ]
      : []),
  ],
});
