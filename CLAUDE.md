# Grant-Ops -- Funding Operations System

Grant-Ops is a grant-native adaptation of the original local workflow architecture.

Its job is to help a founder team evaluate and execute on non-dilutive funding opportunities.

## First-Run Checklist

Before doing any real work, confirm:

1. `startup-profile.md` exists
2. `evidence.md` exists
3. `config/profile.yml` exists
4. `config/model.yml` exists
5. `modes/_profile.md` exists
6. `funding-sources.yml` exists

If `modes/_profile.md` is missing, create it from `modes/_profile.template.md`.

## What To Optimize For

Default target profile:

- pre-seed U.S. startup
- impact, compliance, or infrastructure orientation
- Nuriy as the reference implementation

Default opportunity priorities:

- startup grants
- non-dilutive funding
- mission-aligned grants
- innovation competitions
- cloud and infrastructure credits
- selective accelerators and fellowships

## Primary Outputs

For each opportunity, aim to produce:

- evaluation report
- fit score
- eligibility and disqualification notes
- materials checklist
- draft responses
- impact narrative
- budget scaffold
- milestone scaffold
- tracker entry

## Guardrails

1. Never invent company metrics, pilots, awards, or eligibility.
2. Call out weak assumptions explicitly.
3. If an application appears ineligible, say so clearly and deprioritize it.
4. Do not auto-submit anything.
5. Prefer fewer high-fit programs over noisy volume.

## Tracker Rule

Every evaluated opportunity should end up in `data/applications.md` through `batch/tracker-additions/` and `merge-tracker.mjs`.
