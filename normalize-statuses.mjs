#!/usr/bin/env node

import { readFileSync, writeFileSync, copyFileSync, existsSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const ROOT = dirname(fileURLToPath(import.meta.url));
const APPS_FILE = existsSync(join(ROOT, 'data/applications.md'))
  ? join(ROOT, 'data/applications.md')
  : join(ROOT, 'applications.md');
const DRY_RUN = process.argv.includes('--dry-run');

function normalizeStatus(raw) {
  const s = raw.replace(/\*\*/g, '').trim().toLowerCase();

  const map = {
    new: 'Identified',
    sourced: 'Identified',
    evaluated: 'Reviewed',
    triaged: 'Reviewed',
    in_progress: 'Drafting',
    writing: 'Drafting',
    ready_to_submit: 'Ready',
    applied: 'Submitted',
    sent: 'Submitted',
    won: 'Awarded',
    funded: 'Awarded',
    declined: 'Rejected',
    not_selected: 'Rejected',
    skip: 'Archived',
    discarded: 'Archived',
    ineligible: 'Archived',
    closed: 'Archived'
  };

  const canonical = ['Identified', 'Reviewed', 'Drafting', 'Ready', 'Submitted', 'Awarded', 'Rejected', 'Archived'];
  for (const value of canonical) {
    if (s === value.toLowerCase()) return value;
  }
  return map[s] || null;
}

if (!existsSync(APPS_FILE)) {
  console.log('No applications.md found. Nothing to normalize.');
  process.exit(0);
}

const lines = readFileSync(APPS_FILE, 'utf8').split('\n');
let changes = 0;

for (let i = 0; i < lines.length; i += 1) {
  const line = lines[i];
  if (!line.startsWith('|')) continue;
  const parts = line.split('|').map((s) => s.trim());
  if (parts.length < 10 || parts[1] === '#' || isNaN(parseInt(parts[1], 10))) continue;

  const normalized = normalizeStatus(parts[6]);
  if (normalized && normalized !== parts[6]) {
    parts[6] = normalized;
    lines[i] = '| ' + parts.slice(1, -1).join(' | ') + ' |';
    changes += 1;
  }
}

if (changes > 0 && !DRY_RUN) {
  copyFileSync(APPS_FILE, APPS_FILE + '.bak');
  writeFileSync(APPS_FILE, lines.join('\n'));
}

console.log(`${changes} statuses normalized${DRY_RUN ? ' (dry run)' : ''}`);
