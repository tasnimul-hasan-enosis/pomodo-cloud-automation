import { test, expect, useRole } from '../../../src/fixtures/test';
import { ConfigurationPage } from '../../../src/pages/configuration.page';
import { RestrictedRoutePage } from '../../../src/pages/restricted-route.page';
import {
  CONFIGURATION_SECTIONS_NON_TECH,
  CONFIGURATION_SECTIONS_TECH,
  IMPORT_PAGES,
  PRODUCT_SECTION,
  R2R_LINK,
  TECH_USER_OPTIONS_TABS,
} from './rbac.data';

/**
 * qa/test-cases/rbac-cascade.test-cases.md — Group 02 - Tech vs Non-Tech Configuration.
 * Read-only: pages are opened, no import or copy is started.
 */
test.describe(
  'Group 02 - Tech vs Non-Tech Configuration',
  { tag: ['@regression', '@rbac'] },
  () => {
    test.describe('Tech User', () => {
      test.use(useRole('tech_user'));

      test(
        '02-RBAC-CFG-01: Tech User Configuration shows 9 sections including Tech Control',
        { tag: ['@smoke'], annotation: { type: 'tc', description: '02-RBAC-CFG-01' } },
        async ({ configurationPage }) => {
          // Step 1: nine sections incl. Tech Control; R2R Copy Products (a Product & Inventory Control link).
          await configurationPage.goto();
          expect(await configurationPage.sidebar.sectionNames()).toEqual([
            ...CONFIGURATION_SECTIONS_TECH,
          ]);
          await configurationPage.sidebar.expand(PRODUCT_SECTION);
          await expect(configurationPage.sidebar.link(R2R_LINK)).toBeVisible();

          // Step 2: Tech Control links.
          await configurationPage.sidebar.expand(ConfigurationPage.TECH_CONTROL_SECTION);
          for (const link of ConfigurationPage.TECH_CONTROL_LINKS) {
            await expect(configurationPage.sidebar.link(link), link).toBeVisible();
          }
        },
      );
    });

    test.describe('Tech User: pages', () => {
      test.use(useRole('tech_user'));

      test(
        '02-RBAC-CFG-03: Tech User opens every Tech Control page and R2R Copy Products',
        { annotation: { type: 'tc', description: '02-RBAC-CFG-03' } },
        async ({ page, configurationPage, productImportPage, r2rCopyProductsPage }) => {
          test.setTimeout(240_000);
          const tech = ConfigurationPage.TECH_CONTROL_SECTION;
          const route = new RestrictedRoutePage(page, '/Configuration/TechUserOptions');
          const open = async (section: string, link: string): Promise<void> => {
            await configurationPage.goto();
            await configurationPage.openLink(section, link);
            await expect(route.pageHeading(link), link).toBeVisible({ timeout: 30_000 });
            await expect(route.notValidForUser, link).toHaveCount(0);
          };

          // Step 1: every Tech Control link and R2R Copy Products render their own controls.
          await open(tech, 'Tech User Config Options');
          for (const tab of TECH_USER_OPTIONS_TABS) await expect(route.tab(tab), tab).toBeVisible();

          await open(tech, 'Product Import');
          await expect(productImportPage.firstPassButton).toBeVisible();
          await expect(productImportPage.importLocalFileButton).toBeVisible();

          for (const link of Object.keys(IMPORT_PAGES)) {
            await open(tech, link);
            await expect(route.importControls().first(), link).toBeVisible();
          }

          await open(PRODUCT_SECTION, R2R_LINK);
          await expect(r2rCopyProductsPage.retailerSelect).toBeVisible();
        },
      );
    });

    test.describe('Non-Tech User', () => {
      test.use(useRole('non_tech_user'));

      test(
        '02-RBAC-CFG-02: Non-Tech User Configuration shows 8 sections without Tech Control',
        { tag: ['@smoke'], annotation: { type: 'tc', description: '02-RBAC-CFG-02' } },
        async ({ configurationPage }) => {
          await configurationPage.goto();
          expect(await configurationPage.sidebar.sectionNames()).toEqual([
            ...CONFIGURATION_SECTIONS_NON_TECH,
          ]);
          await expect(
            configurationPage.sidebar.section(ConfigurationPage.TECH_CONTROL_SECTION),
          ).toHaveCount(0);
          await configurationPage.sidebar.expand(PRODUCT_SECTION);
          // The expanded section has rendered its links before the absence check.
          await expect(configurationPage.sidebar.links.first()).toBeVisible();
          await expect(configurationPage.sidebar.link(R2R_LINK)).toHaveCount(0);
        },
      );
    });
  },
);
