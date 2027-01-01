import { test, expect, useAnonymous, useRole } from '../../../src/fixtures/test';
import { BUMPBAR_OPTIONS, LINKS, SECTIONS } from './bumpbar.data';

/**
 * qa/test-cases/bumpbar.test-cases.md — Group 01 - Bumpbar Configuration.
 * Read-only: the page is opened and read, never saved (Q-BMP-001). The network-failure test aborts the
 * document request client-side only and always removes the route again (BumpbarConfigurationPage).
 * Not automated ("Clarification needed"): 01-BMP-CFG-02 (Q-BMP-003), 01-BMP-CFG-04 / -05 (Q-BMP-001).
 */
test.describe('Group 01 - Bumpbar Configuration', { tag: ['@regression', '@bmp'] }, () => {
  test.describe('Tech User', () => {
    test.use(useRole('tech_user'));

    test(
      '01-BMP-CFG-01: tech_user opens Bumpbar Configuration',
      { tag: ['@smoke'], annotation: { type: 'tc', description: '01-BMP-CFG-01' } },
      async ({ page, homePage, configurationPage, bumpbarConfigurationPage }) => {
        // Step 1: Configuration → Shipping & Delivery Control → Bumpbar Configuration.
        await homePage.goto();
        await homePage.navbar.goTo('Configuration');
        await configurationPage.expectLoaded();
        await configurationPage.openLink(SECTIONS.shipping, LINKS.bumpbar);
        await expect(page).toHaveURL(new RegExp(bumpbarConfigurationPage.path));
        await bumpbarConfigurationPage.expectLoaded();

        // Step 2: the module is on → heading "Bumpbar Configuration" with its form controls.
        await bumpbarConfigurationPage.expectModuleOn();
      },
    );

    test(
      '01-BMP-CFG-08: Refresh and Back/Forward on Bumpbar Configuration',
      { annotation: { type: 'tc', description: '01-BMP-CFG-08' } },
      async ({ bumpbarConfigurationPage, usersPage }) => {
        await bumpbarConfigurationPage.goto();
        await bumpbarConfigurationPage.expectModuleOn();

        // Refresh → the settings form is intact.
        await bumpbarConfigurationPage.reload();
        await bumpbarConfigurationPage.expectLoaded();
        await bumpbarConfigurationPage.expectModuleOn();
        await expect(bumpbarConfigurationPage.serverErrorPage).toHaveCount(0);

        // Navigate elsewhere (side list → Users), then Back → the heading is intact again.
        await bumpbarConfigurationPage.sidebar.open(SECTIONS.user, LINKS.users);
        await usersPage.expectLoaded();
        await bumpbarConfigurationPage.goBack();
        await bumpbarConfigurationPage.expectLoaded();
        await bumpbarConfigurationPage.expectModuleOn();

        // Forward → Users renders, the session stays valid.
        await bumpbarConfigurationPage.goForward();
        await usersPage.expectLoaded();
        await expect(usersPage.serverErrorPage).toHaveCount(0);
      },
    );

    test(
      '01-BMP-CFG-09: Network failure while opening Bumpbar Configuration',
      { annotation: { type: 'tc', description: '01-BMP-CFG-09' } },
      async ({ bumpbarConfigurationPage }) => {
        // Step 1: the page request is aborted → navigation fails (net::ERR_FAILED), nothing half-rendered.
        // (Playwright cannot query Chromium's own error page, so the assertion is "failed + no app content".)
        expect(await bumpbarConfigurationPage.openWithNetworkFailure()).toBe(true);
        await expect(bumpbarConfigurationPage.heading).toHaveCount(0);
        await expect(bumpbarConfigurationPage.moduleOnHeading).toHaveCount(0);
        await expect(bumpbarConfigurationPage.sidebar.root).toHaveCount(0);
        await expect(bumpbarConfigurationPage.navbar.root).toHaveCount(0);
        await expect(bumpbarConfigurationPage.serverErrorPage).toHaveCount(0);
        await expect(bumpbarConfigurationPage.stackTraceText).toHaveCount(0);
      },
    );

    test(
      '01-BMP-CFG-10: Bumpbar Configuration lists the Bumpbar options',
      { annotation: { type: 'tc', description: '01-BMP-CFG-10' } },
      async ({ bumpbarConfigurationPage }) => {
        // Step 1: the four Bumpbar options and the Save control (never clicked).
        await bumpbarConfigurationPage.goto();
        for (const option of BUMPBAR_OPTIONS)
          await expect(bumpbarConfigurationPage.option(option), option).toBeVisible();
        await expect(bumpbarConfigurationPage.saveButton).toBeVisible();
      },
    );
  });

  test.describe('Master Retailer (Distribu-HQ selected)', () => {
    test.use(useRole('master_retailer'));

    test(
      '01-BMP-CFG-03: Bumpbar Configuration is not valid for HQ',
      { tag: ['@smoke'], annotation: { type: 'tc', description: '01-BMP-CFG-03' } },
      async ({ bumpbarConfigurationPage }) => {
        // Step 1: direct URL → "This option is not valid for HQ".
        await bumpbarConfigurationPage.goto();
        await expect(bumpbarConfigurationPage.notValidForHq).toBeVisible();

        // Step 2: no configuration controls are rendered.
        await expect(bumpbarConfigurationPage.heading).toHaveCount(0);
        await expect(bumpbarConfigurationPage.moduleOnHeading).toHaveCount(0);
        await expect(bumpbarConfigurationPage.formControls).toHaveCount(0);
      },
    );
  });

  test.describe('Sub Retailer 1 (Evolve)', () => {
    test.use(useRole('sub_retailer_1'));

    test(
      '01-BMP-CFG-06: sub_retailer_1 has no Bumpbar Configuration',
      { annotation: { type: 'tc', description: '01-BMP-CFG-06' } },
      async ({ bumpbarConfigurationPage }) => {
        // Step 1: direct URL → HTTP 200, the "not activated" message, no settings form, no error page.
        expect(await bumpbarConfigurationPage.visitForStatus()).toBe(200);
        await expect(bumpbarConfigurationPage.heading).toBeVisible();
        await expect(bumpbarConfigurationPage.notActivatedText).toBeVisible();
        await expect(bumpbarConfigurationPage.supportPhoneText).toBeVisible();
        await expect(bumpbarConfigurationPage.moduleOnHeading).toHaveCount(0);
        await expect(bumpbarConfigurationPage.formControls).toHaveCount(0);
        await expect(bumpbarConfigurationPage.serverErrorPage).toHaveCount(0);
        await expect(bumpbarConfigurationPage.stackTraceText).toHaveCount(0);
      },
    );
  });

  test.describe('Signed out', () => {
    test.use(useAnonymous());

    test(
      '01-BMP-CFG-07: Anonymous access to Bumpbar Configuration redirects to login',
      { annotation: { type: 'tc', description: '01-BMP-CFG-07' } },
      async ({ loginPage, bumpbarConfigurationPage }) => {
        await bumpbarConfigurationPage.visit();
        await loginPage.expectShownFor(bumpbarConfigurationPage.path);
        await expect(bumpbarConfigurationPage.heading).toHaveCount(0);
        await expect(bumpbarConfigurationPage.moduleOnHeading).toHaveCount(0);
      },
    );
  });
});
