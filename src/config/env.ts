import path from 'node:path';
import dotenv from 'dotenv';

/**
 * Typed, validated access to environment variables.
 * Values come from `.env` locally and from CI secrets in pipelines.
 * Never hard-code URLs or credentials in tests — read them from here.
 */
/**
 * Opt-ins for state-changing tests. Read BEFORE `.env` is loaded: approval is per run, so `.env` must not grant it.
 * `ALLOW_HOUSTON_MUTATION` covers `@houston-mutation` (Distribu-Houston, or anything propagating from
 * Distribu-HQ) and the remaining cross-company `@cascade` tests; `ALLOW_CWC_WRITES` covers `@writes-cwc`
 * (Cake & Wedding Cottage only). Neither grants the other.
 */
export const allowHoustonMutation = process.env.ALLOW_HOUSTON_MUTATION === '1';
export const allowCwcWrites = process.env.ALLOW_CWC_WRITES === '1';

dotenv.config({ path: path.resolve(process.cwd(), '.env'), quiet: true });

function optional(name: string, fallback = ''): string {
  const value = process.env[name];
  return value === undefined || value.trim() === '' ? fallback : value.trim();
}

function required(name: string): string {
  const value = optional(name);
  if (!value) {
    throw new Error(
      `Missing required environment variable "${name}". Create .env from the template ` +
        '(bash: cp .env.example .env · PowerShell: Copy-Item .env.example .env), fill it in, ' +
        'then run: npm run preflight',
    );
  }
  return value;
}

function toInt(name: string, fallback: number): number {
  const raw = optional(name);
  const parsed = Number.parseInt(raw, 10);
  return Number.isFinite(parsed) ? parsed : fallback;
}

export const env = {
  get baseUrl(): string {
    return required('BASE_URL').replace(/\/+$/, '');
  },
  loginPath: optional('LOGIN_PATH', '/login'),
  postLoginPath: optional('POST_LOGIN_PATH', '/'),
  envName: optional('ENV_NAME', 'local'),
  headless: optional('HEADLESS', 'true').toLowerCase() !== 'false',
  actionTimeout: toInt('ACTION_TIMEOUT', 10_000),
  navigationTimeout: toInt('NAVIGATION_TIMEOUT', 30_000),
  workers: optional('WORKERS') ? toInt('WORKERS', 1) : undefined,
  isCI: Boolean(process.env.CI),
  /** Raw accessor for role credentials and project-specific variables. */
  get: optional,
  require: required,
} as const;
