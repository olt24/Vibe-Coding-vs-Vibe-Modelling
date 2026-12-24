# Proposal

## Why

Runs are stored permanently (SIM-9), but a user cannot look at them: there is no list of runs and no page with the parameters and results of one run. SRS ANA-1 asks for a list of the stored runs, ANA-3 for a view of one run (with a message for an unknown run), SIM-10 for an offer to open the results when a run ends, and PER-5 for a first page that loads in under 3 seconds with 20,000 runs. The "Open results" button of the run banner (step 15) is hidden until this page exists.

## What Changes

- New page `gui.RunList` (navigation entry "Runs"): runs newest first with name, start time, real duration and the parameter summary "s = …, g = …, n machines with m ≠ 1.0"; only the newest 50 runs are loaded (`RUN_PAGE_SIZE`), "Show more" adds 50; selecting a run opens `gui/RunView/<id>`.
- New page `gui.RunView(SimulationRun run)` with the parameters (T in minutes, s, g, six multipliers by machine name) and the stored results of Table 4.3, "Run not found" for an unknown ID, and a note while the run is still running.
- The run banner's "Open results" button is enabled, and every page shows a one-time dialog offering the results when a run that was seen active ends.
- A backend test loads the first window of 20,000 seeded runs in under 3 seconds.
- No model change.

## Capabilities

### New Capabilities
- `run-list`: the list of stored runs with windowed loading.
- `run-view`: the page with parameters and results of one run.

### Modified Capabilities
- `run-progress`: the results button of the banner is enabled and a dialog is offered when a run ends (the old requirement about the hidden button is replaced).

## Impact

- Frontend: `RunList`, `RunView`, `RunBanner` (`.gui`, `.java`, `.scss`), a plain helper class `RunListLogic`, `NavContainer.gui`, routing, tests.
- Backend: a performance test (tagged `slow`) with 20,000 seeded runs.
- Covers ANA-1, ANA-3, SIM-10, PER-5.
