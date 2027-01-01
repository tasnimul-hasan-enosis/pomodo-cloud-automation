import type { Locator } from '@playwright/test';
import { test, expect, useRole } from '../../../src/fixtures/test';
import { DatePickerComponent } from '../../../src/components/date-picker.component';
import { InventorySnapshotPage } from '../../../src/pages/inventory-snapshot.page';
import {
  COMPANIES,
  NO_MATCH,
  SNAPSHOT_FUTURE_RANGE,
  SNAPSHOT_LOCATIONS,
  SNAPSHOT_RANGE,
  SNAPSHOT_REVERSED_RANGE,
  SNAPSHOT_SORT_COLUMNS,
} from './inventory.data';

const { distribuHq, distribuHouston, evolve } = COMPANIES;
const SORT_WAIT = { timeout: 90_000 };

/**
 * qa/test-cases/inventory.test-cases.md — Group 11 - Inventory Snapshot (read-only: Create Snapshot, Save PDF
 * and Email PDF are never clicked).
 * Automated here: 11-INV-SNP-01, -04, -05, -06, -07, -08.
 * Not automated: 11-INV-SNP-02 (Clarification needed: Q-INV-001/-014), 11-INV-SNP-03 (Manual only).
 */
test.describe('Group 11 - Inventory Snapshot', { tag: ['@regression', '@inv'] }, () => {
  test.describe('Non-Tech User (Cake & Wedding Cottage)', () => {
    test.use(useRole('non_tech_user'));

    test(
      '11-INV-SNP-01: Snapshot page content and date search',
      { tag: ['@smoke'], annotation: { type: 'tc', description: '11-INV-SNP-01' } },
      async ({ inventorySnapshotPage, asRole }) => {
        test.setTimeout(240_000);
        // Batches listed by the date search lie completely inside the range (opened ≥ Start, closed ≤ End).
        const rangeStart = new Date(
          SNAPSHOT_RANGE.start.year,
          SNAPSHOT_RANGE.start.month - 1,
          SNAPSHOT_RANGE.start.day,
        ).getTime();
        const rangeEnd = new Date(
          SNAPSHOT_RANGE.end.year,
          SNAPSHOT_RANGE.end.month - 1,
          SNAPSHOT_RANGE.end.day + 1,
        ).getTime();

        const checkSnapshotPage = async (
          snapshot: InventorySnapshotPage,
          who: string,
          extraControls: Record<string, Locator> = {},
        ) => {
          // Step 1: Batch Details, filters, buttons; the grid lists batches (HQ also has Location).
          await snapshot.gotoAndWaitForGrid();
          for (const [name, control] of Object.entries({
            'Auto Batch Frequency': snapshot.autoBatchFrequencyInput,
            BatchId: snapshot.batchIdInput,
            'Total Weighted Avg Cost Value': snapshot.totalValueInput,
            'Start Date': snapshot.startDateInput,
            'End Date': snapshot.endDateInput,
            'Create Snapshot': snapshot.createSnapshotButton,
            Search: snapshot.searchButton,
            Reset: snapshot.resetButton,
            ...extraControls,
          })) {
            await expect(control, `${who}: ${name}`).toBeVisible();
          }
          await expect(snapshot.grid.rows.first()).toBeVisible();

          // Step 2: selecting a batch row shows Save PDF and Email PDF (not clicked).
          await expect(snapshot.savePdfButton).toBeHidden();
          await snapshot.selectBatchRow();
          await expect(snapshot.savePdfButton).toBeVisible();
          await expect(snapshot.emailPdfButton).toBeVisible();

          // Step 3: Start / End Date + Search → only batches inside the range, with BatchId and value.
          await snapshot.gotoAndWaitForGrid(); // fresh page: the date picker keeps its last view
          await snapshot.setDateRange(SNAPSHOT_RANGE.start, SNAPSHOT_RANGE.end);
          await snapshot.search();
          await expect
            .poll(
              async () => {
                const periods = await snapshot.batchPeriods();
                return (
                  periods.length > 0 &&
                  periods.every(({ opened, closed }) => opened >= rangeStart && closed < rangeEnd)
                );
              },
              { message: `${who}: every listed batch lies inside the date range` },
            )
            .toBe(true);
          for (const value of await snapshot.grid.columnValues('BatchId')) {
            expect(value, `${who}: BatchId`).toMatch(/^\d+$/);
          }
          for (const value of await snapshot.grid.columnValues(
            'Total Weighted Average Cost Value',
          )) {
            expect(value, `${who}: Total Weighted Average Cost Value`).not.toBe('');
          }

          // Step 4: Reset clears the filters.
          await snapshot.reset();
          await expect(snapshot.startDateInput).toHaveValue('');
          await expect(snapshot.endDateInput).toHaveValue('');
          await expect(snapshot.batchIdInput).toHaveValue('');
        };

        await checkSnapshotPage(inventorySnapshotPage, 'non_tech_user');
        const hq = new InventorySnapshotPage(await asRole('master_retailer'));
        await checkSnapshotPage(hq, 'master_retailer', { Location: hq.locationSelect });
      },
    );

    test(
      '11-INV-SNP-04: Snapshot with a future or empty date range',
      { annotation: { type: 'tc', description: '11-INV-SNP-04' } },
      async ({ inventorySnapshotPage: snapshot, serverErrors }) => {
        test.setTimeout(180_000);

        // Step 1: a future range. Step 2: Start Date after End Date, which is accepted without a message.
        // Both show "There are no Inventory Snapshots using your search." and no error.
        for (const range of [SNAPSHOT_FUTURE_RANGE, SNAPSHOT_REVERSED_RANGE]) {
          await snapshot.gotoAndWaitForGrid(); // fresh page: the date picker keeps its last view
          await expect(snapshot.grid.rows.first()).toBeVisible();
          await snapshot.setDateRange(range.start, range.end);
          await expect(snapshot.startDateInput).toHaveValue(
            DatePickerComponent.format(range.start),
          );
          await expect(snapshot.endDateInput).toHaveValue(DatePickerComponent.format(range.end));
          await snapshot.search();
          await snapshot.grid.expectEmptyMessage(InventorySnapshotPage.NO_MATCH);
          await expect(snapshot.serverFailureToast).toHaveCount(0);
          await expect(snapshot.serverErrorPage).toHaveCount(0);
        }
        expect(serverErrors).toEqual([]);
      },
    );
  });

  test.describe('Tech User (Cake & Wedding Cottage)', () => {
    test.use(useRole('tech_user'));

    test(
      '11-INV-SNP-05: Inventory Snapshot grid columns sort and toggle',
      { annotation: { type: 'tc', description: '11-INV-SNP-05' } },
      async ({ inventorySnapshotPage, asRole }) => {
        test.setTimeout(600_000);

        // Steps 1-2 at CWC: each column flips (Status icon-only; no sort icon before the first click).
        await inventorySnapshotPage.gotoAndWaitForGrid();
        await expect(inventorySnapshotPage.grid.rows.first()).toBeVisible();
        // A sort request can exceed the 30 s default under full-suite load (triage RUN-20261229T134030).
        await inventorySnapshotPage.grid.expectColumnsSortable(SNAPSHOT_SORT_COLUMNS, SORT_WAIT);

        // Repeat for master_retailer including Location (text).
        const hq = new InventorySnapshotPage(await asRole('master_retailer'));
        await hq.gotoAndWaitForGrid();
        await expect(hq.grid.rows.first()).toBeVisible();
        await hq.grid.expectColumnsSortable(
          [...SNAPSHOT_SORT_COLUMNS, { name: 'Location' }],
          SORT_WAIT,
        );
      },
    );

    test(
      '11-INV-SNP-06: Inventory Snapshot search with no match shows an informational message',
      { annotation: { type: 'tc', description: '11-INV-SNP-06' } },
      async ({ inventorySnapshotPage }) => {
        // Step 1: BatchId 999999 + Search → no rows, no-match message, no range label.
        await inventorySnapshotPage.gotoAndWaitForGrid();
        await expect(inventorySnapshotPage.grid.rows.first()).toBeVisible();
        await inventorySnapshotPage.searchByBatchId(NO_MATCH.batchId);
        await inventorySnapshotPage.grid.expectEmptyMessage(InventorySnapshotPage.NO_MATCH);
      },
    );
  });

  test.describe('Master Retailer (Distribu-HQ selected)', () => {
    test.use(useRole('master_retailer'));

    test(
      '11-INV-SNP-07: master_retailer sees Inventory Snapshot values of its sub-retailers',
      { annotation: { type: 'tc', description: '11-INV-SNP-07' } },
      async ({ inventorySnapshotPage: snapshot }) => {
        test.setTimeout(180_000);
        const { grid } = snapshot;
        const locationsShown = async (): Promise<string[]> =>
          [...new Set(await grid.columnValues('Location'))].sort();

        // Step 1: Location offers the three locations; the grid has a Location column.
        await snapshot.gotoAndWaitForGrid();
        expect(await snapshot.locationOptions()).toEqual([...SNAPSHOT_LOCATIONS]);
        expect(await grid.headerNames()).toContain('Location');

        // Steps 2-3: Evolve / Distribu-Houston → rows, every Location cell reads that location.
        const totals: Record<string, number> = {};
        for (const location of [evolve.name, distribuHouston.name, distribuHq.name]) {
          await snapshot.searchByLocation(location);
          await expect
            .poll(locationsShown, { message: `Location = ${location}` })
            .toEqual([location]);
          totals[location] = await grid.total();
        }

        // Step 4: no Location filter → Distribu-HQ, Distribu-Houston and Evolve batches together, no CWC batch:
        // the total equals the three per-location totals and every Location cell is one of them.
        const expectedTotal = Object.values(totals).reduce((sum, n) => sum + n, 0);
        await snapshot.searchByLocation(SNAPSHOT_LOCATIONS[0]);
        await expect.poll(() => grid.total(), { message: 'unfiltered total' }).toBe(expectedTotal);
        for (const location of await locationsShown()) {
          expect([distribuHq.name, distribuHouston.name, evolve.name]).toContain(location);
        }
      },
    );

    test(
      '11-INV-SNP-08: A non-numeric BatchId is not silently ignored',
      {
        annotation: [
          { type: 'tc', description: '11-INV-SNP-08' },
          { type: 'bug', description: 'BUG-045 — fails while the defect exists (full list shown)' },
        ],
      },
      async ({ inventorySnapshotPage: snapshot }) => {
        await snapshot.gotoAndWaitForGrid();
        await expect(snapshot.grid.rows.first()).toBeVisible();

        // Step 1: BatchId abc + Search → told that the value is not valid, or no matches; never the unfiltered list.
        await snapshot.trySearchByBatchId('abc');
        await expect(snapshot.grid.rows, 'the unfiltered list is not shown').toHaveCount(0);
        await expect(
          snapshot.invalidValueMessage.or(snapshot.grid.emptyState).first(),
        ).toBeVisible();
      },
    );
  });
});
