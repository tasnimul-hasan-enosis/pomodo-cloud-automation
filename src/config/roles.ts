import path from 'node:path';
import { env } from './env';

/**
 * Role registry — drives multi-role authentication.
 *
 * Roles are declared in `.env` via TEST_ROLES=admin,standard,...
 * For each role, define <ROLE>_USERNAME and <ROLE>_PASSWORD.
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
    password: env.require(`${key}_PASSWORD`),
    storageStatePath: storageStateFor(name),
  };
}

export function allRoles(): Role[] {
  return roleNames().map(getRole);
}

export const defaultRole = (): string => env.get('DEFAULT_ROLE', roleNames()[0] ?? 'standard');
