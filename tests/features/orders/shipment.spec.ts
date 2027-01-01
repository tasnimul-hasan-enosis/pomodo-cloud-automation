import { test, expect, useRole } from '../../../src/fixtures/test';
import { IN_BUMP_BAR_TAB } from './orders.data';

/**
 * qa/test-cases/orders.test-cases.md — Group 05 - Add Shipment. Read-only: **Add Shipment** is never clicked, because the
 * click itself creates a permanent record (`POST /Orders/CreateOrder`).
 * Not automated: 05-ORD-SHP-02 (Q-ORD-019) and 05-ORD-SHP-03 (Q-ORD-018, changes data).
 */
test.describe('Group 05 - Add Shipment', { tag: ['@regression', '@orders'] }, () => {
  test.use(useRole('tech_user'));

  test(
    '05-ORD-SHP-01: Add Shipment and In Bump Bar are offered when the shipping modules are on',
    { annotation: { type: 'tc', description: '05-ORD-SHP-01' } },
    async ({ ordersPage }) => {
      // Step 1: Orders → Add Shipment and the "In Bump Bar (n)" tab.
      await ordersPage.goto();
      await expect(ordersPage.addShipmentButton).toBeVisible();
      await expect(ordersPage.queueTab(IN_BUMP_BAR_TAB)).toBeVisible();
    },
  );
});
