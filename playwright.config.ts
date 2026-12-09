import { defineConfig, devices } from '@playwright/test';
import { env } from './src/config/env';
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
 */
export default defineConfig({
  testDir: './tests',
  outputDir: './test-results',
  fullyParallel: true,
  forbidOnly: env.isCI,
  retries: env.isCI ? 2 : 1,
  workers: env.workers ?? (env.isCI ? 2 : undefined),
  timeout: 60_000,
  expect: { timeout: 10_000 },

  reporter: [
    ['list'],
    ['html', { open: 'never', outputFolder: 'playwright-report' }],
    ['json', { outputFile: 'test-results/results.json' }],
    ['./src/reporters/execution-log.reporter.ts'],
    ...(env.isCI ? ([['github']] as const) : []),
  ],

  use: {
    baseURL: env.baseUrl,
    headless: env.headless,
    actionTimeout: env.actionTimeout,
    navigationTimeout: env.navigationTimeout,
    testIdAttribute: 'data-testid',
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
      name: 'chromium',
      use: { ...devices['Desktop Chrome'], storageState: storageStateFor(defaultRole()) },
      dependencies: ['setup'],
      grepInvert: /@mobile-only/,
    },
    {
      name: 'mobile',
      use: { ...devices['Pixel 7'], storageState: storageStateFor(defaultRole()) },
      dependencies: ['setup'],
      grep: /@mobile/,
    },
  ],
});
