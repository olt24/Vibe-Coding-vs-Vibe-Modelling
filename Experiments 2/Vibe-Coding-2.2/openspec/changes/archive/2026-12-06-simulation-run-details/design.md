# Design

## Context

The backend serves `GET /api/simulations/{id}` (run, config, machines with result and `actionLog`), `POST .../stop` and `.../restart`, and pushes `simulation` (details with `actionLog` null) and `simulationLog` (`simulationId`, `slotKey`, `lines`). The UI has `SimulationDataService` for the list and a reusable machine details dialog to copy the dialog pattern from.

## Goals / Non-Goals

- Goals: live details with logs, correct summary texts, stop and restart, a UI that stays responsive with 400-line logs.
- Non-Goals: export/import, comparison, any change to the backend.

## Decisions

1. **`watch(id)` in `SimulationDataService`.** An observable that loads the snapshot, merges pushes for that id and reloads after a reconnect. A `simulation` message replaces the run data but keeps each slot's known log; a `simulationLog` replaces that slot's lines. When a `simulation` message shows the run no longer RUNNING after it was, the snapshot is reloaded once so the final logs are certainly complete.
2. **Actions.** `stop(id)` and `restart(id)` post and merge the answer into the run list; `restart` returns the new run's summary. The dialog shows Stop only for RUNNING and Restart only for ended runs; after a restart it closes and opens the dialog of the new run.
3. **Summary text** is a pure function (`run-details.ts`): RUNNING "Running for d s"; FINISHED "Completed in d s"; FAILED with reason "Stopped by user" "Stopped by user after d s"; other FAILED "Failed after d s: <reason>"; d is the run's `duration` (whole seconds).
4. **Slots.** Total workpieces = red + blue of the run configuration; processed from the slot's result (0 before it started). Each slot shows `name (slotKey)`, `processed / total`, the state and a toggle that shows the log. The log is rendered only while expanded (`@if`), as a `@for` over the window (at most 400 lines including the "lines skipped" line) tracked by index.
5. **Opening.** Rows of the list become buttons-like (click and keyboard) opening the dialog (wide, scrollable, reusable via a static `open`).

## Risks / Trade-offs

- A log window replaced every second for an expanded log re-renders 400 lines; acceptable and bounded.
- Pushes arriving before the first snapshot are ignored; the snapshot is newer than them.
