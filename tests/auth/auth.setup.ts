import fs from 'node:fs';
import { test as setup, expect, type Browser } from '@playwright/test';
import { env } from '../../src/config/env';
import { AUTH_DIR, allRoles } from '../../src/config/roles';
import { LoginPage } from '../../src/pages/login.page';
import { blockMiniProfiler } from '../../src/fixtures/network';

/**
 * Authentication setup — runs once before the suite (project "setup").
 * Logs in every role from TEST_ROLES and saves the session to .auth/<role>.json.
 * A saved session is reused only if it is younger than AUTH_MAX_AGE_MINUTES (default 60), was
 * created for the current BASE_URL, AND still opens POST_LOGIN_PATH without bouncing to the login
 * form (catches sessions the server expired or revoked early).
 *
 *   npm run auth         → refresh missing / expired role sessions
 *   npm run auth:force   → log every role in again (works in PowerShell, cmd and bash)
 */
const MAX_AGE_MS = Number(env.get('AUTH_MAX_AGE_MINUTES', '60')) * 60_000;

fs.mkdirSync(AUTH_DIR, { recursive: true });

/** A saved session is reusable only if it is recent AND was created for the current BASE_URL. */
function isReusable(storagePath: string): boolean {
  if (!fs.existsSync(storagePath)) return false;
  if (Date.now() - fs.statSync(storagePath).mtimeMs >= MAX_AGE_MS) return false;
  try {
    const state = JSON.parse(fs.readFileSync(storagePath, 'utf8')) as {
      cookies?: { domain: string }[];
      origins?: { origin: string }[];
    };
    const host = new URL(env.baseUrl).hostname;
    const domains = [
      ...(state.cookies ?? []).map((c) => c.domain.replace(/^\./, '')),
      ...(state.origins ?? []).map((o) => new URL(o.origin).hostname),
    ];
    return domains.some((d) => host === d || host.endsWith(`.${d}`));
  } catch {
    return false;
  }
}

/** Opens POST_LOGIN_PATH with the saved session; false if the app shows the login form instead. */
async function sessionStillValid(browser: Browser, storagePath: string): Promise<boolean> {
  // browser.newContext() does not inherit `use` options from playwright.config.ts — set them explicitly.
  const context = await browser.newContext({
    storageState: storagePath,
    baseURL: env.baseUrl,
    ignoreHTTPSErrors: true,
  });
  try {
    const probe = await context.newPage();
    await probe.goto(env.postLoginPath);
    if (new URL(probe.url()).pathname.endsWith(env.loginPath)) return false;
    // SPAs often redirect to the login form after load — give them a moment to do so.
    const loginFormShown = await new LoginPage(probe).passwordInput
      .waitFor({ state: 'visible', timeout: 2_500 })
      .then(
        () => true,
        () => false,
      );
    return !loginFormShown;
  } catch {
    return false;
  } finally {
    await context.close();
  }
}

async function canReuse(browser: Browser, storagePath: string): Promise<boolean> {
  if (process.env.FORCE_AUTH) return false;
  if (!isReusable(storagePath)) return false;
  return sessionStillValid(browser, storagePath);
}

for (const role of allRoles()) {
  setup(`authenticate as ${role.name}`, async ({ page, browser }) => {
    const reusable = await canReuse(browser, role.storageStatePath);
    // Session reuse: skipping a role whose saved session is still valid is intentional here.
    // eslint-disable-next-line playwright/no-skipped-test
    setup.skip(reusable, `Reusing saved session for "${role.name}"`);

    // The MiniProfiler panel intercepts clicks (e.g. Select a Company → Select).
    await blockMiniProfiler(page.context());

    const loginPage = new LoginPage(page);
    await loginPage.goto();
    // signIn() also completes /Account/SelectRetailer ("Select a Company") when the app asks for it.
    const result = await loginPage.signIn(role);

    // eslint-disable-next-line playwright/no-conditional-in-test -- per-role outcome of the login (B7)
    if (result === 'company-inactive') {
      // Plan B7: sub-retailers stay inactive until the Master Retailer enables them (01-RTL-ENA-01).
      // Do not fail the whole run; tests that need this role fail on their own missing session.
      setup.info().annotations.push({
        type: 'company-inactive',
        description: `${role.name}: "Your company's account is inactive." — no session saved`,
      });
      // eslint-disable-next-line playwright/no-skipped-test
      setup.skip(true, `Company of "${role.name}" is inactive (automation-plan B7)`);
      return;
    }

    // Login succeeded once we leave the login route and the password field is gone.
    await expect(page).not.toHaveURL(new RegExp(`${env.loginPath}$`));
    await expect(loginPage.passwordInput).toBeHidden();

    await page.context().storageState({ path: role.storageStatePath });
  });
}
