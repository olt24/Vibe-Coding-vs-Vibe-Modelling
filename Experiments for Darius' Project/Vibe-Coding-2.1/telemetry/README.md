# Telemetry for the vibe-coding runs

Every copy of this repo records its own Claude Code usage into ONE central folder
(`C:\Users\<you>\claude-telemetry\`, override with the `TELEMETRY_DIR` environment variable).
Nothing in this folder is data; it only holds the scripts. **The name of the repo folder is the run label**,
so give each copy a unique name made of letters, digits and hyphens (for example `vibecoding-run2`).

## What is recorded

| Source | Where | What |
|---|---|---|
| OpenTelemetry (VS Code user setting `claudeCode.environmentVariables`) | `logs/logs.jsonl`, `logs/metrics.jsonl` | one `api_request` event per model call: input, output, cache-creation and cache-read tokens, estimated cost, duration, session id |
| Hooks in `.claude/settings.json` | `registry.json`, `markers.jsonl` | which folder a session belongs to; user prompts; OpenSpec events (change created, `tasks.md` written, validate, archive, skill used) |
| Transcripts | `transcripts/<folder>/` | copy of the session JSONL files (raw evidence, token usage per message) |

## Hooks

| Hook | Script | Does |
|---|---|---|
| SessionStart | `ensure-collector.mjs` | registers session -> folder; starts the local collector (port 4318) if it is not running |
| every hook, and PostToolUseFailure | `start-collector.mjs` | restarts the collector if it was killed; it runs from `<central>\bin` and each start is noted in `<central>\collector-starts.log` |
| UserPromptSubmit | `mark-prompt.mjs` | writes a prompt marker; notes typed `/openspec-...` commands |
| PostToolUse (Bash, PowerShell, Write, Edit, Skill) | `mark-event.mjs` | writes OpenSpec events (see `events.mjs` for the exact rules) |
| Stop | `mark-turn.mjs` | infers change/stage from `openspec/changes` at the end of a turn (fallback) |
| SessionEnd | `archive-transcripts.ps1`, `summarize.mjs` | backs up transcripts, rebuilds the CSVs |

All hooks print nothing and swallow their own errors, so they cannot break a session.

## Output (`<central>\export\`)

* `per_change.csv`: one row per project + OpenSpec change + stage, with the token columns. Use this for the paper.
* `sessions\<folder>__<time>_<session>.csv`: one file per session, one row per model call.
* `all_sessions.csv`: all model calls.
* `recovered\per_change.csv`, `recovered\all_sessions.csv`: the same plus calls that are in the transcripts but never
  reached the collector (column `source`; their cost is fitted from logged calls). Check the
  "CALLS MISSING FROM TELEMETRY" table of `summarize.mjs` after every run.

`headline_tokens` = input + output + cache_creation. Cache reads are reported separately because they grow
with conversation length. `cost_usd_estimate` is an estimate at API prices, not what a subscription costs.

## How a call gets its change and stage

Per session, the user prompts split the timeline into windows. Inside a window the latest event before a call decides:
`openspec new change X` -> X propose; `tasks.md` written -> X apply; `openspec validate X` -> X validate;
`openspec archive X` -> X archive; an OpenSpec skill -> explore / update / sync / verify.
Calls before a window's first event belong to the change that event introduces (reading the plan before the change
exists counts for that change). After an archive, free prompts are `(none)`. Planning that happens before any change
(for example writing `PLAN.md`) is `(none)`.

Limits: the stage split inside a change is approximate (Claude often writes plan and code in a few big responses),
and `validate`/`archive` last until the next event.

## Commands

```
node telemetry/summarize.mjs                      rebuild CSVs and print the tables
node telemetry/backfill-events.mjs "<dir>" "<label>" [--force]   recover markers from transcripts of a run that had no hooks
powershell telemetry/archive-transcripts.ps1      back up transcripts now
```

The CSV files cannot be rewritten while they are open in Excel; close them or work on a copy.

## One-time machine setup

* VS Code user settings must contain `claudeCode.environmentVariables` with `CLAUDE_CODE_ENABLE_TELEMETRY=1`,
  `OTEL_METRICS_EXPORTER=otlp`, `OTEL_LOGS_EXPORTER=otlp`, `OTEL_EXPORTER_OTLP_PROTOCOL=http/json`,
  `OTEL_EXPORTER_OTLP_ENDPOINT=http://localhost:4318` (it is machine-scoped; a workspace setting is ignored).
  This applies to every project; sessions of folders without these hooks show up as `unregistered`.
* Raw logs contain the account email and ids: share only the CSVs.
