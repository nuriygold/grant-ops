# Data Contract

This document defines what belongs to the reusable system and what belongs to the founder's operating data.

## Founder Layer

These files hold founder, company, and application data. They should never be overwritten by system updates.

| File | Purpose |
|------|---------|
| `startup-profile.md` | Startup overview, product, traction, roadmap, customers |
| `evidence.md` | Proof points, metrics, milestones, quotes, references |
| `config/profile.yml` | Founder identity, company metadata, overlays, funding strategy |
| `config/model.yml` | Runtime selection and provider credentials mapping |
| `modes/_profile.md` | Founder-specific voice, positioning, reviewer strategy |
| `funding-sources.yml` | Customized opportunity sources and filters |
| `data/applications.md` | Funding opportunity tracker |
| `data/pipeline.md` | Pending URLs and opportunities to review |
| `data/scan-history.tsv` | Dedup history for source scans |
| `reports/*` | Opportunity evaluation reports |
| `output/*` | Generated drafts and working artifacts |

## System Layer

These files contain reusable logic and templates and can be updated safely.

| File | Purpose |
|------|---------|
| `CLAUDE.md` | Agent instructions |
| `doctor.mjs` | Setup validation |
| `merge-tracker.mjs` | Merge tracker additions into `data/applications.md` |
| `verify-pipeline.mjs` | Health checks for the pipeline |
| `normalize-statuses.mjs` | Normalize tracker statuses |
| `dedup-tracker.mjs` | Deduplicate tracker entries |
| `batch/*` | Batch orchestration and provider adapters |
| `dashboard/*` | Terminal dashboard |
| `templates/*` | Statuses and source templates |
| `modes/*` except `_profile.md` | Reusable workflows |
| `docs/*` | Setup and architecture docs |

## Rule

If a file contains founder data, strategic preferences, or work product, updates must not replace it.
