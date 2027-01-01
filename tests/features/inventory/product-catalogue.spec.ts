import { test, expect, useRole } from '../../../src/fixtures/test';
import { trackRequests } from '../../../src/fixtures/network';
import { SEEDS } from './inventory.data';

/**
 * qa/test-cases/inventory.test-cases.md — read-only TCs of Group 16 (product pricing)
 * at Cake & Wedding Cottage. Nothing is saved.
 */
test.describe('Group 16 - Product pricing', { tag: ['@regression', '@inv'] }, () => {
  test.use(useRole('tech_user'));

  test(
    '16-INV-PPR-01: Pricing tab offers the markup and discount controls',
    { annotation: { type: 'tc', description: '16-INV-PPR-01' } },
    async ({ page, productsPage, productEditPage: form }) => {
      test.setTimeout(180_000);
      const [id] = await productsPage.findProductIds(SEEDS.first);

      // CD-19 / Q-INV-034: the first click on Pricing posts the stored value back. The request is answered by a stub,
      // so nothing reaches the server.
      const stubbed = await form.stubVolumeDiscountSave();
      const sent = trackRequests(page, 'POST', /ApplyVolumeDiscountToPriceLevel/i);
      await form.openProduct(id);
      await expect(form.itemCodeInput).toHaveValue(SEEDS.first, { timeout: 30_000 });
      await form.openPricingTab();

      await expect(form.changeAutomaticDiscountButton).toBeVisible();
      await expect(form.removeAutomaticDiscountButton).toBeVisible();
      await expect(form.editMarkupSettingsAction).toBeVisible();
      await expect(form.productSpecificMarkupCheckbox).toBeVisible();
      await expect(form.applyDiscountsToPriceLevelsButton).toBeVisible();
      await expect(form.addVolumeDiscountButton).toBeVisible();

      // Every request of this kind was answered by the stub. Whether one is sent at all is open (Q-INV-034).
      // Zero requests passes on purpose, so fixing CD-19 does not break this test.
      await expect
        .poll(() => stubbed.length, { message: 'requests answered by the stub' })
        .toBe(sent.length);
    },
  );
});
