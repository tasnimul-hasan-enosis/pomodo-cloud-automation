import { test, expect, useRole } from '../../../src/fixtures/test';
import { ConfigurationPage } from '../../../src/pages/configuration.page';
import {
  CONFIGURATION_SECTIONS_NON_TECH,
  CONFIGURATION_SECTIONS_TECH,
  PRODUCT_SECTION,
  R2R_LINK,
} from './rbac.data';

/**
 * qa/test-cases/rbac-cascade.test-cases.md — Group 02 - Tech vs Non-Tech Configuration.
 * Read-only. Not automated: 02-RBAC-CFG-03 ("Clarification needed" Q-RBAC-006).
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
