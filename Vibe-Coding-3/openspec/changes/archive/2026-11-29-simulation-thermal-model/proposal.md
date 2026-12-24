# Proposal

## Why

The simulation engine behaves like a line whose machines never get hot. The SRS model includes heat: a machine that handles too many packages too quickly overheats, stops and restarts, which changes how many packages the line completes and how much energy it uses. Without this, the engine cannot meet AC-4 to AC-6 (PLAN.md step 10).

## What Changes

- Give each machine a heat level that rises with every package it receives by transfer and falls with time.
- Let a machine whose heat level exceeds the threshold overheat: it stands still without power, then restarts at restart power, shows OVERHEATED meanwhile, and only then goes on with its work.
- Tell for each machine its heat level, overload percentage and overheating counter, count overheating events in the run results, and report each event as it happens.
- Meet the expected values of AC-4, AC-5 and AC-6.

Out of scope: running, storing, showing or logging a simulation (later steps). Nothing a user can see changes.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `simulation-model`: adds heat, cooling, overheating and the report of each event; changes the order of simultaneous events, when "when" exits are taken, the simulated state, the power drawn and what the status of a machine tells.
- `run-results`: the acceptance values now include AC-4, AC-5 and AC-6.

## Impact

- Code: `simulation/engine` in the backend and its tests. The status of a machine gains fields. No API, dependency or table changes.
- Covers: MOD-5, MOD-6, MOD-7, MOD-9, AC-4, AC-5, AC-6.
