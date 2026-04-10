#!/usr/bin/env node

import { readFileSync, readdirSync, existsSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const ROOT = dirname(fileURLToPath(import.meta.url));
const APPS_FILE = existsSync(join(ROOT, 'data/applications.md'))
  ? join(ROOT, 'data/applications.md')
  : join(ROOT, 'applications.md');
const ADDITIONS_DIR = join(ROOT, 'batch/tracker-additions');

const CANONICAL = ['identified', 'reviewed', 'drafting', 'ready', 'submitted', 'awarded', 'rejected', 'archived'];

if (!existsSync(APPS_FILE)) {
  console.log('No applications.md found. Fresh setup looks fine.');
  process.exit(0);
}

const lines = readFileSync(APPS_FILE, 'utf8').split('\n');
const entries = [];

for (const line of lines) {
  if (!line.startsWith('|')) continue;
  const parts = line.split('|').map((s) => s.trim());
  if (parts.length < 10 || parts[1] === '#' || isNaN(parseInt(parts[1], 10))) continue;
  entries.push({
    num: parts[1],
    sponsor: parts[3],
    program: parts[4],
    score: parts[5],
    status: parts[6],
    report: parts[8]
  });
}

let errors = 0;
const fail = (msg) => { console.log(`❌ ${msg}`); errors += 1; };
const ok = (msg) => console.log(`✅ ${msg}`);

for (const entry of entries) {
  if (!CANONICAL.includes(entry.status.toLowerCase())) {
    fail(`#${entry.num}: non-canonical status "${entry.status}"`);
  }
  if (!/^\d+(\.\d+)?\/5$/.test(entry.score) && entry.score !== 'N/A') {
    fail(`#${entry.num}: invalid score "${entry.score}"`);
  }
}

const seen = new Set();
for (const entry of entries) {
  const key = `${entry.sponsor.toLowerCase()}::${entry.program.toLowerCase()}`;
  if (seen.has(key)) {
    fail(`#${entry.num}: duplicate sponsor/program pair`);
  }
  seen.add(key);
}

if (existsSync(ADDITIONS_DIR)) {
  const pending = readdirSync(ADDITIONS_DIR).filter((name) => name.endsWith('.tsv'));
  if (pending.length > 0) {
    console.log(`⚠️  ${pending.length} pending tracker additions not yet merged`);
  } else {
    ok('No pending tracker additions');
  }
}

if (errors === 0) {
  ok(`Tracker verified (${entries.length} entries checked)`);
}

process.exit(errors === 0 ? 0 : 1);
