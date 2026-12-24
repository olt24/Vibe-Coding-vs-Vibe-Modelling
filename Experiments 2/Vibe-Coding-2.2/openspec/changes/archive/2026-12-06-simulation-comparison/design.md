# Design

## Context

`SimulationDataService` serves the list of runs and `watch(id)`, a live stream of one run with its slots' results. The comparison needs only these.

## Goals / Non-Goals

- Goals: correct aggregations (I-16), live updates, two independent panels, a pure tested core.
- Non-Goals: more than two runs, charts, export.

## Decisions

1. **Pure aggregation.** `runMetrics(details)` returns status (running, finished, failed), mode, duration (s), total and average consumption (Wh, as served: `totalConsumption`, `avgConsumption`), average throughput (mean of the slot results' throughput, 0 if none), total downtime in seconds, processed and errors (sums over the slots that have a result) and `countMachines`. `machineRows(details)` lists every started slot's results in line order.
2. **Formatting.** Throughput with one decimal (`548.6`, `0.0`); downtime in seconds from milliseconds, a whole number when whole, otherwise one decimal (`0`, `30`, `1.5`); plant duration and real duration in ms, `duration` in s, as served.
3. **Choosing.** Two selects list all runs ("#id name"), default none; each panel watches its chosen run through `watch(id)` with a `switchMap`, so changing the choice stops watching the old run. The same run may be chosen on both sides.
4. **Expanding.** Each panel has its own toggle for the machine table, closed by default; the table is rendered only while open.
5. **Not started.** A slot without a result is not listed; the panel states how many of the run's slots have results.

## Risks / Trade-offs

- A slow details load shows "Loading" in the panel; a failed one leaves it empty until the next reconnect reloads it.
- Average throughput is computed from the throughput values the backend serves per slot, rounded only for display.
