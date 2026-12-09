#!/usr/bin/env node
/**
 * Claude Code status line — shows the current QA stage under the prompt, e.g.
 *   🧪 QA ▸ 3/8 🧭 Explore Live App (MCP) · running · Snapshotting /checkout  |  Opus
 *
 * Wired up in .claude/settings.json → "statusLine". Claude Code pipes session JSON
 * on stdin; we read the model name from it and the stage from .qa-progress/progress.json.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { STAGES } from '../../scripts/stages.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const FILE = path.join(ROOT, '.qa-progress', 'progress.json');

let session = {};
try {
  const input = fs.readFileSync(0, 'utf8');
  if (input.trim()) session = JSON.parse(input);
} catch {
  /* no stdin */
}

const model = session?.model?.display_name ? `  |  ${session.model.display_name}` : '';

let line = '🧪 QA ▸ idle — run /qa-workflow';
try {
  const state = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  const done = STAGES.filter((s) => state.stages?.[s.id]?.status === 'done').length;
  const interrupted = STAGES.find((s) => state.stages?.[s.id]?.status === 'interrupted');
  if (state.current) {
    const idx = STAGES.findIndex((s) => s.id === state.current);
    const meta = STAGES[idx];
    const st = state.stages[state.current];
    const flag = st.status === 'waiting' ? '⏸ awaiting your approval' : st.status;
    const detail = st.detail ? ` · ${st.detail.slice(0, 60)}` : '';
    line = `🧪 QA ▸ ${idx + 1}/${STAGES.length} ${meta.icon} ${meta.label} · ${flag}${detail}`;
  } else if (interrupted) {
    line = `🧪 QA ▸ ${interrupted.num}/${STAGES.length} ${interrupted.icon} ${interrupted.label} · ⚠ interrupted — /qa-workflow to resume`;
  } else if (done) {
    line = `🧪 QA ▸ ${done}/${STAGES.length} stages done — idle`;
  }
} catch {
  /* no progress yet */
}

process.stdout.write(line + model);
