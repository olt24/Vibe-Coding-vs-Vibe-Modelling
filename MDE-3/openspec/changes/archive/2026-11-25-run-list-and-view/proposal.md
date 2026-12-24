# Proposal

## Why

Stored runs must be browsable and readable: a list of all runs and a page with the parameters and results of one run (SRS ANA-1, ANA-3), usable with 20,000 stored runs (PER-5). When a run ends, the UI should offer its results (SIM-10), which the run banner of step 15 already prepares behind a switched-off button.

## What Changes

- New page `RunList` (navigation entry "Runs"): the stored runs newest first (highest ID first) with name, start time, real duration and a parameter summary "s = …, g = …, n machines with m ≠ 1.0". It shows 50 runs at a time and a "Show more" button adds 50 more; only the runs of the shown window are loaded, never all runs. Selecting a run opens `gui/RunView/<id>`.
- New page `RunView` for one run: its parameters (T in minutes, s, g, the six multipliers by machine name) and all stored results of Table 4.3 (expected, generated, estimated and real throughput, estimated and real time per package, packages per hour, total energy, energy per package, and per machine the energy, overheating counter and processed steps); the results that are not stored for finished runs are named as unavailable. A run ID that does not exist gives the message "Run not found". A run that is still running says so.
- The run banner's "Open results" button is switched on and goes to the last ended run, and a one-time dialog offers to open the results when a run ends while a page is open.
- Out of scope: comparison of runs (step 20), charts and the per-machine analysis (step 19), optimization (steps 21 to 23).

## Capabilities

### New Capabilities
- `run-list-and-view`: listing stored runs, opening one run's parameters and results, and the offer to open the results of a run that has just ended.

### Modified Capabilities

(none)

## Impact

- Frontend: new pages `RunList` and `RunView` with HWC and helpers, `NavContainer` gets the entry "Runs", `RunBanner` gets the dialog and the switched-on button; tests. Backend: tests only (the 20,000 run load test). No model or schema change.
- Covers ANA-1, ANA-3, SIM-10, PER-5.
