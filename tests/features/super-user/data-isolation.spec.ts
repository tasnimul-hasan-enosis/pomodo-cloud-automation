import { test, expect, useAnonymous, useRole } from '../../../src/fixtures/test';
import { CompanyDetailPage } from '../../../src/pages/company-detail.page';
import { HomePage } from '../../../src/pages/home.page';
import { UsersPage } from '../../../src/pages/users.page';
import type { AccessResult } from '../../../src/pages/base.page';
import { COMPANIES, PORTAL_PATHS } from './super-user.data';

const { distribuHq, evolve, cakeAndWeddingCottage: cwc } = COMPANIES;

/**
 * qa/test-cases/super-user-portal.test-cases.md — 03-SU-DET-10 and 06-SU-ACC-07..09. All requests are read only.
 * Kept in one file because trace / video / screenshot can only be switched off per file: they would store
 * password hashes, product keys and personal data. Assertions use statuses, counts and booleans only.
 * Known defects: BUG-035 (06-SU-ACC-07), BUG-036 (06-SU-ACC-08), BUG-037 (03-SU-DET-10).
 */
test.use({ trace: 'off', video: 'off', screenshot: 'off' });

/** The request is refused: login redirect, 401/403 or `Success: false`. */
const isRefused = (access: AccessResult): boolean => access.denied || access.success === false;

test.describe('Group 03 - Company details', { tag: ['@regression', '@su'] }, () => {
  test.use(useRole('super_user'));

  test(
    '03-SU-DET-10: Company page does not receive user password data',
    { annotation: { type: 'tc', description: '03-SU-DET-10' } },
    async ({ companyListingPage: listing }) => {
      test.setTimeout(120_000);
      await listing.goto();
      await listing.search({ name: distribuHq.name });

      // Step 1: open Distribu-HQ → the company data holds no filled credential field.
      const filled = await listing.openCompanyAndCountCredentials(distribuHq.name);
      expect(filled.received, 'company data received').toBe(true);
      expect.soft(filled.passwordHash, 'records with a password hash').toBe(0);
      expect.soft(filled.securityStamp, 'records with a security stamp').toBe(0);
      expect.soft(filled.pointOfSalePassword, 'records with a point-of-sale password').toBe(0);
    },
  );
});

test.describe('Group 06 - Portal access control', { tag: ['@regression', '@su'] }, () => {
  test.use(useAnonymous());

  test(
    "06-SU-ACC-07: Retailer roles cannot read another company's users",
    { annotation: { type: 'tc', description: '06-SU-ACC-07' } },
    async ({ asRole }) => {
      test.setTimeout(240_000);
      const checks = [
        { role: 'non_tech_user', others: [distribuHq, evolve] },
        { role: 'tech_user', others: [distribuHq, evolve] },
        { role: 'sub_retailer_1', others: [cwc] },
      ];
      for (const { role, others } of checks) {
        await test.step(role, async () => {
          const users = new UsersPage(await asRole(role));
          const captured = await users.openAndCaptureUsersRequest();
          // Control: the repeated request is valid, so a refusal below is about the company.
          const own = await users.repeatUsersRequest(captured);
          const answers: Array<[string, AccessResult]> = [];
          for (const { id, name } of others)
            answers.push([name, await users.repeatUsersRequest(captured, id)]);
          // No user data may be left on screen for failure artifacts.
          await users.page.close();

          expect(own.success, `${role}: own company's users are readable`).toBe(true);
          for (const [name, access] of answers) {
            const what = `${role}, users of ${name}`;
            expect.soft(isRefused(access), `${what}: refused (HTTP ${access.status})`).toBe(true);
            expect.soft(access.records, `${what}: records returned`).toBe(0);
          }
        });
      }
    },
  );

  test(
    "06-SU-ACC-08: Retailer roles cannot read another company's registers or accounting settings",
    { annotation: { type: 'tc', description: '06-SU-ACC-08' } },
    async ({ asRole }) => {
      test.setTimeout(120_000);
      for (const role of ['sub_retailer_1', 'master_retailer']) {
        await test.step(role, async () => {
          const page = await asRole(role);
          // Control: the session is signed in, so a login redirect below is a real refusal.
          await new HomePage(page).goto();
          const company = new CompanyDetailPage(page, cwc.id);
          const answers: Array<[string, AccessResult]> = [
            ['registers', await company.requestRegisters()],
            ['accounting', await company.requestAccountingDepartments()],
          ];
          for (const [name, access] of answers) {
            const what = `${role}, ${name} of ${cwc.name}`;
            expect.soft(isRefused(access), `${what}: refused (HTTP ${access.status})`).toBe(true);
            expect.soft(access.records, `${what}: records returned`).toBe(0);
          }
        });
      }
    },
  );

  test(
    '06-SU-ACC-09: Portal pages and data requests are refused without Super User rights',
    { annotation: { type: 'tc', description: '06-SU-ACC-09' } },
    async ({ page: anonymousPage, asRole }) => {
      test.setTimeout(240_000);
      const signedIn = ['tech_user', 'non_tech_user', 'master_retailer', 'sub_retailer_1'].map(
        (role) => ({
          name: role,
          open: async () => {
            const page = await asRole(role);
            // Control: the session is signed in, so a login redirect below is a real refusal.
            await new HomePage(page).goto();
            return page;
          },
        }),
      );
      const sessions = [{ name: 'not signed in', open: async () => anonymousPage }, ...signedIn];
      for (const { name: role, open } of sessions) {
        await test.step(role, async () => {
          const page = await open();
          const portal = new CompanyDetailPage(page, cwc.id);

          // Step 1: portal pages → redirect to login (or 401/403), no portal data.
          for (const path of PORTAL_PATHS) {
            const access = await portal.requestPortalPage(path);
            expect.soft(access.denied, `${role}, ${path}: HTTP ${access.status}`).toBe(true);
            expect.soft(access.bytes, `${role}, ${path}: bytes returned`).toBe(0);
          }

          // Step 2: portal data requests → same refusal, empty body.
          for (const [name, access] of Object.entries(await portal.requestPortalData())) {
            expect.soft(access.denied, `${role}, ${name}: HTTP ${access.status}`).toBe(true);
            expect.soft(access.bytes, `${role}, ${name}: bytes returned`).toBe(0);
          }
        });
      }
    },
  );
});
