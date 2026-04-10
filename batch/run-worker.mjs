#!/usr/bin/env node

import { readFile } from 'fs/promises';
import { existsSync } from 'fs';
import { dirname, join } from 'path';
import { fileURLToPath } from 'url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');

async function loadSecrets() {
  const path = join(ROOT, 'secrets.json');
  if (!existsSync(path)) {
    return {};
  }

  try {
    return JSON.parse(await readFile(path, 'utf8'));
  } catch (error) {
    throw new Error(`Could not parse Grant-Ops secrets.json: ${error.message}`);
  }
}

function pickValue(secrets, envName, secretKey, fallback = '') {
  return process.env[envName] || secrets[secretKey] || fallback;
}

function parseArgs(argv) {
  const args = {};
  for (let i = 2; i < argv.length; i += 1) {
    const key = argv[i];
    const value = argv[i + 1];
    if (key.startsWith('--')) {
      args[key.slice(2)] = value;
      i += 1;
    }
  }
  return args;
}

async function callAzureOpenAI(messages, secrets) {
  const endpoint = pickValue(secrets, 'AZURE_OPENAI_ENDPOINT', 'azure_openai_endpoint');
  const apiKey = pickValue(secrets, 'AZURE_OPENAI_API_KEY', 'azure_openai_api_key');
  const deployment = pickValue(secrets, 'AZURE_OPENAI_DEPLOYMENT', 'azure_openai_deployment');
  const apiVersion = pickValue(secrets, 'AZURE_OPENAI_API_VERSION', 'azure_openai_api_version', '2024-10-21');

  if (!endpoint || !apiKey || !deployment) {
    throw new Error('Missing Azure OpenAI env vars: AZURE_OPENAI_ENDPOINT, AZURE_OPENAI_API_KEY, AZURE_OPENAI_DEPLOYMENT');
  }

  const url = `${endpoint.replace(/\/$/, '')}/openai/deployments/${deployment}/chat/completions?api-version=${apiVersion}`;
  const response = await fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'api-key': apiKey
    },
    body: JSON.stringify({
      temperature: 0.2,
      messages
    })
  });

  if (!response.ok) {
    throw new Error(`Azure OpenAI request failed: ${response.status} ${await response.text()}`);
  }

  const json = await response.json();
  return json.choices?.[0]?.message?.content ?? '';
}

async function callOpenAI(messages, secrets) {
  const apiKey = pickValue(secrets, 'OPENAI_API_KEY', 'openai_api_key');
  const model = pickValue(secrets, 'OPENAI_MODEL', 'openai_model', 'gpt-4.1');
  if (!apiKey) throw new Error('Missing OPENAI_API_KEY');

  const response = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${apiKey}`
    },
    body: JSON.stringify({
      model,
      temperature: 0.2,
      messages
    })
  });

  if (!response.ok) {
    throw new Error(`OpenAI request failed: ${response.status} ${await response.text()}`);
  }

  const json = await response.json();
  return json.choices?.[0]?.message?.content ?? '';
}

async function callAnthropic(system, prompt, secrets) {
  const apiKey = pickValue(secrets, 'ANTHROPIC_API_KEY', 'anthropic_api_key');
  const model = pickValue(secrets, 'ANTHROPIC_MODEL', 'anthropic_model', 'claude-sonnet-4-5');
  if (!apiKey) throw new Error('Missing ANTHROPIC_API_KEY');

  const response = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': apiKey,
      'anthropic-version': '2023-06-01'
    },
    body: JSON.stringify({
      model,
      max_tokens: 4000,
      system,
      messages: [{ role: 'user', content: prompt }]
    })
  });

  if (!response.ok) {
    throw new Error(`Anthropic request failed: ${response.status} ${await response.text()}`);
  }

  const json = await response.json();
  return json.content?.map((part) => part.text || '').join('\n') ?? '';
}

async function main() {
  const args = parseArgs(process.argv);
  const systemFile = args['system-file'];
  const prompt = args.prompt;
  const secrets = await loadSecrets();
  const provider = pickValue(secrets, 'GRANT_OPS_PROVIDER', 'grant_ops_provider', 'azure-openai');

  if (!systemFile || !prompt) {
    throw new Error('Usage: node batch/run-worker.mjs --system-file <path> --prompt <text>');
  }

  const system = await readFile(systemFile, 'utf8');
  let content = '';

  if (provider === 'azure-openai') {
    content = await callAzureOpenAI([
      { role: 'system', content: system },
      { role: 'user', content: prompt }
    ], secrets);
  } else if (provider === 'openai') {
    content = await callOpenAI([
      { role: 'system', content: system },
      { role: 'user', content: prompt }
    ], secrets);
  } else if (provider === 'anthropic') {
    content = await callAnthropic(system, prompt, secrets);
  } else {
    throw new Error(`Unsupported provider: ${provider}`);
  }

  process.stdout.write(content);
}

main().catch((err) => {
  console.error(err.message);
  process.exit(1);
});
