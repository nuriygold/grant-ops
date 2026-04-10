#!/usr/bin/env node

import { readFileSync, writeFileSync, copyFileSync, existsSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const ROOT = dirname(fileURLToPath(import.meta.url));
const APPS_FILE = existsSync(join(ROOT, 'data/applications.md'))
  ? join(ROOT, 'data/applications.md')
  : join(ROOT, 'applications.md');

if (!existsSync(APPS_FILE)) {
  console.log('No applications.md found. Nothing to dedup.');
  process.exit(0);
}

const lines = readFileSync(APPS_FILE, 'utf8').split('\n');
const seen = new Set();
const kept = [];

for (const line of lines) {
  if (!line.startsWith('|')) {
    kept.push(line);
    continue;
  }
  const parts = line.split('|').map((s) => s.trim());
  if (parts.length < 10 || parts[1] === '#' || isNaN(parseInt(parts[1], 10))) {
    kept.push(line);
    continue;
  }
  const key = `${parts[3].toLowerCase()}::${parts[4].toLowerCase()}`;
  if (!seen.has(key)) {
    seen.add(key);
    kept.push(line);
  }
}

copyFileSync(APPS_FILE, APPS_FILE + '.bak');
writeFileSync(APPS_FILE, kept.join('\n'));
console.log('Deduplicated tracker entries');
