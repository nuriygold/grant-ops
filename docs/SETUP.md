# Setup Guide

## Prerequisites

- Node.js 18+
- Playwright Chromium for browser-assisted extraction when needed
- an Azure OpenAI, OpenAI, or Anthropic API key for batch workflows
- Go 1.21+ if you want the dashboard

## Initial Setup

```bash
npm install
npx playwright install chromium
cp config/profile.example.yml config/profile.yml
cp config/model.example.yml config/model.yml
cp templates/funding-sources.example.yml funding-sources.yml
```

Create these founder files:

- `startup-profile.md`
- `evidence.md`
- `modes/_profile.md` by copying `modes/_profile.template.md`

Then run:

```bash
npm run doctor
```

## Runtime Setup

For Azure OpenAI:

```bash
export AZURE_OPENAI_ENDPOINT="https://YOUR-RESOURCE.openai.azure.com"
export AZURE_OPENAI_API_KEY="..."
export AZURE_OPENAI_DEPLOYMENT="gpt-4.1"
```

For OpenAI:

```bash
export OPENAI_API_KEY="..."
export OPENAI_MODEL="gpt-4.1"
```

For Anthropic:

```bash
export ANTHROPIC_API_KEY="..."
export ANTHROPIC_MODEL="claude-sonnet-4-5"
```

## Everyday Workflow

1. Add URLs or notes to `data/pipeline.md`
2. Run a review workflow through your AI agent using the files in `modes/`
3. Save reports in `reports/`
4. Merge tracker additions with `npm run merge`
5. Check health with `npm run verify`

## Dashboard

```bash
cd dashboard
go build -o grant-dashboard .
./grant-dashboard
```
