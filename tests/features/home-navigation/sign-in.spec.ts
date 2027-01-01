import { test, expect, useAnonymous } from '../../../src/fixtures/test';
import { env } from '../../../src/config/env';
import { getRole } from '../../../src/config/roles';
import { trackRequests } from '../../../src/fixtures/network';
import { HomePage } from '../../../src/pages/home.page';
import { LoginPage } from '../../../src/pages/login.page';
import { houstonStatus, restoreHoustonActive } from '../multi-retailer/houston-state';
import {
  COMPANIES,
  INACTIVE_ACCOUNT_MESSAGE,
  SIGN_IN_DATA,
  USER_MENU_LABELS,
  unknownEmail,
} from './home-navigation.data';

const { distribuHq } = COMPANIES;
const isRootPath = (url: URL): boolean => url.pathname === '/';

/**
 * qa/test-cases/home-navigation.test-cases.md — Group 01 - Sign-in page.
 * Lockout safety (QA decision Q-HOME-005): every invalid-login check uses an unknown e-mail; only
 * 01-HOME-SIN-13 types a wrong password for a real account (serial-state, one attempt, retries 0).
 * Every sign-in happens in the test's own signed-out context, so the stored `.auth` sessions stay valid.
 * 01-HOME-SIN-11 (cookie lifetime) lives in session-cookies.spec.ts: tracing must be off there.
 */
test.describe('Group 01 - Sign-in page', { tag: ['@regression', '@home'] }, () => {
  test.describe('Signed out at start', () => {
    test.use(useAnonymous());

    test(
      '01-HOME-SIN-01: Sign-in page shows all elements',
      { tag: ['@smoke'], annotation: { type: 'tc', description: '01-HOME-SIN-01' } },
      async ({ loginPage }) => {
        // Step 1: heading "Welcome back" and the paragraph under it.
        await loginPage.goto();
        await expect(loginPage.heading).toBeVisible();
        await expect(loginPage.subHeading).toBeVisible();

        // Step 2: form fields, show-password button, checkbox, Log in and both links.
        await expect(loginPage.usernameInput).toBeVisible();
        await expect(loginPage.passwordInput).toBeVisible();
        await expect(loginPage.showPasswordButton).toBeVisible();
        await expect(loginPage.keepMeLoggedInCheckbox).toBeVisible();
        await expect(loginPage.submitButton).toBeVisible();
        await expect(loginPage.forgotPasswordLink).toBeVisible();
        await expect(loginPage.contactSupportLink).toBeVisible();
      },
    );

    test(
      '01-HOME-SIN-02: Sign in as Tech User lands on the dashboard',
      { tag: ['@smoke'], annotation: { type: 'tc', description: '01-HOME-SIN-02' } },
      async ({ page, loginPage, homePage }) => {
        const { username, password } = getRole('tech_user');

        // Step 1: both fields hold the entered values (the password is only checked for non-empty).
        await loginPage.goto();
        await loginPage.fillCredentials(username, password);
        await expect(loginPage.usernameInput).toHaveValue(username);
        await expect(loginPage.passwordInput).not.toHaveValue('');

        // Step 2: Log in → `/` with the page title My Pomodo Dashboard.
        await loginPage.submit();
        await expect(page).toHaveURL(isRootPath, { timeout: 30_000 });
        await homePage.expectLoaded();
      },
    );

    test(
      '01-HOME-SIN-03: Sign in as Non-Tech User lands on the dashboard',
      { annotation: { type: 'tc', description: '01-HOME-SIN-03' } },
      async ({ page, loginPage, homePage }) => {
        // Step 1: non_tech_user credentials → `/` (My Pomodo Dashboard).
        const { username, password } = getRole('non_tech_user');
        await loginPage.goto();
        await loginPage.login(username, password);
        await expect(page).toHaveURL(isRootPath, { timeout: 30_000 });
        await homePage.expectLoaded();
      },
    );

    test(
      '01-HOME-SIN-04: Sign in as Master Retailer lands on the dashboard',
      { tag: ['@smoke'], annotation: { type: 'tc', description: '01-HOME-SIN-04' } },
      async ({ page, loginPage, selectCompanyPage, homePage }) => {
        // Step 1: master_retailer → Select a Company with the dishq / Distribu-HQ row.
        const { username, password } = getRole('master_retailer');
        await loginPage.goto();
        await loginPage.login(username, password);
        await selectCompanyPage.expectLoaded();
        await expect(selectCompanyPage.rowByCode(distribuHq.code)).toBeVisible({
          timeout: 30_000,
        });
        await expect(selectCompanyPage.rowByCode(distribuHq.code)).toContainText(distribuHq.name);

        // Step 2: Select in the Distribu-HQ row → `/` with "Tech Support Distribu-HQ".
        await selectCompanyPage.selectCompany(distribuHq.code);
        await expect(page).toHaveURL(isRootPath);
        await homePage.expectLoaded();
        await expect(
          homePage.navbar.userMenu.label(USER_MENU_LABELS.master_retailer),
        ).toBeVisible();
      },
    );

    test(
      '01-HOME-SIN-05: Sub Retailer signs in directly to the dashboard',
      { annotation: { type: 'tc', description: '01-HOME-SIN-05' } },
      async ({ page, loginPage, homePage }) => {
        // Step 1: sub_retailer_1 → `/` (My Pomodo Dashboard), no Select a Company.
        const { username, password } = getRole('sub_retailer_1');
        await loginPage.goto();
        await loginPage.login(username, password);
        await expect(page).toHaveURL(isRootPath, { timeout: 30_000 });
        await homePage.expectLoaded();
        await expect(page).not.toHaveTitle('Select a Company');

        // Step 2: the user menu toggle shows "Tech Support Evolve".
        await expect(homePage.navbar.userMenu.label(USER_MENU_LABELS.sub_retailer_1)).toBeVisible();
      },
    );

    test(
      '01-HOME-SIN-06: Super User lands on System Administration',
      { annotation: { type: 'tc', description: '01-HOME-SIN-06' } },
      async ({ page, loginPage, companyListingPage }) => {
        // Step 1: super_user → System Administration (`/Admin/Index`), extended timeout.
        const { username, password } = getRole('super_user');
        await loginPage.goto();
        await loginPage.login(username, password);
        await expect(page).toHaveURL(/\/Admin\/Index/, { timeout: 30_000 });
        await companyListingPage.expectLoaded();
      },
    );

    test(
      '01-HOME-SIN-07: Forgot password link opens the reset page',
      { annotation: { type: 'tc', description: '01-HOME-SIN-07' } },
      async ({ loginPage, forgotPasswordPage }) => {
        // Step 1: Forgot password? → `/Account/ForgotPassword` with heading, Email and Email Link
        // (never clicked: it sends a real e-mail).
        await loginPage.goto();
        await loginPage.openForgotPassword();
        await forgotPasswordPage.expectLoaded();
        await expect(forgotPasswordPage.heading).toBeVisible();
        await expect(forgotPasswordPage.emailInput).toBeVisible();
        await expect(forgotPasswordPage.emailLinkButton).toBeVisible();
      },
    );

    test(
      '01-HOME-SIN-08: Contact support link targets an external site',
      { annotation: { type: 'tc', description: '01-HOME-SIN-08' } },
      async ({ loginPage }) => {
        // Step 1: inspect target / href / rel — the link leaves the app origin in a new tab; nothing
        // is clicked, so the application page stays unchanged.
        await loginPage.goto();
        await expect(loginPage.contactSupportLink).toBeVisible();
        const href = await loginPage.contactSupportHref();
        expect(href, 'Contact support href').toMatch(/^https?:\/\//);
        expect(new URL(href).origin).not.toBe(new URL(env.baseUrl).origin);
        await expect(loginPage.contactSupportLink).toHaveAttribute('target', '_blank');
        await expect(loginPage.contactSupportLink).toHaveAttribute('rel', /noopener/);
        await loginPage.expectLoaded();
      },
    );

    test(
      '01-HOME-SIN-09: Show-password button is available next to Password',
      { annotation: { type: 'tc', description: '01-HOME-SIN-09' } },
      async ({ loginPage }) => {
        // Step 1: typed password is masked; the icon button is visible.
        await loginPage.goto();
        await loginPage.fillCredentials('', SIGN_IN_DATA.samplePassword);
        await expect(loginPage.passwordInput).toHaveAttribute('type', 'password');
        await expect(loginPage.showPasswordButton).toBeVisible();

        // Step 2: click → plain text.
        await loginPage.toggleShowPassword();
        await expect(loginPage.passwordInput).toHaveAttribute('type', 'text');
        await expect(loginPage.passwordInput).toHaveValue(SIGN_IN_DATA.samplePassword);

        // Step 3: click again → masked again.
        await loginPage.toggleShowPassword();
        await expect(loginPage.passwordInput).toHaveAttribute('type', 'password');
      },
    );

    test(
      '01-HOME-SIN-10: Keep me logged in checkbox can be toggled',
      { annotation: { type: 'tc', description: '01-HOME-SIN-10' } },
      async ({ loginPage }) => {
        // Step 1: check.
        await loginPage.goto();
        await loginPage.setKeepMeLoggedIn(true);
        await expect(loginPage.keepMeLoggedInCheckbox).toBeChecked();

        // Step 2: uncheck.
        await loginPage.setKeepMeLoggedIn(false);
        await expect(loginPage.keepMeLoggedInCheckbox).not.toBeChecked();
      },
    );

    test(
      '01-HOME-SIN-14: Unknown e-mail does not sign in',
      { annotation: { type: 'tc', description: '01-HOME-SIN-14' } },
      async ({ loginPage }) => {
        // Step 1: unknown e-mail (lockout safety, Q-HOME-005) → generic "Invalid login attempt.",
        // e-mail kept, password cleared, still on the sign-in page.
        const email = unknownEmail();
        await loginPage.goto();
        await loginPage.login(email, SIGN_IN_DATA.wrongPassword);
        await expect(loginPage.invalidLoginError).toBeVisible({ timeout: 30_000 });
        await expect(loginPage.invalidLoginError).toHaveText(LoginPage.INVALID_LOGIN);
        await loginPage.expectLoaded();
        await expect(loginPage.usernameInput).toHaveValue(email);
        await expect(loginPage.passwordInput).toHaveValue('');
      },
    );

    test(
      '01-HOME-SIN-15: Empty or partial form does not sign in',
      { annotation: { type: 'tc', description: '01-HOME-SIN-15' } },
      async ({ loginPage }) => {
        // Step 1: both empty → both required messages, still on the sign-in page.
        await loginPage.goto();
        await loginPage.submit();
        await expect(loginPage.emailRequiredMessage).toBeVisible();
        await expect(loginPage.passwordRequiredMessage).toBeVisible();
        await loginPage.expectLoaded();

        // Step 2: only Email Address → the Password required message.
        await loginPage.fillCredentials(SIGN_IN_DATA.partialEmail, '');
        await loginPage.submit();
        await expect(loginPage.passwordRequiredMessage).toBeVisible();
        await loginPage.expectLoaded();

        // Step 3: clear, only Password → the Email required message.
        await loginPage.clearForm();
        await loginPage.fillCredentials('', SIGN_IN_DATA.samplePassword);
        await loginPage.submit();
        await expect(loginPage.emailRequiredMessage).toBeVisible();
        await loginPage.expectLoaded();
      },
    );

    test(
      '01-HOME-SIN-16: Script payload in e-mail is not executed',
      { annotation: { type: 'tc', description: '01-HOME-SIN-16' } },
      async ({ page, loginPage, dialogs }) => {
        const loginPosts = trackRequests(page, 'POST', env.loginPath);

        // Step 1: payload → invalid-format message, no dialog, no POST, payload kept as plain text.
        await loginPage.goto();
        await loginPage.login(SIGN_IN_DATA.scriptPayload, SIGN_IN_DATA.samplePassword);
        await expect(loginPage.emailInvalidMessage).toBeVisible();
        await loginPage.expectLoaded();
        await expect(loginPage.usernameInput).toHaveValue(SIGN_IN_DATA.scriptPayload);
        expect(loginPosts, 'no POST /Account/Login').toEqual([]);
        expect(dialogs, 'no dialog opened by the payload').toEqual([]);
      },
    );

    test(
      '01-HOME-SIN-17: Double-click on Log in signs in once',
      { annotation: { type: 'tc', description: '01-HOME-SIN-17' } },
      async ({ page, loginPage, homePage, serverErrors }) => {
        const loginPosts = trackRequests(page, 'POST', env.loginPath);
        const { username, password } = getRole('tech_user');

        // Step 1: double-click Log in → one successful sign-in, no error.
        await loginPage.goto();
        await loginPage.fillCredentials(username, password);
        await loginPage.submitWithDoubleClick();
        await expect(page).toHaveURL(isRootPath, { timeout: 30_000 });
        await homePage.expectLoaded();
        await expect(loginPage.errorMessage).toBeHidden();
        expect(loginPosts, 'a single POST /Account/Login').toHaveLength(1);
        expect(serverErrors, 'no HTTP 5xx').toEqual([]);
      },
    );

    test(
      '01-HOME-SIN-18: E-mail with spaces and different case',
      { annotation: { type: 'tc', description: '01-HOME-SIN-18' } },
      async ({ page, loginPage, homePage }) => {
        const { username, password } = getRole('tech_user');
        const upperCase = username.toUpperCase();

        // Step 1: "  <E-MAIL>  " → the field holds no leading/trailing spaces; signs in to `/`.
        await loginPage.goto();
        await loginPage.fillCredentials(`  ${upperCase}  `, password);
        await expect(loginPage.usernameInput).toHaveValue(upperCase);
        await loginPage.submit();
        await expect(page).toHaveURL(isRootPath, { timeout: 30_000 });
        await homePage.expectLoaded();
      },
    );

    test(
      '01-HOME-SIN-19: Invalid e-mail format shows a validation message',
      { annotation: { type: 'tc', description: '01-HOME-SIN-19' } },
      async ({ page, loginPage }) => {
        const loginPosts = trackRequests(page, 'POST', env.loginPath);

        // Step 1: "qa-not-an-email" → format message, Email marked invalid, no POST, still on LOGIN_PATH.
        await loginPage.goto();
        await loginPage.login(SIGN_IN_DATA.invalidEmail, SIGN_IN_DATA.samplePassword);
        await expect(loginPage.emailInvalidMessage).toBeVisible();
        await expect(loginPage.usernameInput).toHaveAttribute('aria-invalid', 'true');
        await loginPage.expectLoaded();
        expect(loginPosts, 'no POST /Account/Login').toEqual([]);
      },
    );
  });

  test.describe('Distribu-Houston deactivated by the test (serial-state)', () => {
    // The sub_retailer_2 logins run on the anonymous `page`; Super User steps use asRole('super_user').
    test.use(useAnonymous());

    // Safety net for a timed-out test (its `finally` may not complete): restore the activation baseline.
    test.afterEach(async ({ asRole }, testInfo) => {
      if (testInfo.status === testInfo.expectedStatus) return;
      await restoreHoustonActive(await asRole('super_user'));
      testInfo.annotations.push({
        type: 'cleanup',
        description: 'Distribu-Houston Status Active + Enabled on again after a failed run',
      });
    });

    test(
      '01-HOME-SIN-12: Inactive company user cannot sign in',
      { tag: ['@houston-mutation'], annotation: { type: 'tc', description: '01-HOME-SIN-12' } },
      async ({ asRole, page, loginPage, homePage }) => {
        // Two Super User saves + reloads and two logins (each save 3-5 s on QA): per-test budget.
        test.slow();
        const subRetailer2 = getRole('sub_retailer_2');
        const superUserPage = await asRole('super_user');
        const status = houstonStatus(superUserPage);

        try {
          // Step 1: Super User switches off Enabled and Active of Distribu-Houston and saves.
          await status.set(false);
          await status.houston.openWithCompanyData();
          await status.houston.expectStatus(status.houston.enabledButton, false);
          await status.houston.expectStatus(status.houston.activeButton, false);

          // Step 2: fresh context → sub_retailer_2 stays on the login page.
          await loginPage.goto();
          await loginPage.login(subRetailer2.username, subRetailer2.password);
          await expect(loginPage.inactiveCompanyError).toBeVisible({ timeout: 30_000 });
          await loginPage.expectLoaded();
          await expect(page).not.toHaveTitle(HomePage.TITLE);

          // Step 3: the message begins "Your company's account is inactive" (full text asserted).
          await expect(loginPage.inactiveCompanyError).toHaveText(INACTIVE_ACCOUNT_MESSAGE);
        } finally {
          // Step 4 (always): Active, then Enabled, back on and saved; verified after reload.
          await restoreHoustonActive(superUserPage);
        }

        // Step 4: sub_retailer_2 signs in to My Pomodo Dashboard ("Tech Support Distribu-Houston").
        await loginPage.goto();
        expect(await loginPage.signIn(subRetailer2), 'sub_retailer_2 sign-in after restore').toBe(
          'signed-in',
        );
        await homePage.expectLoaded();
        await expect(homePage.navbar.userMenu.label(USER_MENU_LABELS.sub_retailer_2)).toBeVisible();
      },
    );
  });

  test.describe('Wrong password for a real account (serial-state, one attempt)', () => {
    // Lockout safety (Q-HOME-005): exactly one wrong attempt per run — never retried, never looped.
    test.describe.configure({ retries: 0 });
    test.use(useAnonymous());

    test(
      '01-HOME-SIN-13: Wrong password does not sign in',
      { tag: ['@cascade'], annotation: { type: 'tc', description: '01-HOME-SIN-13' } },
      async ({ page, loginPage, homePage }) => {
        const { username, password } = getRole('tech_user');

        // Step 1: one wrong password → "Invalid login attempt.", e-mail kept, password empty.
        await loginPage.goto();
        await loginPage.fillCredentials(username, SIGN_IN_DATA.wrongPassword);
        await loginPage.submit();
        await expect(loginPage.invalidLoginError).toBeVisible({ timeout: 30_000 });
        await expect(loginPage.invalidLoginError).toHaveText(LoginPage.INVALID_LOGIN);
        await loginPage.expectLoaded();
        await expect(loginPage.usernameInput).toHaveValue(username);
        await expect(loginPage.passwordInput).toHaveValue('');

        // Step 2: correct password → `/` (My Pomodo Dashboard): the account is not locked.
        await loginPage.fillCredentials(username, password);
        await loginPage.submit();
        await expect(page).toHaveURL(isRootPath, { timeout: 30_000 });
        await homePage.expectLoaded();
      },
    );
  });
});
