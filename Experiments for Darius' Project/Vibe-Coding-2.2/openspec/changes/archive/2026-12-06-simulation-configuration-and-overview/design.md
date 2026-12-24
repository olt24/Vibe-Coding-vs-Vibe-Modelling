# Design

## Context

The UI has a `LiveDataService` (REST snapshot, `/ws`, 2 s reconnect with refetch) and an empty `SimulationOverviewComponent`. The backend serves `GET/POST /api/simulations` and pushes `simulation` messages (run details without logs).

## Goals / Non-Goals

- Goals: all Table 3.3 parameters with defaults, validation before sending (SIM-1), live list with filter and sort, pure testable functions.
- Non-Goals: run details, stop, restart, export, import, estimate (steps 13, 14, 16).

## Decisions

1. **Pure functions first.** `run-form.ts` holds `defaultForm(runCount)`, `validateForm(form)` (first problem as a message, or null), `toRequest(form)` and the constants `SPEED_PRESETS` and `MACHINE_OPTIONS` (line order). `run-list.ts` holds `statusOf`, `filterRuns` and `sortRuns`. Components only bind them.
2. **Form model.** Numbers are `number | null` (null = empty or not a number); validation requires integers, so `10.5` and empty are refused with a message. The name default is `Simulation n`, n = number of known runs + 1, set when the view opens and after a run was started (I-11). Speed is chosen from the presets only (`<select>`), default 1.
3. **Validation order and texts.** Name blank; speed not a preset; error chance outside 0 to 100 ("Error chance must be between 0 and 100 %"); non-recoverable chance likewise; retries < 0; recovery < 0; red or blue < 0 or not an integer; red + blue = 0 ("At least one workpiece is needed"); seed outside 0 to 2147483647; partial run without machine ("Select at least one machine or choose a full run"). The first problem is shown in `data-testid="form-error"` and nothing is sent.
4. **Request.** `toRequest` uses the Table 3.3 names; `machineKeys` is the selected keys in line order joined by commas for a partial run and an empty string for a full run; `allMachines` is the full flag. A 400 answer shows the server's message; success clears the message, adds the run to the list at once and resets the name default.
5. **Live list.** `SimulationDataService` loads `GET /api/simulations` (and again after every WebSocket connect) and merges each `simulation` message into the summaries by `simulationId`, adding unknown ids. `LiveDataService` gets `push$`, an observable of `{type, data}` for every well-formed message, so both services share one socket.
6. **Status and sorting.** Status text is `running`, `finished`, `failed` (from `state`). Sort keys: start time (default, descending; ties by id), status (running < finished < failed), name (case-insensitive); ascending or descending. The filter is all, running, finished or failed.
7. **Mode column.** `full` or `partial` from `fullSimulation`; machines column shows `countMachines`; duration in s; consumption in Wh.

## Risks / Trade-offs

- The count for the default name comes from the list loaded so far; a run created elsewhere in between can give a repeated name, which is allowed.
- Native inputs and selects are used instead of Material form fields to keep the form small and testable.
