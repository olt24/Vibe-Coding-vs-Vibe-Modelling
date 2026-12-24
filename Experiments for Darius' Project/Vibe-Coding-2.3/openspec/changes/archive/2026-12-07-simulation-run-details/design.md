# Design

## Context

See proposal.md - Why. `GET /api/simulations/{id}` returns the run with `simMachines` (each with `slotKey`, `name`, `currentState`, `simConfig`, `result` or null, `actionLog`). `POST .../stop` answers 200 with the run, `POST .../restart` 201 with the new run, both 409 `{message}` when not allowed. Pushed `simulation` messages are the run without `actionLog`; `simulationLog` is `{simulationId, simMachineId, slotKey, lines}` with the whole window. `LiveDataService` owns the single socket and ignores `simulationLog`. `MachineDetailsDialogComponent` is the existing dialog pattern.

## Goals / Non-Goals

**Goals:** a live details dialog with stop and restart; merge rules as pure, unit-tested functions.

**Non-Goals:** export/import (step 14), per-slot result figures beyond progress (comparison, step 15), any backend change.

## Decisions

- **Dialog, not route**: opened from the list with `MatDialog`, like the machine details (no new route in the navigation).
- **Service**: `LiveDataService` gets `runMessages$` and `logMessages$` (Subjects fed by `simulation` and `simulationLog`), `getSimulation(id)`, `stopSimulation(id)` and `restartSimulation(id)`; stop and restart answers are upserted into `simulations$`.
- **Merging** (`simulation/run-details.ts`, pure): one `mergeRun(current, incoming)` for snapshots, action answers and pushes. An ended run is not replaced by a RUNNING one. Each slot's log is the window with the larger line total, where total = N + (length - 1) if the first line is "N lines skipped", else the length; so a late snapshot or message cannot take lines away and a push without logs keeps them. `applyLog(current, message)` follows the same rule. Alternative considered: sequence numbers from the backend, rejected because it needs a backend change.
- **Messages before the snapshot**: log messages that arrive while the first GET is pending are held and merged when it answers.
- **Rendering**: a collapsed log renders only its toggle with the line count. An expanded log is one `<pre>` holding the joined window, so 400 lines are one text node. Slots are tracked by `simMachineId`.
- **Run list**: the list's upsert also keeps an ended run ended, because a start or restart answer can arrive after the pushed end of a fast run.
- **Reconnect**: on each later `connected$` true the dialog loads the run again.
- **Restart** switches the open dialog to the new run (state reset, same subscriptions, filtered by the current id).
- **Tests**: Karma for the four summaries, merge rules, service calls and the dialog; Playwright against the real backend for open/stop/restart (AC-10 timing) and for the fast verbose run.

## Risks / Trade-offs

- [A stale snapshot could briefly show older slot progress of a running run] → the next 250 ms push corrects it.
- [Playwright AC-10 and speed runs add about 15 s to the build] → accepted; they replace manual checks.
