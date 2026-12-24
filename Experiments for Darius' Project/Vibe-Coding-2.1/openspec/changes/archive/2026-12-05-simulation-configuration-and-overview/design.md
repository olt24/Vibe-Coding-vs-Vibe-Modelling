# Design

## Context

`LiveDataService` owns the one WebSocket, loads machines and statistics after each connect and applies pushed messages, holding back those that arrive while loading. `GET /api/simulations` and the `simulation` message carry runs without logs. The UI is Angular standalone components with Material; `/simulation` shows only its title. See proposal.md for motivation.

## Goals / Non-Goals

**Goals:**
- Form checks and list order testable without a browser view.

**Non-Goals:**
- Estimates, run details, action logs, stop, export and import, comparison.

## Decisions

**Runs in the live data.** `LiveDataService.runs$` (null until loaded) joins the existing snapshot and message handling; a second socket would repeat reconnecting and held messages. Runs are replaced by `simulationId`; a snapshot replaces them all, so a restarted backend's runs take over. `simulationLog` messages stay ignored.

**Pure logic apart from views.** `run-form.ts` holds the defaults, the checks returning the first problem as text, and the request built from the form; `run-list.ts` holds filtering and sorting. Two components, the form and the list, sit in the overview.

**Form.** Template-driven with `FormsModule` on one plain object. Number inputs may hold nothing or a fraction; the checks cover that rather than the inputs, so there is one message for each problem. Slot checkboxes are kept by key and the request lists them in line order.

**Suggested name.** Set from the number of runs when they first arrive, after a reset and after a start, but only while the field holds the previous suggestion.

**Starting.** The button is disabled while the request runs. The answered run is added to the live data unless a pushed one is already there, so it shows even if the connection is down.

**List.** A plain table with a status filter, a sort field and a direction. Equal values are ordered by `simulationId` in the same direction.

## Risks / Trade-offs

- [Every connect loads all runs] -> Without logs they are small; DAT-3 needs them all listed.
- [Many running runs redraw the table four times a second each] -> Rows are tracked by identifier.
