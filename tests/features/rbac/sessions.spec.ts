import { test, expect } from '../../../src/fixtures/test';
import { AdminOptionsPage } from '../../../src/pages/admin-options.page';
import { CompanyListingPage } from '../../../src/pages/company-listing.page';

/**
 * qa/test-cases/rbac-cascade.test-cases.md — Group 06 - Sessions and dialogs.
 * Not automated ("Clarification needed" Q-RBAC-010 / Q-RBAC-013): 06-RBAC-SES-02 … -06.
 */
test.describe('Group 06 - Sessions and dialogs', { tag: ['@regression', '@rbac'] }, () => {
  test(
    '06-RBAC-SES-01: Concurrent Super User sessions both stay valid',
    { tag: ['@smoke'], annotation: { type: 'tc', description: '06-RBAC-SES-01' } },
    async ({ signInAs }) => {
      // Step 1: sign in as Super User in two isolated contexts.
      const listingA = new CompanyListingPage(await signInAs('super_user'));
      await listingA.expectLoaded();
      const listingB = new CompanyListingPage(await signInAs('super_user'));
      await listingB.expectLoaded();

      // Step 2: context A opens /Admin/Options; both sessions are still valid.
      const options = new AdminOptionsPage(listingA.page);
      await options.goto();
      await expect(options.heading).toBeVisible();
      await listingA.goto();
      await expect(listingA.caption).toBeVisible();
      await listingB.goto();
      await expect(listingB.caption).toBeVisible();
    },
  );
});
