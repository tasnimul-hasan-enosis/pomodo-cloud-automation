#!/usr/bin/env node
/**
 * Prints test-environment facts for bug reports: OS, the Google Chrome version and
 * the viewport of the Playwright MCP browser (the browser used to walk bug steps).
 * Use these values instead of guessing.
 *
 *   node scripts/env-info.mjs
 */
import os from 'node:os';
import fs from 'node:fs';
import { chromium } from '@playwright/test';

function osName() {
  const release = os.release();
  if (process.platform === 'win32') {
    const build = Number(release.split('.')[2] || 0);
    return `Windows ${build >= 22000 ? '11' : '10'} (build ${release})`;
  }
  if (process.platform === 'darwin') return `macOS (Darwin ${release})`;
  return `Linux ${release}`;
}

async function chromeVersion() {
  try {
    // channel "chrome" = the installed Google Chrome, same as the MCP server (--browser chrome)
    const browser = await chromium.launch({ channel: 'chrome' });
    const version = browser.version();
    await browser.close();
    return `Google Chrome ${version}`;
  } catch {
    return 'Google Chrome — not installed (install it, or report `Unknown`)';
  }
}

function mcpViewport() {
  try {
    const args = JSON.parse(fs.readFileSync('.mcp.json', 'utf8')).mcpServers.playwright.args;
    const i = args.indexOf('--viewport-size');
    return i >= 0 ? args[i + 1] : 'default';
  } catch {
    return 'unknown';
  }
}

console.log(`OS: ${osName()}`);
console.log(`Browser: ${await chromeVersion()}`);
console.log(`Viewport: ${mcpViewport()} (Playwright MCP browser)`);
