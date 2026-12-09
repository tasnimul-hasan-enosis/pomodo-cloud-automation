#!/usr/bin/env node
/**
 * Converts Word requirement documents (.docx) to Markdown so the
 * analyze-requirements skill can read them reliably.
 *
 *   node scripts/convert-docx.mjs                 → converts every .docx in qa/requirements/
 *   node scripts/convert-docx.mjs path/to/a.docx  → converts specific files
 *
 * Output: qa/requirements/_converted/<name>.md   (embedded images → _converted/<name>_images/)
 */
import fs from 'node:fs';
import path from 'node:path';
import mammoth from 'mammoth';

const REQ_DIR = path.resolve('qa/requirements');
const OUT_DIR = path.join(REQ_DIR, '_converted');

function findDocx(dir) {
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const full = path.join(dir, e.name);
    if (e.isDirectory()) return e.name.startsWith('_') ? [] : findDocx(full);
    return e.name.toLowerCase().endsWith('.docx') && !e.name.startsWith('~$') ? [full] : [];
  });
}

async function convert(file) {
  const base = path.basename(file, path.extname(file));
  const imgDir = path.join(OUT_DIR, `${base}_images`);
  let imgCount = 0;

  const result = await mammoth.convertToMarkdown(
    { path: file },
    {
      convertImage: mammoth.images.imgElement(async (image) => {
        const ext = (image.contentType.split('/')[1] || 'png').replace('jpeg', 'jpg');
        const name = `image-${++imgCount}.${ext}`;
        fs.mkdirSync(imgDir, { recursive: true });
        fs.writeFileSync(path.join(imgDir, name), await image.read());
        return { src: `./${base}_images/${name}` };
      }),
    },
  );

  const header = `<!-- Converted from ${path.relative(process.cwd(), file).replace(/\\/g, '/')} on ${new Date().toISOString()} — do not edit; edit the source .docx and re-run npm run docs:convert -->\n\n`;
  const outFile = path.join(OUT_DIR, `${base}.md`);
  fs.mkdirSync(OUT_DIR, { recursive: true });
  fs.writeFileSync(outFile, header + result.value.replace(/\\([.\-()!])/g, '$1'));

  const warnings = result.messages.filter((m) => m.type === 'warning').length;
  console.log(
    `✔ ${path.basename(file)} → ${path.relative(process.cwd(), outFile)}` +
      (imgCount ? ` (${imgCount} images)` : '') +
      (warnings ? ` [${warnings} formatting warnings]` : ''),
  );
}

const inputs = process.argv.slice(2);
const files = inputs.length ? inputs.map((f) => path.resolve(f)) : findDocx(REQ_DIR);

if (!files.length) {
  console.log('No .docx files found in qa/requirements/. Nothing to convert.');
  process.exit(0);
}

let failed = 0;
for (const f of files) {
  try {
    await convert(f);
  } catch (err) {
    failed++;
    console.error(`✖ ${f}: ${err.message}`);
  }
}
process.exit(failed ? 1 : 0);
