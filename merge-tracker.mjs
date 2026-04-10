#!/usr/bin/env node

import { readFileSync, writeFileSync, readdirSync, existsSync, mkdirSync, renameSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const ROOT = dirname(fileURLToPath(import.meta.url));
const APPS_FILE = existsSync(join(ROOT, 'data/applications.md'))
  ? join(ROOT, 'data/applications.md')
  : join(ROOT, 'applications.md');
const ADDITIONS_DIR = join(ROOT, 'batch/tracker-additions');
const MERGED_DIR = join(ADDITIONS_DIR, 'merged');

const CANONICAL_STATES = ['Identified', 'Reviewed', 'Drafting', 'Ready', 'Submitted', 'Awarded', 'Rejected', 'Archived'];

function validateStatus(value) {
  const cleaned = value.trim();
  if (CANONICAL_STATES.includes(cleaned)) return cleaned;
  const aliases = {
    new: 'Identified',
    sourced: 'Identified',
    evaluated: 'Reviewed',
    triaged: 'Reviewed',
    in_progress: 'Drafting',
    writing: 'Drafting',
    ready_to_submit: 'Ready',
    applied: 'Submitted',
    sent: 'Submitted',
    funded: 'Awarded',
    won: 'Awarded',
    declined: 'Rejected',
    not_selected: 'Rejected',
    ineligible: 'Archived',
    skip: 'Archived',
    discarded: 'Archived',
    closed: 'Archived'
  };
  return aliases[cleaned.toLowerCase()] || 'Reviewed';
}

function parseLine(line) {
  const parts = line.split('|').map((s) => s.trim());
  if (parts.length < 10) return null;
  const num = parseInt(parts[1], 10);
  if (Number.isNaN(num)) return null;
  return {
    num,
    date: parts[2],
    sponsor: parts[3],
    program: parts[4],
    score: parts[5],
    status: parts[6],
    packet: parts[7],
    report: parts[8],
    notes: parts[9] || ''
  };
}

function parseAddition(content) {
  const parts = content.trim().split('\t');
  if (parts.length < 8) return null;
  return {
    num: parseInt(parts[0], 10),
    date: parts[1],
    sponsor: parts[2],
    program: parts[3],
    status: validateStatus(parts[4]),
    score: parts[5],
    packet: parts[6],
    report: parts[7],
    notes: parts[8] || ''
  };
}

if (!existsSync(APPS_FILE) || !existsSync(ADDITIONS_DIR)) {
  console.log('Nothing to merge.');
  process.exit(0);
}

const appLines = readFileSync(APPS_FILE, 'utf8').split('\n');
const existing = [];
for (const line of appLines) {
  if (!line.startsWith('|')) continue;
  const parsed = parseLine(line);
  if (parsed) existing.push(parsed);
}

mkdirSync(MERGED_DIR, { recursive: true });

const files = readdirSync(ADDITIONS_DIR).filter((name) => name.endsWith('.tsv'));
let added = 0;

for (const file of files) {
  const addition = parseAddition(readFileSync(join(ADDITIONS_DIR, file), 'utf8'));
  if (!addition) continue;

  const duplicate = existing.find((entry) =>
    entry.sponsor.toLowerCase() === addition.sponsor.toLowerCase() &&
    entry.program.toLowerCase() === addition.program.toLowerCase()
  );

  if (!duplicate) {
    appLines.push(`| ${addition.num} | ${addition.date} | ${addition.sponsor} | ${addition.program} | ${addition.score} | ${addition.status} | ${addition.packet} | ${addition.report} | ${addition.notes} |`);
    existing.push(addition);
    added += 1;
  }

  renameSync(join(ADDITIONS_DIR, file), join(MERGED_DIR, file));
}

writeFileSync(APPS_FILE, appLines.join('\n'));
console.log(`Merged ${added} tracker additions`);
