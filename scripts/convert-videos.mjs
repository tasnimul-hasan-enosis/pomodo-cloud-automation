#!/usr/bin/env node
/**
 * Converts Playwright .webm recordings to JIRA-compatible .mp4
 * (H.264 video, yuv420p pixel format, +faststart for in-browser preview).
 * Uses the bundled ffmpeg from the `ffmpeg-static` npm package — no system install needed.
 *
 *   node scripts/convert-videos.mjs                       → every .webm under test-results/
 *   node scripts/convert-videos.mjs <file-or-dir> [...]   → specific files/folders
 *   node scripts/convert-videos.mjs <in.webm> --out <dir> → write .mp4 into <dir>
 *
 * The .mp4 is written next to the source unless --out is given. Existing,
 * newer .mp4 files are skipped.
 */
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import ffmpegPath from 'ffmpeg-static';

const args = process.argv.slice(2);
const outIdx = args.indexOf('--out');
const outDir = outIdx >= 0 ? path.resolve(args[outIdx + 1]) : null;
const inputs = (outIdx >= 0 ? args.filter((_, i) => i !== outIdx && i !== outIdx + 1) : args).map(
  (p) => path.resolve(p),
);

if (!ffmpegPath || !fs.existsSync(ffmpegPath)) {
  console.error(
    'ffmpeg binary not found. Run: npm install-scripts approve ffmpeg-static && npm rebuild ffmpeg-static',
  );
  process.exit(1);
}

function collect(target) {
  if (!fs.existsSync(target)) return [];
  const stat = fs.statSync(target);
  if (stat.isFile()) return target.toLowerCase().endsWith('.webm') ? [target] : [];
  return fs.readdirSync(target).flatMap((n) => collect(path.join(target, n)));
}

const files = (inputs.length ? inputs : [path.resolve('test-results')]).flatMap(collect);
if (!files.length) {
  console.log('No .webm videos found.');
  process.exit(0);
}

let converted = 0;
let failed = 0;
for (const src of files) {
  const dir = outDir ?? path.dirname(src);
  fs.mkdirSync(dir, { recursive: true });
  const dest = path.join(dir, `${path.basename(src, '.webm')}.mp4`);
  if (fs.existsSync(dest) && fs.statSync(dest).mtimeMs >= fs.statSync(src).mtimeMs) continue;

  const res = spawnSync(
    ffmpegPath,
    [
      '-y',
      '-loglevel',
      'error',
      '-i',
      src,
      '-c:v',
      'libx264',
      '-preset',
      'veryfast',
      '-crf',
      '23',
      '-pix_fmt',
      'yuv420p',
      // H.264 needs even dimensions
      '-vf',
      'scale=trunc(iw/2)*2:trunc(ih/2)*2',
      '-movflags',
      '+faststart',
      '-an',
      dest,
    ],
    { encoding: 'utf8' },
  );
  if (res.status === 0) {
    converted++;
    console.log(`✔ ${path.relative(process.cwd(), dest)}`);
  } else {
    failed++;
    console.error(`✖ ${path.relative(process.cwd(), src)}: ${res.stderr || res.error}`);
  }
}
console.log(`Converted ${converted} video(s)${failed ? `, ${failed} failed` : ''}.`);
process.exit(failed ? 1 : 0);
