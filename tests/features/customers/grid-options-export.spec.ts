import type { Download } from '@playwright/test';
import { test, expect, useRole } from '../../../src/fixtures/test';
import {
  CWC_COLUMNS,
  EXPORT_FILE_NAME,
  GRID_OPTIONS_CWC,
  NO_MATCH,
  SHOW_TOGGLES,
} from './customers.data';

/**
 * qa/test-cases/customers.test-cases.md — Group 03 - Grid options and export (read-only: Grid Options are opened but
 * never saved; downloaded CSVs hold customer data and are deleted after each test).
 * Automated here: 03-CUS-GRD-01, -04, -05, -09 (Q-CUS-022: the observed CSV format is the baseline), -10, -11.
 * Not automated: 03-CUS-GRD-02 and -06 (Clarification needed: Q-CUS-008; they save persistent, company-wide Grid
 * Options, which the QA-AUTO customer CRUD approval does not cover), -07 and -08 (Q-CUS-008: expected result "not
 * asserted"). 03-CUS-GRD-03 was deleted.
 */
test.describe('Group 03 - Grid options and export', { tag: ['@regression', '@cus'] }, () => {
  test.describe('Tech User (Cake & Wedding Cottage)', () => {
    test.use(useRole('tech_user'));

    /** Downloads of the running test; deleted in afterEach (customer data). */
    let downloads: Download[] = [];

    test.afterEach(async () => {
      await Promise.all(downloads.map((download) => download.delete()));
      downloads = [];
    });

    test(
      '03-CUS-GRD-01: Grid Options panel offers the column toggles',
      { annotation: { type: 'tc', description: '03-CUS-GRD-01' } },
      async ({ customerListPage: list }) => {
        await list.goto();

        // Step 1: nine "Show …" toggles and Save; no Show State, no Show Location.
        await list.openGridOptions();
        for (const toggle of GRID_OPTIONS_CWC) {
          await expect(list.gridOptionToggle(toggle), toggle).toBeVisible();
        }
        await expect(list.gridOptionsSaveButton).toBeVisible();
        await expect(list.gridOptionToggle(SHOW_TOGGLES.state)).toHaveCount(0);
        await expect(list.gridOptionToggle(SHOW_TOGGLES.location)).toHaveCount(0);
      },
    );

    test(
      '03-CUS-GRD-04: Show Loyalty Points is offered at CWC',
      { annotation: { type: 'tc', description: '03-CUS-GRD-04' } },
      async ({ customerListPage: list }) => {
        await list.goto();

        // Step 1: Show Loyalty Points is offered; Show Location is not.
        await list.openGridOptions();
        await expect(list.gridOptionToggle('Show Loyalty Points')).toBeVisible();
        await expect(list.gridOptionToggle(SHOW_TOGGLES.location)).toHaveCount(0);
      },
    );

    test(
      '03-CUS-GRD-09: Export Grid downloads a file',
      { tag: ['@smoke'], annotation: { type: 'tc', description: '03-CUS-GRD-09' } },
      async ({ customerListPage: list }) => {
        test.setTimeout(120_000);
        await list.goto();

        // Step 1: Search (N), Export Grid → `Customers-<MM_DD_YYYY>.csv`; header = visible columns; N data lines.
        await list.search();
        const total = await list.grid.total();
        const visibleColumns = await list.visibleColumns();
        expect(visibleColumns).toEqual([...CWC_COLUMNS]);
        const download = await list.exportGrid();
        downloads.push(download);
        const csv = await list.readCsv(download);
        expect(csv.fileName).toMatch(EXPORT_FILE_NAME);
        const [header, ...data] = csv.records;
        expect(header?.map((value) => value.trim())).toEqual(visibleColumns);
        expect(data, 'one CSV line per customer of the current filter').toHaveLength(total);
      },
    );

    test(
      '03-CUS-GRD-10: Export Grid with an empty result',
      { annotation: { type: 'tc', description: '03-CUS-GRD-10' } },
      async ({ customerListPage: list, serverErrors }) => {
        await list.goto();

        // Step 1: no-match search, Export Grid → a header-only CSV; no error page.
        await list.searchWith({ name: NO_MATCH });
        await list.grid.expectEmptyMessage();
        const download = await list.exportGrid();
        downloads.push(download);
        const csv = await list.readCsv(download);
        expect(csv.records, 'header row only').toHaveLength(1);
        expect(csv.records[0]?.map((value) => value.trim())).toEqual(await list.visibleColumns());
        await expect(list.serverErrorPage).toHaveCount(0);
        expect(serverErrors).toEqual([]);
      },
    );

    test(
      '03-CUS-GRD-11: Double-click Export Grid',
      { annotation: { type: 'tc', description: '03-CUS-GRD-11' } },
      async ({ customerListPage: list, serverErrors }) => {
        test.setTimeout(120_000);
        await list.goto();

        // Step 1: double-click Export Grid → one download, no duplicate-request error.
        const started = await list.exportGridWithDoubleClick();
        downloads.push(...started);
        expect(started, 'a single download').toHaveLength(1);
        await expect(list.serverErrorPage).toHaveCount(0);
        expect(serverErrors).toEqual([]);
      },
    );
  });

  test.describe('Master Retailer (Distribu-HQ)', () => {
    test.use(useRole('master_retailer'));

    test(
      '03-CUS-GRD-05: Show Location is offered at Distribu-HQ',
      { annotation: { type: 'tc', description: '03-CUS-GRD-05' } },
      async ({ customerListPage: list }) => {
        await list.goto();

        // Step 1: Show Location and Show State are offered; Show Loyalty Points is not.
        await list.openGridOptions();
        await expect(list.gridOptionToggle(SHOW_TOGGLES.location)).toBeVisible();
        await expect(list.gridOptionToggle(SHOW_TOGGLES.state)).toBeVisible();
        await expect(list.gridOptionToggle('Show Loyalty Points')).toHaveCount(0);
      },
    );
  });
});
