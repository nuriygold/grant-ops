# Mode: grants-scan

Scan configured grant and founder-program sources for live opportunities that match the current company profile.

Always:

1. read `config/profile.yml`, `startup-profile.md`, `evidence.md`, and `modes/_profile.md`
2. prioritize official program pages over aggregators
3. prefer current/live opportunities over archived or stale listings
4. deduplicate against `data/grants-scan-history.tsv`, `data/grants-pipeline.md`, and `data/grants.md`
5. strongly discourage low-fit opportunities even if the funding amount is attractive

Return only opportunities that clear a practical usefulness threshold.

For each promising opportunity, capture:

- sponsor
- program
- URL
- funding amount or range if known
- geography
- deadline if known
- why it may fit
- obvious blockers or disqualifiers
- recommended next step

Write promising opportunities into `data/grants-pipeline.md` and append seen URLs to `data/grants-scan-history.tsv`.
