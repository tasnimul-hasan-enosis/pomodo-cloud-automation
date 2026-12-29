#!/usr/bin/env node
/**
 * Safe, cross-platform file operations for the QA workflow (no rm/mv/Move-Item needed).
 * Every command is restricted to specific qa/ paths and is idempotent, so an interrupted
 * skill can simply run the same command again.
 *
 * Bug layout (co-located folders — the report and ALL its evidence live together):
 *   qa/bugs/drafts/<PRIMARY-TC-ID>__BUG-DRAFT-NNN-<module>-<slug>/BUG-DRAFT-NNN.md
 *   qa/bugs/verified/<PRIMARY-TC-ID>__BUG-NNN-<module>-<slug>/BUG-NNN.md
 *   (+ BUG-NNN-1.png, BUG-NNN.mp4, optional redacted BUG-NNN-request-response.txt in the same folder;
 *    <PRIMARY-TC-ID> is `NO-TC` when the bug has no linked test case)
 *
 *   node scripts/qa-files.mjs tick <spec-file:line>
 *       Tick the "- [ ] `spec:line`" failure in the LATEST run of qa/execution/execution-log.md
 *       (triage does this right after each failure is handled, so a resumed triage skips it).
 *
 *   node scripts/qa-files.mjs discard <path|BUG-DRAFT-NNN>
 *       Delete a qa/test-cases/*.proposed.md proposal, or a whole draft bug folder (report + evidence).
 *       A draft is addressed by its folder, its BUG-DRAFT-NNN.md file or its BUG-DRAFT-NNN id.
 *       (--with-attachments is accepted and ignored: evidence is always inside the folder.)
 *
 *   node scripts/qa-files.mjs promote-bug prepare <BUG-DRAFT-NNN> --by "<QA name>" --name <module>-<slug>
 *       Step 1 of promoting an APPROVED draft. Refuses to continue if the draft folder holds a
 *       `*trace*.zip` (traces record cookies/logins — delete it first) or if any .md/.txt file in it
 *       contains a secret value from .env. Otherwise picks the next BUG-NNN (or reuses the one chosen by
 *       an earlier, interrupted attempt), creates qa/bugs/verified/<PRIMARY-TC-ID>__BUG-NNN-<name>/, copies
 *       the evidence into it with renamed files, and rewrites the draft in place: IDs/paths → BUG-NNN,
 *       Verification status → Verified, plus a "Promoted from" Tracking line.
 *       --name is the searchable suffix of the folder: lower-case <module>-<2-3-word-slug>, e.g.
 *       `rtl-retailer-bypass` (module = the TC/REQ area code).
 *       The skill then writes <verified folder>/BUG-NNN.md with the Write tool (Claude Code asks the
 *       QA engineer for permission — that second gate is intentional).
 *
 *   node scripts/qa-files.mjs promote-bug finish <BUG-DRAFT-NNN>
 *       Step 3: checks that the verified report exists, deletes the draft folder and regenerates
 *       qa/execution/traceability-matrix.md (npm run tc:export).
 */
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import dotenv from 'dotenv';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const BUGS = path.join(ROOT, 'qa', 'bugs');
const DRAFTS = path.join(BUGS, 'drafts');
const VERIFIED = path.join(BUGS, 'verified');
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

/** Bug folders under `root`: <PRIMARY-TC-ID|NO-TC>__<BUG-ID>-<module>-<slug>. */
const FOLDER_RE =
  /^(NO-TC|\d{2}-[A-Z0-9]+-[A-Z0-9]+-\d{2,})__(BUG-DRAFT-\d{3,}|BUG-\d{3,})(?:-([a-z0-9-]+))?$/;
function bugFolders(root) {
  if (!fs.existsSync(root)) return [];
  return fs
    .readdirSync(root, { withFileTypes: true })
    .filter((d) => d.isDirectory())
    .map((d) => ({ name: d.name, m: d.name.match(FOLDER_RE) }))
    .filter((x) => x.m)
    .map((x) => ({
      dir: path.join(root, x.name),
      name: x.name,
      tc: x.m[1],
      id: x.m[2],
      file: path.join(root, x.name, `${x.m[2]}.md`),
    }));
}
const findBug = (root, id) => bugFolders(root).find((b) => b.id === id);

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

function discard(target) {
  if (!target) die('usage: discard <path|BUG-DRAFT-NNN>');
  if (/^BUG-DRAFT-\d{3,}$/.test(target)) {
    const b = findBug(DRAFTS, target);
    if (!b) return console.log(`[qa-files] no draft folder for ${target} (already removed)`);
    fs.rmSync(b.dir, { recursive: true });
    return console.log(`[qa-files] removed ${rel(b.dir)}/`);
  }
  const abs = path.resolve(ROOT, target);
  const r = rel(abs);
  if (/^qa\/test-cases\/[^/]+\.proposed\.md$/.test(r)) {
    if (fs.existsSync(abs)) fs.rmSync(abs);
    return console.log(`[qa-files] removed ${r}`);
  }
  // draft folder, or the BUG-DRAFT-NNN.md inside it
  const m = r.match(/^qa\/bugs\/drafts\/([^/]+)(?:\/(BUG-DRAFT-\d{3,}\.md))?$/);
  if (m && FOLDER_RE.test(m[1]) && m[1].includes('__BUG-DRAFT-')) {
    const dir = path.join(DRAFTS, m[1]);
    if (fs.existsSync(dir)) fs.rmSync(dir, { recursive: true });
    return console.log(`[qa-files] removed ${rel(dir)}/`);
  }
  die(
    'discard only accepts qa/test-cases/*.proposed.md, a qa/bugs/drafts/<TC>__BUG-DRAFT-NNN-<module>-<slug>/ folder (or its .md), or a BUG-DRAFT-NNN id',
  );
}

function nextBugId() {
  const used = bugFolders(VERIFIED)
    .map((b) => Number(b.id.match(/^BUG-(\d+)$/)?.[1]))
    .filter(Boolean);
  return `BUG-${String(Math.max(0, ...used) + 1).padStart(3, '0')}`;
}

const NAME_RE = /^[a-z0-9]{2,8}(?:-[a-z0-9]+){2,3}$/;
const SECRET_KEY = /PASSWORD|SECRET|TOKEN|API_KEY|PRIVATE|COOKIE/i;

/** Names (never values) of .env secrets whose value appears in the given text files. */
function leakedSecrets(files) {
  const envFile = path.join(ROOT, '.env');
  if (!fs.existsSync(envFile)) return [];
  const secrets = Object.entries(dotenv.parse(fs.readFileSync(envFile))).filter(
    ([k, v]) => SECRET_KEY.test(k) && v.trim().length >= 4,
  );
  const hits = [];
  for (const f of files) {
    const text = fs.readFileSync(f, 'utf8');
    for (const [k, v] of secrets)
      if (text.includes(v)) hits.push(`${rel(f)} contains the value of ${k}`);
  }
  return hits;
}

function promotePrepare(draftId, by, name) {
  if (!/^BUG-DRAFT-\d{3,}$/.test(draftId || ''))
    die('usage: promote-bug prepare BUG-DRAFT-NNN --by "<QA name>" --name <module>-<slug>');
  if (!by) die('--by "<QA name>" is required (who approved the bug)');
  if (!NAME_RE.test(name || ''))
    die('--name <module>-<2-3-word-slug> is required, lower-case, e.g. rtl-retailer-bypass');
  const draft = findBug(DRAFTS, draftId);
  if (!draft || !fs.existsSync(draft.file))
    die(
      `no draft folder qa/bugs/drafts/<TC>__${draftId}-<module>-<slug>/ with ${draftId}.md found`,
    );

  // Promotion guard: traces record cookies / login posts, and secrets must never reach a verified report.
  const entries = fs.readdirSync(draft.dir);
  const traces = entries.filter((f) => /trace.*\.zip$/i.test(f));
  if (traces.length)
    die(
      `promotion blocked: ${traces.map((f) => `${rel(draft.dir)}/${f}`).join(', ')} — Playwright traces contain cookies and login traffic. Delete the trace file(s), then run prepare again.`,
    );
  const leaks = leakedSecrets(
    entries.filter((f) => /\.(md|txt)$/i.test(f)).map((f) => path.join(draft.dir, f)),
  );
  if (leaks.length)
    die(
      `promotion blocked: a .env secret value appears in the draft:\n  ${leaks.join('\n  ')}\n  Redact it (replace with ********), then run prepare again.`,
    );

  let text = fs.readFileSync(draft.file, 'utf8');
  // Reuse the ID from an earlier interrupted attempt so we never burn two numbers.
  const previous = text.match(/^- Promoted from: .*→ (BUG-\d+)/m)?.[1];
  const bugId = previous || nextBugId();

  // A NO-TC draft takes the first TC ID on its "Linked test case / run" line, so list the primary one first.
  const linked = text
    .match(/^- Linked test case \/ run:.*$/m)?.[0]
    .match(/\b\d{2}-[A-Z0-9]+-[A-Z0-9]+-\d{2,}\b/)?.[0];
  const tc = draft.tc === 'NO-TC' && linked ? linked : draft.tc;

  const existing = findBug(VERIFIED, bugId);
  const newDir = existing?.dir ?? path.join(VERIFIED, `${tc}__${bugId}-${name}`);
  fs.mkdirSync(newDir, { recursive: true });
  for (const f of entries) {
    if (f === `${draftId}.md`) continue;
    const target = path.join(newDir, f.split(draftId).join(bugId));
    if (!fs.existsSync(target)) fs.copyFileSync(path.join(draft.dir, f), target);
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
    writeAtomic(draft.file, text);
  }
  console.log(`[qa-files] prepared ${draftId} → ${bugId}`);
  console.log(`  evidence copied to: ${rel(newDir)}/`);
  console.log(
    `  NEXT: write ${rel(path.join(newDir, `${bugId}.md`))} with the exact content of ${rel(draft.file)},`,
  );
  console.log(`        then run: node scripts/qa-files.mjs promote-bug finish ${draftId}`);
}

function regenerateMatrix() {
  const r = spawnSync(process.execPath, [path.join(ROOT, 'scripts', 'export-test-cases-csv.mjs')], {
    cwd: ROOT,
    encoding: 'utf8',
  });
  if (r.status === 0)
    console.log('[qa-files] traceability matrix regenerated (qa/execution/traceability-matrix.md)');
  else
    console.warn(
      `[qa-files] tc:export failed (exit ${r.status}) — run: npm run tc:export\n${r.stderr || ''}`,
    );
}

function promoteFinish(draftId) {
  if (!/^BUG-DRAFT-\d{3,}$/.test(draftId || '')) die('usage: promote-bug finish BUG-DRAFT-NNN');
  const marker = new RegExp(`^- Promoted from: ${draftId} .*→ (BUG-\\d+)`, 'm');
  const verified = bugFolders(VERIFIED).find(
    (b) => fs.existsSync(b.file) && marker.test(fs.readFileSync(b.file, 'utf8')),
  );
  if (!verified)
    die(
      `no report in qa/bugs/verified/*/ carries "Promoted from: ${draftId}" — write it first (see prepare output)`,
    );
  const draft = findBug(DRAFTS, draftId);
  if (draft) fs.rmSync(draft.dir, { recursive: true });
  console.log(
    `[qa-files] promotion complete: ${rel(verified.file)} (draft folder ${draft ? 'removed' : 'already removed'})`,
  );
  regenerateMatrix();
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
    discard(args[0]);
    break;
  case 'promote-bug':
    if (args[0] === 'prepare') promotePrepare(args[1], flag('--by'), flag('--name'));
    else if (args[0] === 'finish') promoteFinish(args[1]);
    else die('usage: promote-bug <prepare|finish> BUG-DRAFT-NNN');
    break;
  case 'next-bug-id':
    console.log(nextBugId());
    break;
  default:
    console.log(fs.readFileSync(fileURLToPath(import.meta.url), 'utf8').split('*/')[0]);
    process.exit(cmd ? 1 : 0);
}
