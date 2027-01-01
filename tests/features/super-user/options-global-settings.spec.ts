import { test, expect, useRole } from '../../../src/fixtures/test';

/**
 * qa/test-cases/super-user-portal.test-cases.md — Group 05 - Options and Global Settings.
 * Group precondition: signed in as Super User; no global action is clicked.
 */
test.describe('Group 05 - Options and Global Settings', { tag: ['@regression', '@su'] }, () => {
  test.use(useRole('super_user'));

  test.beforeEach(async ({ adminOptionsPage }) => {
    await adminOptionsPage.goto();
  });

  test(
    '05-SU-OPT-01: Retailer Groups tab shows filters and grid',
    { tag: ['@smoke'], annotation: { type: 'tc', description: '05-SU-OPT-01' } },
    async ({ adminOptionsPage: options }) => {
      // Step 1: tabs.
      await expect(options.retailerGroupsTab).toBeVisible();
      await expect(options.messagesTab).toBeVisible();

      // Step 2: filters, buttons and grid columns of the Retailer Groups tab.
      await expect(options.groupNameFilter).toBeVisible();
      await expect(options.activeFilter).toBeVisible();
      await expect(options.searchButton).toBeVisible();
      await expect(options.clearFilterButton).toBeVisible();
      await expect(options.addGroupButton).toBeVisible();
      await expect(options.grid.columnHeader('Group Name')).toBeVisible();
      await expect(options.grid.columnHeader('Active')).toBeVisible();
      await expect(options.grid.columnHeader('Retailer Count')).toBeVisible();
      await expect(options.grid.columnHeader('Edit')).toBeVisible();
    },
  );

  test(
    '05-SU-OPT-03: Options Messages tab opens',
    { annotation: { type: 'tc', description: '05-SU-OPT-03' } },
    async ({ adminOptionsPage: options, serverErrors }) => {
      // Step 1: Messages → its filters and grid are shown, no error.
      await options.openMessagesTab();
      await expect(options.messageTitleFilter).toBeVisible();
      await expect(options.messagesGrid.root).toBeVisible();
      await expect(options.toast.root).toHaveCount(0);
      expect(serverErrors).toEqual([]);
    },
  );

  test.describe('with a QA-AUTO retailer group', () => {
    let groupName = '';

    test.beforeEach(async ({ adminOptionsPage: options }) => {
      // QA has no retailer groups: create one (approved QA-AUTO- prefix, unique per run).
      groupName = `QA-AUTO-${Date.now()}-GRP`;
      await options.createGroup(groupName);
    });

    test.afterEach(async ({ adminOptionsPage: options }) => {
      // Restore: the UI offers no delete for retailer groups, so the group is deactivated.
      await options.goto();
      await options.deactivateGroup(groupName);
    });

    test(
      '05-SU-OPT-02: Retailer Groups filter and Clear Filter',
      { tag: ['@cascade'], annotation: { type: 'tc', description: '05-SU-OPT-02' } },
      async ({ adminOptionsPage: options }) => {
        // Reference: the full (default-filter) list, which now contains the new group.
        await options.searchGroups();
        await expect(options.groupRow(groupName)).toBeVisible();
        const fullList = await options.groupNames();

        // Step 1: a known group name → only matching groups.
        await options.searchGroups(groupName);
        await expect(options.grid.rows).toHaveCount(1);
        await expect(options.groupRow(groupName)).toBeVisible();

        // Step 2: Clear Filter → filters reset and the full list restored.
        await options.clearFilter();
        await expect(options.groupNameFilter).toHaveValue('');
        await expect(options.activeOption('Active')).toHaveCount(1);
        await expect.poll(() => options.groupNames()).toEqual(fullList);
      },
    );
  });

  // Serial (@cascade): both TCs depend on the set of active retailer groups, which the parallel
  // 05-SU-OPT-02 changes while it runs.
  test(
    '05-SU-OPT-05: Retailer Groups grid columns sort and toggle',
    { tag: ['@cascade'], annotation: { type: 'tc', description: '05-SU-OPT-05' } },
    async ({ adminOptionsPage: options }) => {
      test.setTimeout(240_000);
      const runId = Date.now();
      // Created out of order on purpose (B, A, C); QA-AUTO- prefix approved 2026-12-11.
      const names = ['B', 'A', 'C'].map((suffix) => `QA-AUTO-${runId}-GRP-${suffix}`);
      const created: string[] = [];
      try {
        for (const name of names) {
          await options.createGroup(name);
          created.push(name);
        }
        await options.searchGroups('', 'Active');
        await expect(options.grid.rows).toHaveCount(names.length);
        // Active and Retailer Count hold identical values: only their sort icon can be asserted.
        await options.grid.expectColumnsSortable([
          { name: 'Group Name' },
          { name: 'Active' },
          { name: 'Retailer Count', kind: 'number' },
        ]);
        await options.grid.expectNotSortable('Edit');
      } finally {
        // Restore: the UI offers no delete for retailer groups, so each group is deactivated.
        for (const name of created) {
          await options.goto();
          await options.deactivateGroup(name);
        }
      }
    },
  );

  test(
    '05-SU-OPT-06: Retailer Groups search with no match shows an informational message',
    {
      tag: ['@cascade'],
      annotation: [
        { type: 'tc', description: '05-SU-OPT-06' },
        {
          type: 'bug',
          description:
            'BUG-006 — fails while the defect exists (no-match search keeps "Click Search to find the matching groups.")',
        },
      ],
    },
    async ({ adminOptionsPage: options }) => {
      // Known deviation OBS-009: with no active group the grid keeps "Click Search to find the matching
      // groups." — this assertion stays and fails until the product is fixed (known-defects.md).
      await options.searchGroups('zzzz-no-such', 'Active');
      await expect(options.grid.rows).toHaveCount(0);
      await options.grid.expectEmptyMessage('There are no groups matching your search.');
    },
  );
});
