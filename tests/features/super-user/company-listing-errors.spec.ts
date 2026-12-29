import { test, expect, useRole } from '../../../src/fixtures/test';
import { COMPANIES } from './super-user.data';

const { evolve } = COMPANIES;

/**
 * qa/test-cases/super-user-portal.test-cases.md — Group 02 - Company Listing, 02-SU-LST-22.
 * Kept apart from company-listing.spec.ts because trace / video / screenshot can only be switched off per file.
 * Fails while a failed search is silent and leaves Search disabled (BUG-DRAFT-039).
 */
test.use({ ...useRole('super_user'), trace: 'off', video: 'off', screenshot: 'off' });

test.describe('Group 02 - Company Listing', { tag: ['@regression', '@su'] }, () => {
  test(
    '02-SU-LST-22: Failed listing search shows an error and Search stays usable',
    { annotation: { type: 'tc', description: '02-SU-LST-22' } },
    async ({ companyListingPage: listing }) => {
      test.setTimeout(120_000);
      await listing.goto();

      // Step 1: the search request fails → a message says so (soft: step 2 is checked as well).
      await listing.searchWithNetworkFailure({ name: evolve.name });
      await expect
        .soft(listing.searchErrorMessage, 'message about the failed search')
        .toBeVisible();

      // Step 2: network restored → Search is usable with the typed filter and finds Evolve.
      await expect(listing.nameInput).toHaveValue(evolve.name);
      await expect(listing.searchButton, 'Search is usable again').toBeEnabled();
      await listing.search({});
      await expect(listing.companyLink(evolve.name)).toBeVisible();
      await expect
        .poll(async () =>
          (await listing.companyNames()).every((n) =>
            n.toLowerCase().includes(evolve.name.toLowerCase()),
          ),
        )
        .toBe(true);
    },
  );
});
