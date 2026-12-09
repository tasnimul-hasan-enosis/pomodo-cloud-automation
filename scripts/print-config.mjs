#!/usr/bin/env node
/**
 * Prints the NON-SECRET configuration from .env so agents can learn the base URL,
 * role names, etc. without ever reading the .env file (which holds passwords).
 * Any key containing PASSWORD / SECRET / TOKEN / API_KEY / PRIVATE / COOKIE is masked.
 *
 *   node scripts/print-config.mjs
 */
import fs from 'node:fs';
import dotenv from 'dotenv';

if (!fs.existsSync('.env')) {
  console.error(
    'No .env file found. Create it from the template — bash: cp .env.example .env · PowerShell: Copy-Item .env.example .env — then fill in your values.',
  );
  process.exit(1);
}

const parsed = dotenv.parse(fs.readFileSync('.env'));
const SECRET = /PASSWORD|SECRET|TOKEN|API_KEY|PRIVATE|COOKIE/i;
const roles = (parsed.TEST_ROLES || 'standard')
  .split(',')
  .map((r) => r.trim())
  .filter(Boolean);

const out = {};
for (const [k, v] of Object.entries(parsed)) {
  if (SECRET.test(k)) out[k] = v ? '******** (set — use MCP secret name)' : '(NOT SET)';
  else out[k] = v;
}

console.log('# Non-secret configuration (.env)');
for (const [k, v] of Object.entries(out)) console.log(`${k}=${v}`);
console.log('\n# Roles and their MCP secret names');
for (const r of roles) {
  const key = r.toUpperCase().replace(/[^A-Z0-9]+/g, '_');
  // A role uses its own <ROLE>_PASSWORD, or falls back to the shared PASSWORD.
  const pwName = parsed[`${key}_PASSWORD`] ? `${key}_PASSWORD` : parsed.PASSWORD ? 'PASSWORD' : '';
  const ok = parsed[`${key}_USERNAME`] && pwName;
  console.log(
    `- ${r}: ${key}_USERNAME / ${pwName || `${key}_PASSWORD`} ${ok ? '✔ configured' : '✖ missing'}`,
  );
}
