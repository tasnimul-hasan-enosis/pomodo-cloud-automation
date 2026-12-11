import { test, expect, useRole } from '../../../src/fixtures/test';
import { LINKS, SECTIONS, TECH_CONTROL_LINKS, linkTexts } from './configuration.data';

/**
 * qa/test-cases/configuration.test-cases.md — Group 10 - Tech Control. Read-only: never import, upload
 * or save. Not automated: 10-CFG-TEC-03 ("Clarification needed" Q-CFG-017), 10-CFG-TEC-05 ("Manual only").
 */
test.describe('Group 10 - Tech Control', { tag: ['@regression', '@cfg'] }, () => {
  test.describe('Tech User (Cake & Wedding Cottage)', () => {
    test.use(useRole('tech_user'));

    test(
      '10-CFG-TEC-01: Tech Control links at CWC',
      { tag: ['@smoke'], annotation: { type: 'tc', description: '10-CFG-TEC-01' } },
      async ({ configurationPage }) => {
        await configurationPage.goto();
        await configurationPage.sidebar.expand(SECTIONS.tech);
        await expect(configurationPage.sidebar.links).toHaveText(linkTexts(TECH_CONTROL_LINKS));
      },
    );

    test(
      '10-CFG-TEC-04: Product Import page structure',
      { annotation: { type: 'tc', description: '10-CFG-TEC-04' } },
      async ({ configurationPage, productImportPage }) => {
        await configurationPage.goto();
        await configurationPage.openLink(SECTIONS.tech, LINKS.productImport);
        await productImportPage.expectLoaded();
        await expect(productImportPage.firstPassButton).toBeVisible();
        await expect(productImportPage.secondPassButton).toBeVisible();
        await expect(productImportPage.updateDepartmentsButton).toBeVisible();
        await expect(productImportPage.updateWeightedAvgCostButton).toBeVisible();
        await expect(productImportPage.importLocalFileButton).toBeVisible();
        await expect(productImportPage.cancelAction).toBeVisible();
      },
    );
  });

  test.describe('Master Retailer (Distribu-HQ selected)', () => {
    test.use(useRole('master_retailer'));

    test(
      '10-CFG-TEC-02: Tech Control is present at Distribu-HQ',
      { annotation: { type: 'tc', description: '10-CFG-TEC-02' } },
      async ({ configurationPage }) => {
        await configurationPage.goto();
        await expect(configurationPage.sidebar.section(SECTIONS.tech)).toBeVisible();
        await configurationPage.sidebar.expand(SECTIONS.tech);
        await expect(configurationPage.sidebar.links).toHaveText(linkTexts(TECH_CONTROL_LINKS));
      },
    );
  });
});
