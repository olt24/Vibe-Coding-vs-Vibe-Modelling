# Design

## Context

The backend contract exists (steps 10 and 11): `POST /api/simulations` takes the Table 3.3 names and answers 201 with the run or 400 `{message}`; `GET /api/simulations` lists runs without slots; the WebSocket pushes `simulation` messages (a run with its slots, without logs). `LiveDataService` is the single socket owner and handles only `machine` and `stats`. The simulation overview is a title-only stub. Angular 17.3 (no `@let`), standalone components, Karma and Playwright already wired.

## Goals / Non-Goals

**Goals:** form with checks and list with filter/sort, live; checks and list logic as pure, unit-tested functions.

**Non-Goals:** run details, stop, restart (step 13); import/export (14); comparison (15); the time estimate in the form (later desirable step); any backend change.

## Decisions

- **Live data**: `LiveDataService` gets `simulations$ : BehaviorSubject<SimulationSummary[]>` loaded in `fetchSnapshots()` from `/api/simulations`, upserted by `simulationId` on `simulation` messages (the pushed run keeps only summary fields that matter; extra fields are harmless), and `startSimulation(request)` that POSTs and upserts the answer. One socket, one reconnect path (alternative: a second service with its own socket was rejected: duplicate reconnect logic).
- **Pure modules**: `simulation-config.ts` holds `SPEED_PRESETS`, `SLOTS` (key and label in line order), `FormValues`, `defaultForm(runCount)`, `validate(form): string | null` (first problem, in the order name, workpieces, error chance, machines, then other ranges) and `toRequest(form)`. `simulation-list.ts` holds `filterRuns`, `sortRuns`, `statusLabel`, `modeLabel`. Both are covered by Karma without TestBed.
- **Checks**: integers are tested with `Number.isInteger` and range 0..2147483647 (percentages 0..100); empty or non-numeric input arrives as `null`/NaN and counts as outside Table 3.3. The message names the parameter.
- **Default name (I-11)**: computed from `simulations$.value.length + 1` when the view is opened, again after the first snapshot arrives while the user has not edited the name, and after each reset. After a start the answer is upserted before the reset so the new run is counted.
- **Machine keys (I-10)**: the selected keys are filtered from `SLOTS` order, joined by commas; a full run sends an empty string.
- **Form technology**: template-driven `FormsModule` with plain inputs and `data-testid`s, Material only for buttons/toggle already used elsewhere; no `@let`.
- **List**: a table of rows with `data-testid="run-row"`; state `RUNNING/FINISHED/FAILED` shown as lowercase words; start time sorts by the ISO string, ties by id in the same direction; name sorts with `toLowerCase()`.
- **Tests**: Karma for the four SIM-1 refusals, defaults, request building, filter and sort, and the service upsert; Playwright runs against the real backend (port 8090): the AC-5 run at speed 100 ends finished with 144 Wh and 6 machines, and a blank name shows a message and adds no row.

## Risks / Trade-offs

- [Runs from other Playwright tests share the backend] → assertions are relative (the new row by its unique name, row count unchanged on refusal).
- [Pushed `simulation` messages every 250 ms re-render the list] → rows are tracked by id; the list is small.
