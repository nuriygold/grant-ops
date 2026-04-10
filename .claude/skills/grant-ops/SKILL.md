---
name: grant-ops
description: Funding operations system for startup grants, non-dilutive funding, accelerators, and fellowships
user_invocable: true
args: mode
---

# grant-ops -- Router

## Mode Routing

Determine the mode from `{{mode}}`:

| Input | Mode |
|-------|------|
| empty | `discovery` |
| funding URL or pasted opportunity text | `auto-pipeline` |
| `opportunity` | `opportunity` |
| `scan` | `scan` |
| `tracker` | `tracker` |
| `draft` | `draft` |
| `batch` | `batch` |

## Discovery

Show:

```text
grant-ops -- Funding Operations

/grant-ops {URL or pasted program}  -> evaluate opportunity + tracker
/grant-ops scan                     -> scan structured funding sources
/grant-ops tracker                  -> review readiness and deadlines
/grant-ops draft                    -> generate application materials
/grant-ops batch                    -> process many opportunities
```
