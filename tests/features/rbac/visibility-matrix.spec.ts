import type { Page } from '@playwright/test';
import { test, expect, useRole } from '../../../src/fixtures/test';
import { CustomersPage } from '../../../src/pages/customers.page';
import { HomePage } from '../../../src/pages/home.page';
import { ReportsPage } from '../../../src/pages/reports.page';
import {
  CUSTOMER_SUB_MODULES,
  CWC_NAVBAR,
  CWC_TILES,
  HQ_NAVBAR,
  HQ_TILES,
  NAVBAR_CANDIDATES,
  REPORT_CATEGORIES,
  TILE_CANDIDATES,
} from './rbac.data';

interface VisibilityRecord {
  navbar: Record<string, boolean>;
  tiles: Record<string, boolean>;
  reports: string[];
  customers: Record<string, boolean>;
}

/** Records navbar entries, Home tiles, Reports categories and Customers sub-modules of a signed-in page. */
async function recordVisibility(page: Page): Promise<VisibilityRecord> {
  const home = new HomePage(page);
  await home.goto();
  await expect(home.tile('Dashboard')).toBeVisible();
  const navbar: Record<string, boolean> = {};
  for (const item of NAVBAR_CANDIDATES) navbar[item] = await home.navbar.link(item).isVisible();
  const tiles: Record<string, boolean> = {};
  for (const tile of TILE_CANDIDATES) tiles[tile] = await home.tile(tile).isVisible();

  const reports = new ReportsPage(page);
  await reports.goto();
  const categories = await reports.categoryNames();

  const customersPage = new CustomersPage(page);
  await customersPage.goto();
  await expect(customersPage.subModule(CUSTOMER_SUB_MODULES[0])).toBeVisible();
  const customers: Record<string, boolean> = {};
  for (const name of CUSTOMER_SUB_MODULES) {
    customers[name] = await customersPage.subModule(name).isVisible();
  }
  return { navbar, tiles, reports: categories, customers };
}

/**
 * qa/test-cases/rbac-cascade.test-cases.md — Group 01 - Visibility matrix by role and company.
 * Not automated: 01-RBAC-VIS-02 and -06 ("Clarification needed" Q-ORD-017 / Q-RBAC-002),
 * 01-RBAC-VIS-04 (navbar / tiles "[TBD]").
 */
test.describe(
  'Group 01 - Visibility matrix by role and company',
  { tag: ['@regression', '@rbac'] },
  () => {
    test.describe('CWC Tech User', () => {
      test.use(useRole('tech_user'));

      test(
        '01-RBAC-VIS-01: CWC Tech User navbar, tiles, Reports and Customers',
        { tag: ['@smoke'], annotation: { type: 'tc', description: '01-RBAC-VIS-01' } },
        async ({ homePage, reportsPage, customersPage }) => {
          // Step 1: navbar; Virtual Terminal is in the Orders dropdown since SETUP-01.
          await homePage.goto();
          for (const item of CWC_NAVBAR)
            await expect(homePage.navbar.link(item), item).toBeVisible();
          await homePage.navbar.openDropdown('Orders');
          await expect(homePage.navbar.link('Virtual Terminal')).toBeVisible();

          // Step 2: Home tiles.
          await homePage.goto();
          for (const tile of CWC_TILES) await expect(homePage.tile(tile), tile).toBeVisible();

          // Step 3: Reports → nine categories.
          await homePage.navbar.goTo('Reports');
          await reportsPage.expectLoaded();
          expect(await reportsPage.categoryNames()).toEqual([...REPORT_CATEGORIES]);

          // Step 4: Customers → Customer List.
          await homePage.navbar.goTo('Customers');
          await customersPage.expectLoaded();
          await expect(customersPage.subModule('Customer List')).toBeVisible();
        },
      );

      test(
        '01-RBAC-VIS-05: Tech and Non-Tech Users see the same CWC navbar, tiles, Reports and Customers',
        { annotation: { type: 'tc', description: '01-RBAC-VIS-05' } },
        async ({ page, asRole }, testInfo) => {
          // Step 1: Tech User.
          const tech = await recordVisibility(page);
          // Step 2: Non-Tech User.
          const nonTech = await recordVisibility(await asRole('non_tech_user'));

          // A difference in Orders only is recorded (Q-ORD-017), not failed.
          testInfo.annotations.push({
            type: 'observation',
            description: `Orders in navbar — Tech User: ${tech.navbar.Orders}, Non-Tech User: ${nonTech.navbar.Orders}`,
          });
          const withoutOrders = (navbar: Record<string, boolean>): Record<string, boolean> =>
            Object.fromEntries(Object.entries(navbar).filter(([item]) => item !== 'Orders'));
          expect(withoutOrders(nonTech.navbar)).toEqual(withoutOrders(tech.navbar));
          expect(nonTech.tiles).toEqual(tech.tiles);
          expect(nonTech.reports).toEqual(tech.reports);
          expect(nonTech.customers).toEqual(tech.customers);
        },
      );
    });

    test.describe('Distribu-HQ Master Retailer', () => {
      test.use(useRole('master_retailer'));

      test(
        '01-RBAC-VIS-03: Distribu-HQ Master Retailer navbar and tiles',
        { tag: ['@smoke'], annotation: { type: 'tc', description: '01-RBAC-VIS-03' } },
        async ({ homePage }) => {
          await homePage.goto();
          // Step 1: navbar without Virtual Terminal.
          for (const item of HQ_NAVBAR)
            await expect(homePage.navbar.link(item), item).toBeVisible();
          await expect(homePage.navbar.link('Virtual Terminal')).toBeHidden();
          // Step 2: Home tiles incl. New Order.
          for (const tile of HQ_TILES) await expect(homePage.tile(tile), tile).toBeVisible();
        },
      );
    });
  },
);
