import { test, expect, useRole } from '../../../src/fixtures/test';
import { PendingShipmentInvoicesPage } from '../../../src/pages/pending-shipment-invoices.page';
import { PENDING_SHIPMENT_COLUMNS } from './customers.data';

/**
 * qa/test-cases/customers.test-cases.md — Group 11 - Pending Shipment Invoices (GRID-CUS-07), read-only at Cake &
 * Wedding Cottage. Not automated: 11-CUS-PSI-03 / -04 (change shipments permanently; `ALLOW_SHIPMENT_MUTATION` gate
 * not built). Sorting is blocked until the queue holds 2+ shipments (grid register).
 */
test.describe('Group 11 - Pending Shipment Invoices', { tag: ['@regression', '@cus'] }, () => {
  test.use(useRole('tech_user'));

  test(
    '11-CUS-PSI-01: Pending Shipment Invoices shows its columns and actions',
    { annotation: { type: 'tc', description: '11-CUS-PSI-01' } },
    async ({ customersPage, pendingShipmentInvoicesPage: pending }) => {
      // Step 1: Customers → Pending Shipment Invoices → heading, the twelve named columns, both actions.
      await customersPage.goto();
      await customersPage.openSubModule('Pending Shipment Invoices');
      await pending.expectLoaded();
      await expect.poll(() => pending.namedColumns()).toEqual([...PENDING_SHIPMENT_COLUMNS]);
      await expect(pending.selectAllButton).toBeVisible();
      await expect(pending.moveToCompleteButton).toBeVisible();

      // The CWC queue is empty → the registered GRID-CUS-07 message (REQ-GRID-002).
      await pending.grid.expectEmptyMessage(PendingShipmentInvoicesPage.EMPTY_MESSAGE);
    },
  );

  test(
    '11-CUS-PSI-02: Move to Complete with nothing selected is refused',
    { annotation: { type: 'tc', description: '11-CUS-PSI-02' } },
    async ({ pendingShipmentInvoicesPage: pending }) => {
      const completionRequests = await pending.blockCompletion();
      await pending.goto();
      const shipmentsBefore = await pending.grid.rows.count();

      // Step 1: Move to Complete without a selection → warning; no request is sent and the queue is unchanged.
      await pending.moveToComplete();
      await expect(pending.nothingSelectedToast).toBeVisible();
      expect(completionRequests, 'no shipment is marked complete').toEqual([]);
      await expect(pending.grid.rows).toHaveCount(shipmentsBefore);
    },
  );
});
