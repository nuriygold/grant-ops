# Grant-Ops

> Local-first funding operations system for startup founders pursuing non-dilutive capital.

Grant-Ops is a forked, grant-native evolution of the Career-Ops workflow architecture. Instead of optimizing for job search, it helps a founder team:

- discover startup grants, innovation challenges, cloud credit programs, accelerators, and fellowships
- evaluate opportunities against founder, company, and mission fit
- flag eligibility risks before time gets wasted
- generate draft answers, impact narratives, milestone scaffolds, and budget scaffolds
- track deadlines, blockers, and submission readiness in one place

Version one is intentionally opinionated:

- default company profile: Nuriy
- default ICP: pre-seed U.S. impact/compliance/infrastructure startup
- default runtime: Azure OpenAI
- default source strategy: structured funding sources first, broader web research second

## What This Is

Grant-Ops is not just a search tool. It is a funding operations system.

It keeps the useful parts of the original app:

- prompt-driven local workflows
- markdown and YAML as the source of truth
- lightweight Node utilities
- a terminal dashboard for tracking progress
- human-in-the-loop review before anything is submitted

And it replaces the career-specific pieces with a grant pipeline:

- opportunity evaluation instead of job scoring
- founder-startup fit instead of candidate-role fit
- eligibility and disqualification checks instead of interview readiness
- submission materials, budgets, milestones, and reviewer memos instead of ATS CVs

## Core Outputs

For each funding opportunity, Grant-Ops aims to produce:

- opportunity evaluation
- fit score
- eligibility and risk review
- required materials checklist
- draft answers and essays
- impact narrative draft
- budget scaffold
- milestone scaffold
- reviewer-style memo
- tracker entry with deadline and status

## Recommended V1 Grant Universe

Primary:

- startup grants
- non-dilutive funding programs
- mission-aligned foundations
- innovation competitions
- cloud and infrastructure credit programs

Secondary:

- accelerators
- fellowships
- founder programs for women, BIPOC, sustainability, ethical sourcing, and impact ecosystems

Tertiary:

- selective R&D opportunities such as SBIR/STTR

## Quick Start

```bash
cp -R grant-ops ~/grant-ops
cd ~/grant-ops
npm install
npx playwright install chromium
cp config/profile.example.yml config/profile.yml
cp config/model.example.yml config/model.yml
cp templates/funding-sources.example.yml funding-sources.yml
cp secrets.example.json secrets.json
```

Then add your company materials:

- `startup-profile.md` for company overview, product, traction, and roadmap
- `evidence.md` for proof points, metrics, customer signals, and compliance milestones
- `data/applications.md` for the tracker
- `data/pipeline.md` for pending funding URLs

## Runtime

Grant-Ops has its own repo-local secrets file so it does not need to read from OpenCLAw secrets.

The batch workflow uses a provider adapter script in [`batch/run-worker.mjs`](/Users/claw/codex/grant-ops/batch/run-worker.mjs). It supports:

- Azure OpenAI
- OpenAI
- Anthropic

You choose the provider with `secrets.json` or environment variables. Environment variables still win if both are set.

Minimum setup for Grant-Ops-only secrets:

```json
{
  "grant_ops_provider": "azure-openai",
  "azure_openai_endpoint": "https://YOUR-RESOURCE.openai.azure.com/",
  "azure_openai_api_key": "YOUR_KEY",
  "azure_openai_deployment": "gpt-5.4-mini",
  "azure_openai_api_version": "2024-12-01-preview"
}
```

## Key Files

```text
grant-ops/
├── CLAUDE.md
├── startup-profile.md
├── evidence.md
├── config/
│   ├── profile.example.yml
│   └── model.example.yml
├── data/
│   ├── applications.md
│   ├── pipeline.md
│   └── scan-history.tsv
├── modes/
│   ├── _shared.md
│   ├── opportunity.md
│   ├── auto-pipeline.md
│   ├── scan.md
│   ├── tracker.md
│   ├── draft.md
│   └── batch.md
├── templates/
│   ├── funding-sources.example.yml
│   └── states.yml
├── batch/
│   ├── batch-prompt.md
│   ├── batch-runner.sh
│   └── run-worker.mjs
├── dashboard/
└── reports/
```

## Dashboard

The terminal dashboard still works as the operating cockpit, but it now represents funding opportunities:

- identified / reviewed / drafting / ready / submitted / awarded / rejected / archived
- due-soon and high-fit opportunities
- quick status changes
- report previews

Build it with:

```bash
cd dashboard
go build -o grant-dashboard .
./grant-dashboard
```

## Design Principles

- local-first and reviewable
- structured sources before broad scraping
- no auto-submission
- quality over quantity
- prioritize time-to-decision, not just time-to-discovery

## Status

This repo is now scaffolded as a grant-native adaptation. The workflow architecture, tracker, batch adapter, and dashboard are in place, and the next layer of work is source-specific scanning and deeper drafting templates for Nuriy's live pipeline.
