import { test as base, type Browser, type Page } from '@playwright/test';
import { storageStateFor } from '../config/roles';
import { LoginPage } from '../pages/login.page';

/**
 * Custom test fixtures — import `test` and `expect` from HERE in every spec:
 *
 *   import { test, expect } from '@fixtures/test';
 *
 * Adds:
 *   - page objects (loginPage, ...)  → register new pages in `PageFixtures`
 *   - asRole('admin')                → a new, already-logged-in Page for that role
 *
 * To run a whole spec file as a role:   test.use(useRole('admin'));
 * To run a spec logged out:             test.use(useAnonymous());
 */
type PageFixtures = {
  loginPage: LoginPage;
  // <generated-page-fixtures> — write-automation skill adds new page fixtures here
};

type RoleFixtures = {
  asRole: (role: string) => Promise<Page>;
};

async function newRolePage(browser: Browser, role: string): Promise<Page> {
  const context = await browser.newContext({ storageState: storageStateFor(role) });
  return context.newPage();
}

export const test = base.extend<PageFixtures & RoleFixtures>({
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },
  // <generated-page-fixture-impl>

  asRole: async ({ browser }, use) => {
    const opened: Page[] = [];
    await use(async (role: string) => {
      const rolePage = await newRolePage(browser, role);
      opened.push(rolePage);
      return rolePage;
    });
    await Promise.all(opened.map((p) => p.context().close()));
  },
});

export { expect } from '@playwright/test';

/** Run all tests in a file/describe as the given role (reuses saved session). */
export const useRole = (role: string) => ({ storageState: storageStateFor(role) });

/** Run all tests in a file/describe logged out. */
export const useAnonymous = () => ({ storageState: { cookies: [], origins: [] } });
