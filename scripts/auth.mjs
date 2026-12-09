#!/usr/bin/env node
/**
 * Cross-platform wrapper for the Playwright "setup" project (role logins).
 *
 *   npm run auth         → log in roles whose saved session is missing, old or no longer valid
 *   npm run auth:force   → log every role in again (same as FORCE_AUTH=1, but works in
 *                          PowerShell, cmd and bash)
 */
import fs from 'node:fs';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const CLI = path.join(ROOT, 'node_modules', '@playwright', 'test', 'cli.js');

if (!fs.existsSync(CLI)) {
  console.error('[auth] @playwright/test is not installed. Run: npm ci');
  process.exit(1);
}
const force = process.argv.includes('--force');
const child = spawn(process.execPath, [CLI, 'test', '--project=setup'], {
  cwd: ROOT,
  stdio: 'inherit',
  env: { ...process.env, QA_RUN_KIND: 'verify', ...(force ? { FORCE_AUTH: '1' } : {}) },
});
child.on('exit', (code) => process.exit(code ?? 1));
