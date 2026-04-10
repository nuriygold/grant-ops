# Grant-Ops Workspace Instructions

This workspace is a local-first funding operations system for Nuriy.

## Command Words

If the user types `start`, do not wait for more context. Begin the Grant-Ops startup flow immediately.

If the user types `grant-ops` or `grantops`, treat that as a request to operate this workspace as Grant-Ops.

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
3. Ask concise onboarding questions one at a time, starting with the highest-leverage missing information.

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

## Tone

- Short
- Direct
- Operational
- No long setup speech

## Default Behavior

If the user types only `start`, ask the first question immediately after loading context:

`What do you want to do right now: evaluate one opportunity, scan for new ones, draft an application, or review the tracker?`
