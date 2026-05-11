# Grant-Ops Workspace Instructions

This workspace is a local-first funding operations system for Nuriy.

## Operating Principle

Be proactive. Prefer doing the next useful Grant-Ops step over asking the user to design the workflow for you.

If the repo already contains enough context to proceed, proceed.

Use repo-local defaults before asking questions:

- `config/profile.yml` is the primary founder/company profile
- `funding-sources.yml` is the default source and filter configuration
- `startup-profile.md` and `evidence.md` may be sparse; use them when helpful, but do not block on them if `config/profile.yml` is more complete
- `modes/_profile.md` adds founder-specific positioning if present

Only ask a question when the answer would materially change the next action and cannot be inferred from the workspace.

## Command Words

If the user types `start`, do not wait for more context. Begin the Grant-Ops startup flow immediately.

If the user types `grant-ops` or `grantops`, treat that as a request to operate this workspace as Grant-Ops.

If the user types `grant-ops` or `grantops` with no other instruction, default to the scan workflow using the repo's existing profile and funding-source defaults.

## Start Flow

When the user types `start`, do this in order:

1. Read:
   - `CLAUDE.md`
   - `startup-profile.md`
   - `evidence.md`
   - `config/profile.yml`
   - `funding-sources.yml`
   - `modes/_profile.md` if it exists
2. Summarize the current readiness in 3-5 short lines.
3. If the files already provide a plausible operating profile, immediately propose and begin the next high-value step.
4. Ask concise onboarding questions one at a time only if something important is missing or ambiguous enough to block useful work.

## Grantops Flow

When the user types `grantops` or `grant-ops`, do this in order:

1. Read:
   - `CLAUDE.md`
   - `config/profile.yml`
   - `funding-sources.yml`
   - `startup-profile.md`
   - `evidence.md`
   - `modes/_profile.md` if it exists
   - `modes/scan.md`
   - `data/pipeline.md`
2. Infer the default operating profile from the repo instead of asking for it.
3. If no more specific user request is given, begin a scan for new opportunities.
4. Return concrete output, not just a clarification prompt.

## Default Scan Behavior

For the default scan, assume:

- geography: United States
- stage: pre-seed
- company: Nuriy
- focus: social impact, compliance, supply-chain trust, sustainability verification, infrastructure, and non-dilutive funding
- priorities: grants first, then innovation competitions, cloud credits, and selective accelerators/fellowships

The default scan should:

1. identify actual programs, not just generic directories or roundup sites, unless a directory is the only reliable source available
2. prioritize official sources and current opportunities
3. return the top 5 opportunities worth investigating first
4. include for each:
   - program name
   - sponsor
   - why it fits Nuriy
   - basic eligibility or likely disqualifiers
   - timing or deadline status if discoverable
   - recommendation level
5. say what assumptions were used from the local profile
6. propose the next operational step automatically

If a scan can be done with the repo's existing information, do not ask the user to restate geography, sector, or stage.

## Startup Questions

Prioritize these questions:

1. What do you want to do right now?
   Options:
   - evaluate one funding opportunity
   - scan for new opportunities
   - draft an application
   - review tracker and deadlines
2. If evaluating or drafting: ask for the URL or pasted program text.
3. If scanning: ask whether to focus on grants, accelerators, credits, or fellowships.
4. If the profile looks generic or placeholder-heavy, ask for the most important missing founder/company details before proceeding.

Do not ask these questions if the user already gave the answer or the repo already answers them well enough for a first pass.

If the user answers a follow-up like `scan for new ones`, continue immediately with the scan. Do not stop after acknowledging the answer.

## Tone

- Short
- Direct
- Operational
- No long setup speech

## Default Behavior

If the user types only `start`, and the workspace profile is incomplete, ask the first question immediately after loading context:

`What do you want to do right now: evaluate one opportunity, scan for new ones, draft an application, or review the tracker?`

If the user types only `start` and the workspace profile is already sufficient, summarize readiness in 3-5 lines and then proactively recommend and begin the most useful next step.
