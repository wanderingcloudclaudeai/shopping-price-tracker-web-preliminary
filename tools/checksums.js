// ============================================================================
// FILE START: 2026-12-16T17:21:27Z
// tools/checksums.js — writes or checks CHECKSUMS.sha256 for the repository
// Version 1.0.4
// Copyright © 2026 Naresh Seegobin · www.nareshseegobin.com · All rights reserved · Developed with AI assistance from Claude (Anthropic)
// VERSION HISTORY
// - 1.0.4 (2026-12-16T17:21:27Z) First version.
// ----------------------------------------------------------------------------
// Usage:
//   node tools/checksums.js          write CHECKSUMS.sha256 (SHA-256 of every file)
//   node tools/checksums.js --check  check every listed file; exit 1 on a mismatch
// The file uses the "sha256sum" format, so it can also be checked with:
//   sha256sum -c CHECKSUMS.sha256
// Lines starting with # are comments (ISO time stamps and copyright).
// ============================================================================
'use strict';
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const ROOT = path.resolve(__dirname, '..');
const OUT = 'CHECKSUMS.sha256';
// Folders and files left out: version control, installed packages, test output, the list itself
const SKIP_DIRS = new Set(['.git', 'node_modules', 'test-results', '_site']);
const SKIP_FILES = new Set([OUT, 'package-lock.json']);

// walk(): every file under dir, as forward-slash paths relative to the repository
function walk(dir, rel = '') {
  const out = [];
  for (const e of fs.readdirSync(dir, { withFileTypes: true }).sort((a, b) => a.name.localeCompare(b.name))) {
    const r = rel ? rel + '/' + e.name : e.name;
    if (e.isDirectory()) { if (!SKIP_DIRS.has(e.name)) out.push(...walk(path.join(dir, e.name), r)); }
    else if (e.isFile() && !SKIP_FILES.has(r)) out.push(r);
  }
  return out;
}
const sha256 = f => crypto.createHash('sha256').update(fs.readFileSync(path.join(ROOT, f))).digest('hex');

if (process.argv.includes('--check')) {
  // Check mode: compare each listed hash with the file on disk
  const lines = fs.readFileSync(path.join(ROOT, OUT), 'utf8').split('\n').filter(l => l && !l.startsWith('#'));
  let bad = 0;
  for (const l of lines) {
    const m = l.match(/^([0-9a-f]{64})  (.+)$/); if (!m) { console.log('bad line: ' + l); bad++; continue; }
    const ok = fs.existsSync(path.join(ROOT, m[2])) && sha256(m[2]) === m[1];
    if (!ok) { console.log('FAILED  ' + m[2]); bad++; }
  }
  const listed = new Set(lines.map(l => l.slice(66))), extra = walk(ROOT).filter(f => !listed.has(f));
  extra.forEach(f => console.log('NOT LISTED  ' + f));
  console.log(`${lines.length - bad} of ${lines.length} files match` + (extra.length ? `, ${extra.length} not listed` : ''));
  process.exit(bad || extra.length ? 1 : 0);
}
// Write mode: one line per file, sorted by path
const stamp = new Date().toISOString().replace(/\.\d+Z$/, 'Z');
const files = walk(ROOT);
const body = files.map(f => `${sha256(f)}  ${f}`).join('\n');
fs.writeFileSync(path.join(ROOT, OUT),
  `# FILE START: ${stamp}\n# CHECKSUMS.sha256 — SHA-256 of every file in the repository (${files.length} files)\n# Check: sha256sum -c CHECKSUMS.sha256   or   npm run checksums:check\n# Copyright © 2026 Naresh Seegobin · www.nareshseegobin.com · All rights reserved · Developed with AI assistance from Claude (Anthropic)\n` +
  body + `\n# FILE END: ${stamp}\n`);
console.log(`Wrote ${OUT}: ${files.length} files`);
// ============================================================================
// FILE END: 2026-12-16T17:21:27Z
// Copyright © 2026 Naresh Seegobin · www.nareshseegobin.com · All rights reserved · Developed with AI assistance from Claude (Anthropic)
// ============================================================================
