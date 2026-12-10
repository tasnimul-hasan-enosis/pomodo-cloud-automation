#!/usr/bin/env node
/**
 * Safe, cross-platform file operations for the QA workflow (no rm/mv/Move-Item needed).
 * Every command is restricted to specific qa/ paths and is idempotent, so an interrupted
 * skill can simply run the same command again.
 *
 *   node scripts/qa-files.mjs tick <spec-file:line>
 *       Tick the "- [ ] `spec:line`" failure in the LATEST run of qa/execution/execution-log.md
 *       (triage does this right after each failure is handled, so a resumed triage skips it).
 *
 *   node scripts/qa-files.mjs discard <path>
 *       Delete a qa/test-cases/*.proposed.md proposal, or a qa/bugs/drafts/BUG-DRAFT-NNN.md draft
 *       (add --with-attachments to also delete qa/bugs/attachments/BUG-DRAFT-NNN/).
 *
 *   node scripts/qa-files.mjs promote-bug prepare <BUG-DRAFT-NNN> --by "<QA name>" --name <module>-<slug>
 *       Step 1 of promoting an APPROVED draft. Picks the next BUG-NNN (or reuses the one chosen by
 *       an earlier, interrupted attempt), copies the attachments to qa/bugs/attachments/BUG-NNN/
 *       with renamed files, and rewrites the draft in place: IDs/paths → BUG-NNN, Verification
 *       status → Verified, plus a "Promoted from" Tracking line.
 *       --name is the searchable suffix of the verified file: lower-case <module>-<2-3-word-slug>, e.g.
 *       `rtl-retailer-bypass` → qa/bugs/verified/BUG-001-rtl-retailer-bypass.md (module = the TC/REQ area code).
 *       The skill then writes qa/bugs/verified/BUG-NNN-<module>-<slug>.md with the Write tool (Claude Code asks
 *       the QA engineer for permission — that second gate is intentional).
 *
 *   node scripts/qa-files.mjs promote-bug finish <BUG-DRAFT-NNN>
 *       Step 3: checks that the verified report exists, then deletes the draft and the old
 *       BUG-DRAFT-NNN attachments folder.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const BUGS = path.join(ROOT, 'qa', 'bugs');
const DRAFTS = path.join(BUGS, 'drafts');
const VERIFIED = path.join(BUGS, 'verified');
const ATTACH = path.join(BUGS, 'attachments');
const LOG = path.join(ROOT, 'qa', 'execution', 'execution-log.md');

const rel = (p) => path.relative(ROOT, p).replace(/\\/g, '/');
const die = (msg) => {
  console.error(`[qa-files] ${msg}`);
  process.exit(1);
};
const today = () => new Date().toISOString().slice(0, 10);
const writeAtomic = (file, content) => {
  const tmp = `${file}.${process.pid}.tmp`;
  fs.writeFileSync(tmp, content);
  fs.renameSync(tmp, file);
};

function tick(target) {
  if (!target) die('usage: tick <spec-file:line>');
  if (!fs.existsSync(LOG)) die(`${rel(LOG)} not found`);
  const lines = fs.readFileSync(LOG, 'utf8').split('\n');
  const runStart = lines.findLastIndex((l) => l.startsWith('## RUN-'));
  if (runStart < 0) die('no run entry found in the execution log');
  const needle = `\`${target.replace(/\\/g, '/')}\``;
  for (let i = runStart; i < lines.length; i++) {
    if (i > runStart && lines[i].startsWith('## RUN-')) break;
    if (lines[i].includes(needle)) {
      if (lines[i].startsWith('- [x]')) return console.log(`[qa-files] already ticked: ${target}`);
      if (lines[i].startsWith('- [ ]')) {
        lines[i] = lines[i].replace('- [ ]', '- [x]');
        writeAtomic(LOG, lines.join('\n'));
        return console.log(`[qa-files] ticked ${target} in ${lines[runStart].slice(3)}`);
      }
    }
  }
  die(`no "- [ ] ${needle}" item in the latest run (${lines[runStart].slice(3)})`);
}

function discard(target, withAttachments) {
  if (!target) die('usage: discard <path> [--with-attachments]');
  const abs = path.resolve(ROOT, target);
  const r = rel(abs);
  const isProposal = /^qa\/test-cases\/[^/]+\.proposed\.md$/.test(r);
  const draft = r.match(/^qa\/bugs\/drafts\/(BUG-DRAFT-\d{3,})\.md$/);
  if (!isProposal && !draft)
    die('discard only accepts qa/test-cases/*.proposed.md or qa/bugs/drafts/BUG-DRAFT-NNN.md');
  if (fs.existsSync(abs)) fs.rmSync(abs);
  console.log(`[qa-files] removed ${r}`);
  if (draft && withAttachments) {
    const dir = path.join(ATTACH, draft[1]);
    if (fs.existsSync(dir)) fs.rmSync(dir, { recursive: true });
    console.log(`[qa-files] removed ${rel(dir)}/`);
  }
}

function nextBugId() {
  const used = fs.existsSync(VERIFIED)
    ? fs
        .readdirSync(VERIFIED)
        .map((f) => f.match(/^BUG-(\d+)(?:-[a-z0-9-]+)?\.md$/)?.[1])
        .filter(Boolean)
        .map(Number)
    : [];
  const attachUsed = fs.existsSync(ATTACH)
    ? fs
        .readdirSync(ATTACH)
        .map((f) => f.match(/^BUG-(\d+)$/)?.[1])
        .filter(Boolean)
        .map(Number)
    : [];
  return `BUG-${String(Math.max(0, ...used, ...attachUsed) + 1).padStart(3, '0')}`;
}

const NAME_RE = /^[a-z0-9]{2,8}(?:-[a-z0-9]+){2,3}$/;

function promotePrepare(draftId, by, name) {
  if (!/^BUG-DRAFT-\d{3,}$/.test(draftId || ''))
    die('usage: promote-bug prepare BUG-DRAFT-NNN --by "<QA name>" --name <module>-<slug>');
  if (!by) die('--by "<QA name>" is required (who approved the bug)');
  if (!NAME_RE.test(name || ''))
    die('--name <module>-<2-3-word-slug> is required, lower-case, e.g. rtl-retailer-bypass');
  const draftFile = path.join(DRAFTS, `${draftId}.md`);
  if (!fs.existsSync(draftFile)) die(`${rel(draftFile)} not found`);
  let text = fs.readFileSync(draftFile, 'utf8');

  // Reuse the ID from an earlier interrupted attempt so we never burn two numbers.
  const previous = text.match(/^- Promoted from: .*→ (BUG-\d+)/m)?.[1];
  const bugId = previous || nextBugId();

  const oldDir = path.join(ATTACH, draftId);
  const newDir = path.join(ATTACH, bugId);
  if (fs.existsSync(oldDir)) {
    fs.mkdirSync(newDir, { recursive: true });
    for (const f of fs.readdirSync(oldDir)) {
      const target = path.join(newDir, f.split(draftId).join(bugId));
      if (!fs.existsSync(target)) fs.copyFileSync(path.join(oldDir, f), target);
    }
  }

  if (!previous) {
    text = text.split(draftId).join(bugId);
    if (!/^- Verification status:/m.test(text))
      text = `${text.trimEnd()}\n- Verification status:\n`;
    text = text.replace(
      /^- Verification status:.*$/m,
      `- Verification status: Verified by ${by} on ${today()}`,
    );
    text = text.replace(
      /^(- Verification status:.*)$/m,
      `$1\n- Promoted from: ${draftId} on ${today()} → ${bugId}`,
    );
    writeAtomic(draftFile, text);
  }
  console.log(`[qa-files] prepared ${draftId} → ${bugId}`);
  console.log(`  attachments: ${rel(newDir)}/`);
  console.log(
    `  NEXT: write qa/bugs/verified/${bugId}-${name}.md with the exact content of ${rel(draftFile)},`,
  );
  console.log(`        then run: node scripts/qa-files.mjs promote-bug finish ${draftId}`);
}

function promoteFinish(draftId) {
  if (!/^BUG-DRAFT-\d{3,}$/.test(draftId || '')) die('usage: promote-bug finish BUG-DRAFT-NNN');
  const marker = new RegExp(`^- Promoted from: ${draftId} .*→ (BUG-\\d+)`, 'm');
  const verified = fs.existsSync(VERIFIED)
    ? fs
        .readdirSync(VERIFIED)
        .find((f) => marker.test(fs.readFileSync(path.join(VERIFIED, f), 'utf8')))
    : undefined;
  if (!verified)
    die(
      `no report in qa/bugs/verified/ carries "Promoted from: ${draftId}" — write it first (see prepare output)`,
    );
  const draftFile = path.join(DRAFTS, `${draftId}.md`);
  if (fs.existsSync(draftFile)) fs.rmSync(draftFile);
  const oldDir = path.join(ATTACH, draftId);
  if (fs.existsSync(oldDir)) fs.rmSync(oldDir, { recursive: true });
  console.log(
    `[qa-files] promotion complete: qa/bugs/verified/${verified} (draft + old attachments removed)`,
  );
}

const [cmd, ...args] = process.argv.slice(2);
const flag = (name) => {
  const i = args.indexOf(name);
  return i >= 0 ? args[i + 1] : undefined;
};
switch (cmd) {
  case 'tick':
    tick(args[0]);
    break;
  case 'discard':
    discard(args[0], args.includes('--with-attachments'));
    break;
  case 'promote-bug':
    if (args[0] === 'prepare') promotePrepare(args[1], flag('--by'), flag('--name'));
    else if (args[0] === 'finish') promoteFinish(args[1]);
    else die('usage: promote-bug <prepare|finish> BUG-DRAFT-NNN');
    break;
  default:
    console.log(fs.readFileSync(fileURLToPath(import.meta.url), 'utf8').split('*/')[0]);
    process.exit(cmd ? 1 : 0);
}
