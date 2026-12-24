# Design

## Context

`RunView` (step 18) shows a stored `SimulationRun`: `packagesPerHour`, `energySeries` (energy per simulated minute if T ≤ 300 min, otherwise per hour), the estimated and real throughput and time per package, the total energy and a `MachineResult` per machine (energy, overheating counter, processed steps). The chart components are `GemBarChart(data)` and `GemLineChart(data)`; their entries hold `Integer` values for bars and `Double` for lines, and their builders are the data types (no `.build().get()`). Lessons that apply: helpers called from a `.gui` are instance methods with wrapper return types, a helper runs on every change detection and a new chart object makes the browser redraw (so chart data is cached), widths are `.gui` parameters, and GUI files are backed up during dev-server work. See proposal.md.

## Goals / Non-Goals

**Goals:**
- The five charts and the machine table of ANA-4 and ANA-5.

**Non-Goals:**
- Comparison of runs (step 20), charts of live runs.

## Decisions

**D1: `RunChartLogic` (plain).** Pure functions over plain arrays: the share of each machine in percent, the energy per generated package, the machines with the most overheating events (all that are tied; none if the maximum is 0) and the text for them, the labels `h0, h1, …` and the labels of the energy series (`1 min, 2 min, …` if T ≤ 300 min, `1 h, 2 h, …` otherwise), and conversions to whole numbers. Shares are computed from the energies; the last machine takes the difference to 100 so that the column adds up exactly (rounded to 0.1 %).

**D2: Whole numbers in bar charts.** Bar chart values are `Integer`. Counts and packages per hour are exact. Throughput is in packages per hour (rounded), the time per package in seconds (the stored value is in minutes with decimals) and the energy per machine in mWh, so that small runs do not collapse to 0; the table shows the exact values in Wh.

**D3: Chart construction in the page class.** `RunView` builds `GemBarChartData` and `GemLineChartData` with plain loops from the stored values; `.gui` binds `data = <helper>(run)`. Each chart is cached per run (key: run id, generated packages and total energy), so a running run is rebuilt when its numbers change and a finished one is built once.

**D4: Table.** A `GemTable` with a `GemTableHeader` of five columns and a body iterating over the machine names; each cell comes from its own helper taking the machine name and the run. The line below names the machines with the most overheating events.

**D5: Tests.** `RunChartLogicTest` (shares, 100 % sum, ties, no events, labels, rounding) and SimulatedGUI tests with a stored run built from the AC-5 numbers (overheating counters 0, 1, 1, 5, 1, 1): six bars with these values, shares summing to 100 ±0.1, VacuumGripper01 named, hourly labels and values, series labels for T ≤ 300 and T > 300, a run without packages. A browser check: a finished run shows the five charts and the table.

**D6: Results of helper methods are read into local variables.** In the browser a helper that reads the results list of the run becomes asynchronous. A call whose result is indexed directly (`energies(run)[i]`) is not awaited and gives `NaN` or `undefined`; the table helpers assign the result to a local variable first (found in the browser check).

**D7: Throughput and time units.** The bar charts show throughput in packages per hour, the time per package in seconds, the energy per machine in mWh (D2); the energy line shows Wh per minute or per hour, as stored.

## Risks / Trade-offs

- [Integer bar values] -> units chosen in D2; the table shows exact values.
- [Chart redraw on every cycle] -> caching per run (D3).
- [Chart components untested in this project] -> verified in the browser check.
