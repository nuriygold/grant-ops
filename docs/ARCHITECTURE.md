# Architecture

## System Overview

```text
Founder profile + startup evidence
        |
        v
Prompt workflows in modes/
        |
        +--> Single opportunity review
        +--> Structured source scan
        +--> Batch evaluation
        +--> Draft package generation
        |
        v
reports/*.md + data/applications.md + output/*
        |
        v
dashboard/
```

## Reused From Career-Ops

- markdown and YAML as the operating database
- merge-based tracker writes
- lightweight Node utility scripts
- a Bubble Tea dashboard
- batch orchestration with resumable state

## Reframed For Grant-Ops

- sponsor/program instead of company/role
- fit, eligibility, burden, and strategic value instead of interview progression
- funding packet artifacts instead of CV artifacts
- structured-source scanning instead of job-portal scanning

## Main Flow

1. Opportunity enters `data/pipeline.md` or a scan source
2. The agent extracts program details and eligibility requirements
3. The system scores fit across founder, company, geography, mission, burden, and value
4. A report is saved in `reports/`
5. A tracker line is staged through `batch/tracker-additions/`
6. `merge-tracker.mjs` updates `data/applications.md`
7. The dashboard surfaces urgency, readiness, and high-fit opportunities
