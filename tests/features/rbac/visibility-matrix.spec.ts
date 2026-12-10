import type { Page } from '@playwright/test';
import { test, expect, useRole } from '../../../src/fixtures/test';
import { CustomersPage } from '../../../src/pages/customers.page';
import { HomePage } from '../../../src/pages/home.page';
import { ReportsPage } from '../../../src/pages/reports.page';
import { CUSTOMER_SUB_MODULES, NAVBAR_CANDIDATES, TILE_CANDIDATES } from './rbac.data';

interface VisibilityRecord {
  navbar: Record<string, boolean>;
  tiles: Record<string, boolean>;
  /** Reports categories — only recorded when Reports is in the navbar. */
  reports?: string[];
  /** Customers sub-modules — only recorded when Customers is in the navbar. */
  customers?: Record<string, boolean>;
}

/**
 * Records which candidate navbar entries and Home tiles a signed-in page shows — no fixed set is expected,
 * because top-level modules are configured per company by the Super User (QA decision 2026-12-10).
 * Reports categories / Customers sub-modules are recorded only when that module is in the navbar.
 */
async function recordVisibility(page: Page): Promise<VisibilityRecord> {
  const home = new HomePage(page);
  await home.goto();
  await home.expectLoaded();
  // The Dashboard tile belongs to Home itself (not a Super User module): wait for it so the tiles are rendered.
  await expect(home.tile('Dashboard')).toBeVisible();
  const navbar: Record<string, boolean> = {};
  for (const item of NAVBAR_CANDIDATES) navbar[item] = await home.navbar.link(item).isVisible();
  const tiles: Record<string, boolean> = {};
  for (const tile of TILE_CANDIDATES) tiles[tile] = await home.tile(tile).isVisible();
  const record: VisibilityRecord = { navbar, tiles };

  if (navbar.Reports) {
    const reports = new ReportsPage(page);
    await reports.goto();
    record.reports = await reports.categoryNames();
  }
  if (navbar.Customers) {
    const customersPage = new CustomersPage(page);
    await customersPage.goto();
    await customersPage.expectLoaded();
    const customers: Record<string, boolean> = {};
    for (const name of CUSTOMER_SUB_MODULES) {
      customers[name] = await customersPage.subModule(name).isVisible();
    }
    record.customers = customers;
  }
  return record;
}

/**
 * qa/test-cases/rbac-cascade.test-cases.md — Group 01 - Visibility matrix by role and company.
 * QA decision 2026-12-10: top-level modules and module-dependent Home tiles are configured per company by
 * the Super User, so no fixed navbar / tile list is asserted. Deprecated: 01-RBAC-VIS-01 … -04.
 * Not automated: 01-RBAC-VIS-06 ("Clarification needed" Q-RBAC-002).
 */
test.describe(
  'Group 01 - Visibility matrix by role and company',
  { tag: ['@regression', '@rbac'] },
  () => {
    test.describe('CWC Tech User', () => {
      test.use(useRole('tech_user'));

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
  },
);
