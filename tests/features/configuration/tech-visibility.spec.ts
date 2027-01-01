import { test, expect, useRole } from '../../../src/fixtures/test';
import type { ConfigurationPage } from '../../../src/pages/configuration.page';
import { ProductImportPage } from '../../../src/pages/product-import.page';
import { R2RCopyProductsPage } from '../../../src/pages/r2r-copy-products.page';
import { RestrictedRoutePage } from '../../../src/pages/restricted-route.page';
import { TechUserOptionsPage } from '../../../src/pages/tech-user-options.page';
import { UsersPage } from '../../../src/pages/users.page';
import {
  LINKS,
  OTHER_TECH_IMPORT_ROUTES,
  PRODUCT_CONTROL_LINKS_NON_TECH,
  ROUTES,
  SECTIONS,
  linkTexts,
} from './configuration.data';

const USER_CONFIGURATION_TILE = 'User Configuration';

/**
 * qa/test-cases/configuration.test-cases.md — Group 11 - Tech versus Non-Tech visibility.
 * Signed in as the CWC Non-Tech User; read-only. Not automated ("Clarification needed"):
 * 11-CFG-VIS-01 (Q-CFG-006), 11-CFG-VIS-07 (Q-CFG-006, owned by RBAC).
 */
test.describe(
  'Group 11 - Tech versus Non-Tech visibility',
  { tag: ['@regression', '@cfg'] },
  () => {
    test.use(useRole('non_tech_user'));

    /** The session is still valid: Configuration opens normally after a denied page. */
    const expectSessionValid = async (configurationPage: ConfigurationPage): Promise<void> => {
      await configurationPage.goto();
      await expect(configurationPage.heading).toBeVisible();
    };

    test(
      '11-CFG-VIS-02: Non-Tech User does not see R2R Copy Products',
      { annotation: { type: 'tc', description: '11-CFG-VIS-02' } },
      async ({ configurationPage }) => {
        await configurationPage.goto();
        await configurationPage.sidebar.expand(SECTIONS.product);
        await expect(configurationPage.sidebar.links).toHaveText(
          linkTexts(PRODUCT_CONTROL_LINKS_NON_TECH),
        );
        await expect(configurationPage.sidebar.link(LINKS.r2r)).toHaveCount(0);
      },
    );

    test(
      '11-CFG-VIS-03: Tech-only route TechUserOptions is denied',
      { tag: ['@smoke'], annotation: { type: 'tc', description: '11-CFG-VIS-03' } },
      async ({ page, configurationPage }) => {
        const route = new RestrictedRoutePage(page, new TechUserOptionsPage(page).path);
        await route.goto();
        await expect(route.notValidForUser).toBeVisible();
        await expect(route.formControls).toHaveCount(0);
        for (const tab of TechUserOptionsPage.TABS)
          await expect(route.tab(tab), tab).toHaveCount(0);
        await expectSessionValid(configurationPage);
      },
    );

    test(
      '11-CFG-VIS-04: Tech-only route ProductImport is denied',
      { annotation: { type: 'tc', description: '11-CFG-VIS-04' } },
      async ({ page }) => {
        const productImport = new ProductImportPage(page);
        const route = new RestrictedRoutePage(page, productImport.path);
        await route.goto();
        await expect(route.notValidForUser).toBeVisible();
        await expect(productImport.firstPassButton).toHaveCount(0);
        await expect(productImport.secondPassButton).toHaveCount(0);
        await expect(productImport.importLocalFileButton).toHaveCount(0);
      },
    );

    test(
      '11-CFG-VIS-05: R2R Copy Products route is denied',
      { annotation: { type: 'tc', description: '11-CFG-VIS-05' } },
      async ({ page }) => {
        const r2r = new R2RCopyProductsPage(page);
        const route = new RestrictedRoutePage(page, r2r.path);
        await route.goto();
        await expect(route.notValidForUser).toBeVisible();
        await expect(r2r.selectRetailerLabel).toHaveCount(0);
        await expect(r2r.retailerSelect).toHaveCount(0);
        for (const tab of R2RCopyProductsPage.TABS) await expect(r2r.tab(tab), tab).toHaveCount(0);
      },
    );

    test(
      '11-CFG-VIS-06: Non-Tech User can still use Configuration navigation',
      { annotation: { type: 'tc', description: '11-CFG-VIS-06' } },
      async ({ page, configurationPage, homePage, usersPage }) => {
        // Start on a denied page so the check covers "after the denied pages".
        const denied = new RestrictedRoutePage(page, new TechUserOptionsPage(page).path);
        await denied.goto();
        await expect(denied.notValidForUser).toBeVisible();

        // Navbar Configuration → Configuration opens.
        await denied.navbar.goTo('Configuration');
        await configurationPage.expectLoaded();

        // Home tile User Configuration → `/Configuration/Employees`.
        await configurationPage.navbar.goTo('Home');
        await homePage.expectLoaded();
        await homePage.openTile(USER_CONFIGURATION_TILE);
        await expect(page).toHaveURL(new RegExp(ROUTES.users));
        await usersPage.expectLoaded();
        await expect(page).toHaveTitle(UsersPage.TITLE);
      },
    );

    test(
      '11-CFG-VIS-08: Other Tech Control import routes are denied',
      { annotation: { type: 'tc', description: '11-CFG-VIS-08' } },
      async ({ page, configurationPage }) => {
        for (const path of OTHER_TECH_IMPORT_ROUTES) {
          const route = new RestrictedRoutePage(page, path);
          await route.goto();
          await expect(route.notValidForUser, path).toBeVisible();
          await expect(route.formControls, path).toHaveCount(0);
          await expect(route.importControls(), path).toHaveCount(0);
        }
        await expectSessionValid(configurationPage);
      },
    );

    test(
      '11-CFG-VIS-09: Non-Tech User cannot read Tech User Config Options data',
      { annotation: { type: 'tc', description: '11-CFG-VIS-09' } },
      async ({ page, configurationPage, techUserOptionsPage }) => {
        // Step 1: the page is refused.
        const route = new RestrictedRoutePage(page, techUserOptionsPage.path);
        await route.goto();
        await expect(route.notValidForUser).toBeVisible();

        // Step 2: the page's settings request is refused too (known defect BUG-DRAFT-026).
        const options = await techUserOptionsPage.requestOptions();
        expect.soft(options.success, 'The settings request must be refused').toBe(false);
        expect.soft(options.entity, 'No settings values may be returned').toBeNull();
        // The refusal is not just an expired session.
        await expectSessionValid(configurationPage);
      },
    );

    test(
      '11-CFG-VIS-10: Non-Tech User keeps the product configuration pages',
      { tag: ['@rbac'], annotation: { type: 'tc', description: '11-CFG-VIS-10' } },
      async ({ configurationPage, productConfigurationPage, markupsPage, discountPricingPage }) => {
        const pages = [
          { link: LINKS.productConfigOptions, target: productConfigurationPage },
          { link: LINKS.markups, target: markupsPage },
          { link: LINKS.discountPricing, target: discountPricingPage },
        ];

        // Step 1: the three links are listed, R2R Copy Products is not.
        await configurationPage.goto();
        await configurationPage.sidebar.expand(SECTIONS.product);
        for (const { link } of pages) {
          await expect(configurationPage.sidebar.link(link), link).toBeVisible();
        }
        await expect(configurationPage.sidebar.link(LINKS.r2r)).toHaveCount(0);

        // Step 2: each page opens with its heading.
        for (const { link, target } of pages) {
          await test.step(`open "${link}"`, async () => {
            await configurationPage.goto();
            await configurationPage.openLink(SECTIONS.product, link);
            await target.expectLoaded();
            await expect(target.heading).toBeVisible();
          });
        }
      },
    );
  },
);
