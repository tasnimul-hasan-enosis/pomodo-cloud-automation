import { test, expect, useRole } from '../../../src/fixtures/test';
import { InventoryTransfersPage } from '../../../src/pages/inventory-transfers.page';
import { PurchaseOrdersPage } from '../../../src/pages/purchase-orders.page';
import {
  NO_MATCH,
  PURCHASE_ORDERS_SORT_COLUMNS,
  SPECIAL_INPUT,
  TRANSFERS_SORT_COLUMNS,
} from './inventory.data';

/**
 * qa/test-cases/inventory.test-cases.md — Group 05 - Purchase Orders and Group 06 - Inventory Transfers
 * (read-only: no PO or transfer is created or copied).
 * Automated here: 05-INV-PO-05, -06, -07 and 06-INV-TRF-02, -05, -06.
 * Not automated (callout "Clarification needed"): 05-INV-PO-01, -03, -04 (Q-INV-007/-011/-027),
 * 06-INV-TRF-01 (Q-INV-007).
 */
test.describe('Group 05 - Purchase Orders', { tag: ['@regression', '@inv'] }, () => {
  test.use(useRole('tech_user'));

  test(
    '05-INV-PO-06: Purchase Orders grid columns sort and toggle',
    {
      annotation: [
        { type: 'tc', description: '05-INV-PO-06' },
        {
          type: 'issue',
          description:
            'Suspected defect INV-D3 (Q-INV-024, not drafted): PO # sorts as text (0, 1, 10, 100 …); the TC asserts it as a number',
        },
      ],
    },
    async ({ purchaseOrdersPage }) => {
      test.setTimeout(600_000);

      // Precondition: the grid loads on open (an empty-state text flashes first).
      await purchaseOrdersPage.gotoAndWaitForGrid();
      await expect(purchaseOrdersPage.grid.rows.first()).toBeVisible();

      // Steps 1-2: each column flips (blank / identical columns are icon-only, GRID-INV-04).
      await purchaseOrdersPage.grid.expectColumnsSortable(PURCHASE_ORDERS_SORT_COLUMNS);

      // Step 3: the unnamed Select column has no sort link.
      await purchaseOrdersPage.grid.expectNotSortable('');
    },
  );

  test(
    '05-INV-PO-07: Purchase Orders search with no match shows an informational message',
    { annotation: { type: 'tc', description: '05-INV-PO-07' } },
    async ({ purchaseOrdersPage }) => {
      // Step 1: wait for the grid, PO # 99999999 + Search → no rows, no-match message, no range label.
      await purchaseOrdersPage.gotoAndWaitForGrid();
      await expect(purchaseOrdersPage.grid.rows.first()).toBeVisible();
      await purchaseOrdersPage.searchByPoNumber(NO_MATCH.poNumber);
      await purchaseOrdersPage.grid.expectEmptyMessage(PurchaseOrdersPage.NO_MATCH);
    },
  );

  test(
    '05-INV-PO-05: Special characters in the PO Reference filter',
    { annotation: { type: 'tc', description: '05-INV-PO-05' } },
    async ({ purchaseOrdersPage, dialogs, serverErrors }) => {
      // Step 1: a script tag in Reference + Search → no script executes, no error page.
      await purchaseOrdersPage.gotoAndWaitForGrid();
      await purchaseOrdersPage.searchByReference(SPECIAL_INPUT.script);
      await purchaseOrdersPage.expectLoaded();
      await expect(purchaseOrdersPage.serverErrorPage).toHaveCount(0);
      expect(dialogs, 'native dialogs').toEqual([]);
      expect(serverErrors).toEqual([]);
    },
  );
});

test.describe('Group 06 - Inventory Transfers', { tag: ['@regression', '@inv'] }, () => {
  test.describe('Master Retailer (Distribu-HQ selected)', () => {
    test.use(useRole('master_retailer'));

    test(
      '06-INV-TRF-05: Transfers grid columns sort and toggle',
      { annotation: { type: 'tc', description: '06-INV-TRF-05' } },
      async ({ inventoryTransfersPage }) => {
        test.setTimeout(600_000);

        // Precondition: Distribu-HQ has at least 2 transfers; the grid loads on open.
        await inventoryTransfersPage.gotoAndWaitForGrid();
        await expect(inventoryTransfersPage.grid.rows.nth(1)).toBeVisible();

        // Steps 1-2: each column flips (blank / identical columns are icon-only, GRID-INV-05).
        await inventoryTransfersPage.grid.expectColumnsSortable(TRANSFERS_SORT_COLUMNS);
      },
    );
  });

  test.describe('Tech User (Cake & Wedding Cottage)', () => {
    test.use(useRole('tech_user'));

    test(
      '06-INV-TRF-02: Export Grid on Transfers starts a download',
      { annotation: { type: 'tc', description: '06-INV-TRF-02' } },
      async ({ inventoryTransfersPage }) => {
        test.setTimeout(180_000);
        await inventoryTransfersPage.gotoAndWaitForGrid();

        // Step 1: Search, then Export Grid → a file download starts (header row only: CWC has no transfers).
        await inventoryTransfersPage.search();
        const download = await inventoryTransfersPage.exportGrid();
        expect(await download.failure()).toBeNull();
        expect(download.suggestedFilename()).toMatch(/\.csv$/i);
        await download.delete();
      },
    );

    test(
      '06-INV-TRF-06: Transfers grid without transfers shows an informational message',
      { annotation: { type: 'tc', description: '06-INV-TRF-06' } },
      async ({ inventoryTransfersPage, serverErrors }) => {
        // Step 1: CWC has no transfers → one message row.
        await inventoryTransfersPage.gotoAndWaitForGrid();
        await inventoryTransfersPage.grid.expectEmptyMessage(InventoryTransfersPage.NONE_YET);

        // Step 2: Item Code QA-AUTO-NOMATCH-0000 + Search → the same message, no range label, no error.
        await inventoryTransfersPage.searchByItemCode(NO_MATCH.productItemCode);
        await inventoryTransfersPage.grid.expectEmptyMessage(InventoryTransfersPage.NONE_YET);
        expect(serverErrors).toEqual([]);
      },
    );
  });
});
