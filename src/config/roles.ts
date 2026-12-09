import path from 'node:path';
import { env } from './env';

/**
 * Role registry — drives multi-role authentication.
 *
 * Roles are declared in `.env` via TEST_ROLES=admin,standard,...
 * For each role, define <ROLE>_USERNAME and either <ROLE>_PASSWORD or a shared PASSWORD
 * (used when the role has no password of its own).
 * `npm run auth` logs every role in once and stores the session in
 * `.auth/<role>.json`; tests reuse it instead of logging in again.
 */
export interface Role {
  /** Lower-case role key, e.g. "admin" */
  name: string;
  username: string;
  password: string;
  /** Path to the saved Playwright storage state for this role */
  storageStatePath: string;
  /**
   * Company code to pick on `/Account/SelectRetailer` ("Select a Company") after login, read from the
   * optional `<ROLE>_COMPANY_CODE` variable. Empty → the only listed company is selected.
   */
  companyCode: string;
}

export const AUTH_DIR = path.resolve(process.cwd(), '.auth');

export function storageStateFor(roleName: string): string {
  return path.join(AUTH_DIR, `${roleName.toLowerCase()}.json`);
}

export function roleNames(): string[] {
  return env
    .get('TEST_ROLES', 'standard')
    .split(',')
    .map((r) => r.trim().toLowerCase())
    .filter(Boolean);
}

export function getRole(roleName: string): Role {
  const key = roleName
    .trim()
    .toUpperCase()
    .replace(/[^A-Z0-9]+/g, '_');
  const name = roleName.trim().toLowerCase();
  if (!roleNames().includes(name)) {
    throw new Error(
      `Role "${name}" is not listed in TEST_ROLES (${roleNames().join(', ')}). Add it to .env.`,
    );
  }
  return {
    name,
    username: env.require(`${key}_USERNAME`),
    // Role-specific password wins; otherwise fall back to the shared PASSWORD.
    password: env.get(`${key}_PASSWORD`) || env.require('PASSWORD'),
    storageStatePath: storageStateFor(name),
    companyCode: env.get(`${key}_COMPANY_CODE`),
  };
}

export function allRoles(): Role[] {
  return roleNames().map(getRole);
}

export const defaultRole = (): string => env.get('DEFAULT_ROLE', roleNames()[0] ?? 'standard');
