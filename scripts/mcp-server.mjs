#!/usr/bin/env node
/**
 * Launcher for the Playwright MCP server (referenced from .mcp.json).
 *
 * Why a launcher? `--secrets .env` makes Playwright MCP redact credential values
 * from everything it sends back to the AI, but the server crashes if .env does not
 * exist yet (fresh clone). This wrapper adds `--secrets .env` only when the file
 * exists, and forwards every other flag from .mcp.json unchanged.
 */
import fs from 'node:fs';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const CLI = path.join(ROOT, 'node_modules', '@playwright', 'mcp', 'cli.js');
const ENV_FILE = path.join(ROOT, '.env');

if (!fs.existsSync(CLI)) {
  console.error('[mcp] @playwright/mcp is not installed. Run: npm ci');
  process.exit(1);
}

const args = [CLI, ...process.argv.slice(2)];
if (fs.existsSync(ENV_FILE)) {
  args.push('--secrets', ENV_FILE);
} else {
  // stderr only — stdout is the MCP protocol channel
  console.error(
    '[mcp] WARNING: .env not found — credentials will not be redacted. Create it: cp .env.example .env (PowerShell: Copy-Item .env.example .env)',
  );
}

const child = spawn(process.execPath, args, { stdio: 'inherit', cwd: ROOT });
const forward = (sig) => () => child.kill(sig);
process.on('SIGINT', forward('SIGINT'));
process.on('SIGTERM', forward('SIGTERM'));
child.on('exit', (code, signal) => process.exit(signal ? 1 : (code ?? 0)));
