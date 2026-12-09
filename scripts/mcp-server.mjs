#!/usr/bin/env node
/**
 * Launcher for the Playwright MCP server (referenced from .mcp.json).
 *
 * Why a launcher? `--secrets <file>` makes Playwright MCP redact credential values
 * from everything it sends back to the AI, but the server crashes if the file does not
 * exist yet (fresh clone). This wrapper builds a CREDENTIALS-ONLY secrets file from .env
 * and forwards every other flag from .mcp.json unchanged.
 *
 * Credentials-only: Playwright MCP redacts every occurrence of every secret value. Short
 * non-secret values such as POST_LOGIN_PATH=/ or ENV_NAME=qa would otherwise blank out every
 * "/" and "qa" in URLs and snapshots. Only keys that look like credentials are passed:
 * *_USERNAME, *PASSWORD*, *SECRET*, *TOKEN*, *API_KEY*, *PRIVATE*, *COOKIE*.
 * The file lives in the gitignored .playwright-mcp/ folder and is rewritten on every start.
 */
import fs from 'node:fs';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import dotenv from 'dotenv';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const CLI = path.join(ROOT, 'node_modules', '@playwright', 'mcp', 'cli.js');
const ENV_FILE = path.join(ROOT, '.env');
const SECRETS_FILE = path.join(ROOT, '.playwright-mcp', 'secrets.env');
const CREDENTIAL_KEY = /(_USERNAME$|PASSWORD|SECRET|TOKEN|API_KEY|PRIVATE|COOKIE)/i;

if (!fs.existsSync(CLI)) {
  console.error('[mcp] @playwright/mcp is not installed. Run: npm ci');
  process.exit(1);
}

/** Writes .playwright-mcp/secrets.env with credential keys only; returns false if none. */
function writeCredentialsFile() {
  const parsed = dotenv.parse(fs.readFileSync(ENV_FILE));
  const lines = Object.entries(parsed)
    .filter(([k, v]) => CREDENTIAL_KEY.test(k) && v)
    // dotenv keeps single-quoted and backtick-quoted values literal (no escape processing).
    .map(([k, v]) => `${k}=${v.includes("'") ? `\`${v}\`` : `'${v}'`}`);
  if (!lines.length) return false;
  fs.mkdirSync(path.dirname(SECRETS_FILE), { recursive: true });
  fs.writeFileSync(SECRETS_FILE, lines.join('\n') + '\n', { mode: 0o600 });
  return true;
}

const args = [CLI, ...process.argv.slice(2)];
if (fs.existsSync(ENV_FILE) && writeCredentialsFile()) {
  args.push('--secrets', SECRETS_FILE);
} else {
  // stderr only — stdout is the MCP protocol channel
  console.error(
    '[mcp] WARNING: no credentials found in .env — nothing will be redacted. Create it: cp .env.example .env (PowerShell: Copy-Item .env.example .env)',
  );
}

const child = spawn(process.execPath, args, { stdio: 'inherit', cwd: ROOT });
const forward = (sig) => () => child.kill(sig);
process.on('SIGINT', forward('SIGINT'));
process.on('SIGTERM', forward('SIGTERM'));
child.on('exit', (code, signal) => process.exit(signal ? 1 : (code ?? 0)));
