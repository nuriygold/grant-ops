#!/usr/bin/env node

import { existsSync, mkdirSync, readdirSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const projectRoot = __dirname;

const isTTY = process.stdout.isTTY;
const green = (s) => isTTY ? `\x1b[32m${s}\x1b[0m` : s;
const red = (s) => isTTY ? `\x1b[31m${s}\x1b[0m` : s;
const dim = (s) => isTTY ? `\x1b[2m${s}\x1b[0m` : s;

function checkNodeVersion() {
  const major = parseInt(process.versions.node.split('.')[0], 10);
  if (major >= 18) {
    return { pass: true, label: `Node.js >= 18 (v${process.versions.node})` };
  }
  return {
    pass: false,
    label: `Node.js >= 18 (found v${process.versions.node})`,
    fix: 'Install Node.js 18 or later.',
  };
}

function checkDependencies() {
  if (existsSync(join(projectRoot, 'node_modules'))) {
    return { pass: true, label: 'Dependencies installed' };
  }
  return { pass: false, label: 'Dependencies not installed', fix: 'Run: npm install' };
}

function checkFile(path, label, fix) {
  if (existsSync(join(projectRoot, path))) {
    return { pass: true, label: `${path} found` };
  }
  return { pass: false, label: `${path} not found`, fix: `${fix}` };
}

function checkFonts() {
  const fontsDir = join(projectRoot, 'fonts');
  if (!existsSync(fontsDir)) {
    return { pass: false, label: 'fonts/ not found', fix: 'Restore fonts/ if you plan to render polished PDFs.' };
  }
  const files = readdirSync(fontsDir);
  if (files.length === 0) {
    return { pass: false, label: 'fonts/ is empty', fix: 'Add font files before PDF generation.' };
  }
  return { pass: true, label: 'Fonts directory ready' };
}

function ensureDir(name) {
  const full = join(projectRoot, name);
  if (existsSync(full)) {
    return { pass: true, label: `${name}/ ready` };
  }
  mkdirSync(full, { recursive: true });
  return { pass: true, label: `${name}/ ready (auto-created)` };
}

function checkProviderConfig() {
  if (existsSync(join(projectRoot, 'config', 'model.yml'))) {
    return { pass: true, label: 'config/model.yml found' };
  }
  return {
    pass: false,
    label: 'config/model.yml not found',
    fix: 'Run: cp config/model.example.yml config/model.yml',
  };
}

async function main() {
  console.log('\ngrant-ops doctor');
  console.log('================\n');

  const checks = [
    checkNodeVersion(),
    checkDependencies(),
    checkFile('startup-profile.md', 'Startup profile', 'Create startup-profile.md from your company brief.'),
    checkFile('evidence.md', 'Evidence file', 'Create evidence.md with traction, compliance, customer, and impact proof points.'),
    checkFile('config/profile.yml', 'Founder profile', 'Run: cp config/profile.example.yml config/profile.yml'),
    checkProviderConfig(),
    checkFile('funding-sources.yml', 'Funding sources config', 'Run: cp templates/funding-sources.example.yml funding-sources.yml'),
    checkFonts(),
    ensureDir('data'),
    ensureDir('reports'),
    ensureDir('output')
  ];

  let failures = 0;
  for (const result of checks) {
    if (result.pass) {
      console.log(`${green('✓')} ${result.label}`);
    } else {
      failures++;
      console.log(`${red('✗')} ${result.label}`);
      console.log(`  ${dim('→ ' + result.fix)}`);
    }
  }

  console.log('');
  if (failures > 0) {
    console.log(`Result: ${failures} issue${failures === 1 ? '' : 's'} found. Fix them and run \`npm run doctor\` again.`);
    process.exit(1);
  }

  console.log('Result: All checks passed. Grant-Ops is ready for funding workflow setup.');
}

main().catch((err) => {
  console.error('doctor.mjs failed:', err.message);
  process.exit(1);
});
