#!/usr/bin/env node
/**
 * Pre-flight check — run before any stage that needs the live app or the test runner.
 * Prints ✔ / ⚠ / ✖ lines (never secret values) and exits 1 if anything blocks the work.
 *
 *   node scripts/preflight.mjs              → .env, roles, dependencies, BASE_URL reachable, sessions
 *   node scripts/preflight.mjs --offline    → skip the network check (e.g. stages 1–2)
 */
import fs from 'node:fs';
import https from 'node:https';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import dotenv from 'dotenv';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const offline = process.argv.includes('--offline');
const COPY_HINT =
  'Create it from the template — bash: cp .env.example .env · PowerShell: Copy-Item .env.example .env — then fill it in.';

const TLS_ERRORS = new Set([
  'CERT_HAS_EXPIRED',
  'DEPTH_ZERO_SELF_SIGNED_CERT',
  'SELF_SIGNED_CERT_IN_CHAIN',
  'UNABLE_TO_VERIFY_LEAF_SIGNATURE',
  'ERR_TLS_CERT_ALTNAME_INVALID',
]);

let blockers = 0;
const ok = (msg) => console.log(`✔ ${msg}`);
const warn = (msg) => console.log(`⚠ ${msg}`);
const bad = (msg) => {
  blockers++;
  console.log(`✖ ${msg}`);
};

// 1. .env
const envPath = path.join(ROOT, '.env');
if (!fs.existsSync(envPath)) {
  bad(`.env not found. ${COPY_HINT}`);
  finish();
}
const cfg = dotenv.parse(fs.readFileSync(envPath));
const baseUrl = (cfg.BASE_URL || '').trim().replace(/\/+$/, '');
if (!baseUrl) bad('BASE_URL is empty in .env (e.g. BASE_URL=https://staging.myapp.com).');
else {
  try {
    new URL(baseUrl);
    ok(`BASE_URL = ${baseUrl}`);
  } catch {
    bad(`BASE_URL "${baseUrl}" is not a valid URL (include https://).`);
  }
}

// 2. Roles
const roles = (cfg.TEST_ROLES || 'standard')
  .split(',')
  .map((r) => r.trim())
  .filter(Boolean);
for (const r of roles) {
  const key = r.toUpperCase().replace(/[^A-Z0-9]+/g, '_');
  // A role uses its own <ROLE>_PASSWORD, or falls back to the shared PASSWORD.
  const pwSource = cfg[`${key}_PASSWORD`]
    ? `${key}_PASSWORD`
    : cfg.PASSWORD
      ? 'PASSWORD (shared)'
      : '';
  if (cfg[`${key}_USERNAME`] && pwSource) ok(`role "${r}" credentials set (password: ${pwSource})`);
  else
    bad(
      `role "${r}": set ${key}_USERNAME and ${key}_PASSWORD (or a shared PASSWORD) in .env (listed in TEST_ROLES).`,
    );
}

// 3. Dependencies
for (const [pkg, label] of [
  ['@playwright/test', 'Playwright test runner'],
  ['@playwright/mcp', 'Playwright MCP server'],
]) {
  if (fs.existsSync(path.join(ROOT, 'node_modules', ...pkg.split('/')))) ok(`${label} installed`);
  else bad(`${label} missing — run: npm ci`);
}

// 4. Saved sessions (informational — the setup project refreshes them automatically)
const maxAgeMin = Number(cfg.AUTH_MAX_AGE_MINUTES || 60);
for (const r of roles) {
  const file = path.join(ROOT, '.auth', `${r.toLowerCase()}.json`);
  if (!fs.existsSync(file)) {
    warn(`no saved session for "${r}" yet — created on the next test run (or: npm run auth)`);
    continue;
  }
  const ageMin = Math.round((Date.now() - fs.statSync(file).mtimeMs) / 60_000);
  if (ageMin >= maxAgeMin)
    warn(`session for "${r}" is ${ageMin} min old — refreshed on the next run (or: npm run auth)`);
  else ok(`session for "${r}" is ${ageMin} min old`);
}

// 5. Reachability
if (!offline && baseUrl) {
  try {
    const res = await fetch(baseUrl, {
      method: 'GET',
      redirect: 'follow',
      signal: AbortSignal.timeout(15_000),
    });
    if (res.status >= 500) bad(`BASE_URL answered HTTP ${res.status} — the app looks down.`);
    else ok(`BASE_URL reachable (HTTP ${res.status})`);
  } catch (e) {
    const code = e.cause?.code || '';
    if (TLS_ERRORS.has(code)) {
      // Playwright (ignoreHTTPSErrors) and the MCP browser (--ignore-https-errors) accept this
      // certificate, so it is a warning, not a blocker — as long as the server itself answers.
      const status = await probeIgnoringCert(baseUrl);
      if (status === null)
        bad(`BASE_URL not reachable (TLS ${code}, and no answer without cert check).`);
      else if (status >= 500) bad(`BASE_URL answered HTTP ${status} — the app looks down.`);
      else {
        ok(`BASE_URL reachable (HTTP ${status}) with HTTPS errors ignored`);
        warn(
          `TLS certificate problem: ${code} — tests ignore it (ignoreHTTPSErrors); ask DevOps to fix it.`,
        );
      }
    } else {
      bad(
        `BASE_URL not reachable (${e.name === 'TimeoutError' ? 'timeout after 15 s' : code || e.message}). ` +
          'Is the app deployed and are you on the right network/VPN?',
      );
    }
  }
}

finish();

/** One GET with certificate verification off (this probe only); resolves to the status or null. */
function probeIgnoringCert(url) {
  return new Promise((resolve) => {
    const req = https.get(url, { rejectUnauthorized: false, timeout: 15_000 }, (res) => {
      res.resume();
      resolve(res.statusCode ?? null);
    });
    req.on('timeout', () => req.destroy());
    req.on('error', () => resolve(null));
  });
}

function finish() {
  console.log(
    blockers
      ? `\nPre-flight FAILED — ${blockers} blocker(s). Fix them before continuing.`
      : '\nPre-flight OK.',
  );
  process.exit(blockers ? 1 : 0);
}
