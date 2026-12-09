import { test, expect, useAnonymous, useRole } from '../../../src/fixtures/test';
import { getRole } from '../../../src/config/roles';
import { InactivityWarningComponent } from '../../../src/components/session-overlays.component';
import { CompanyListingPage } from '../../../src/pages/company-listing.page';
import { HomePage } from '../../../src/pages/home.page';
import { WelcomePage } from '../../../src/pages/welcome.page';
import { SUPER_USER_DISPLAY_NAME } from './super-user.data';

/** qa/test-cases/super-user-portal.test-cases.md — Group 01 - Login and portal navigation. */
test.describe('Group 01 - Login and portal navigation', { tag: ['@regression', '@su'] }, () => {
  test.describe('signed out', () => {
    test.use(useAnonymous());

    test(
      '01-SU-NAV-01: Super User lands on System Administration after login',
      { tag: ['@smoke'], annotation: { type: 'tc', description: '01-SU-NAV-01' } },
      async ({ loginPage, companyListingPage, page }) => {
        // Step 1: standard login page, sign in as Super User.
        await loginPage.goto();
        expect(await loginPage.signIn(getRole('super_user'))).toBe('signed-in');
        await expect(page).toHaveURL(/\/Admin\/Index/);
        await expect(page).toHaveTitle(CompanyListingPage.TITLE);
        await companyListingPage.expectLoaded();

        // Step 2: the retailer dashboard is not shown.
        await expect(page).not.toHaveTitle(HomePage.TITLE);
      },
    );
  });

  test.describe('signed in as Super User', () => {
    test.use(useRole('super_user'));

    test(
      '01-SU-NAV-02: Portal navbar links open their pages',
      { tag: ['@smoke'], annotation: { type: 'tc', description: '01-SU-NAV-02' } },
      async ({ companyListingPage, adminOptionsPage, globalSettingsPage, page }) => {
        await companyListingPage.goto();
        const navbar = companyListingPage.navbar;

        // Step 1: Home, Options, Global Settings and the user menu with the user's name.
        await expect(navbar.link('Home')).toBeVisible();
        await expect(navbar.link('Options')).toBeVisible();
        await expect(navbar.link('Global Settings')).toBeVisible();
        await expect(navbar.userMenu.toggle).toBeVisible();
        await expect(navbar.userMenu.label(SUPER_USER_DISPLAY_NAME)).toBeVisible();

        // Step 2: Options.
        await navbar.goTo('Options');
        await expect(page).toHaveURL(/\/Admin\/Options$/);
        await adminOptionsPage.expectLoaded();

        // Step 3: Global Settings.
        await navbar.goTo('Global Settings');
        await expect(page).toHaveURL(/\/Admin\/GlobalSettings$/);
        await globalSettingsPage.expectLoaded();

        // Step 4: Home.
        await navbar.goTo('Home');
        await expect(page).toHaveURL(/\/Admin\/Index$/);
        await companyListingPage.expectLoaded();
      },
    );

    test(
      '01-SU-NAV-03: Inactivity Warning keeps or ends the Super User session',
      { annotation: { type: 'tc', description: '01-SU-NAV-03' } },
      async ({ signInAs }) => {
        // Fresh session: this test logs out, which must not touch the shared super_user session.
        const suPage = await signInAs('super_user');
        await suPage.clock.install();
        const listing = new CompanyListingPage(suPage);
        await listing.goto();
        const warning = new InactivityWarningComponent(suPage);

        // Step 1: 3 h 59 min idle → warning with Resume and Log Out.
        await warning.fastForwardToWarning();
        await warning.expectShown();

        // Step 2: Resume closes the modal; the user stays on /Admin/Index.
        await warning.resume();
        await expect(warning.title).toBeHidden();
        await expect(suPage).toHaveURL(/\/Admin\/Index/);

        // Step 3: idle again, Log Out → signed-out Welcome page (/).
        await warning.fastForwardToWarning();
        await warning.expectShown();
        await warning.logOut();
        await new WelcomePage(suPage).expectLoaded();
      },
    );
  });
});
