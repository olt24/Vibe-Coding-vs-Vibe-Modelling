# Proposal

## Why

The run view (step 18) lists the parameters and results of one run as text. SRS ANA-4 asks for charts of the results (overheating events per machine, packages per simulated hour, estimated against real throughput and time per package, total energy over simulated time, energy per machine) and ANA-5 for a table per machine with its energy, share of the total energy, energy per generated package and overheating events, naming the machine or machines with the most overheating events.

## What Changes

- The run view shows five charts: overheating events per machine (bar chart, process order), packages per simulated hour (bar chart, labels "h0", "h1", …), estimated against real throughput and estimated against real time per package (two bar charts with two bars each), total energy over simulated time (line chart, x labels in minutes if T ≤ 300 min, otherwise in hours) and energy per machine (bar chart).
- The run view shows a table per machine in process order with energy (Wh), share of total energy (%), energy per generated package (Wh, 0 without packages) and overheating events, and a line naming the machine or machines with the most overheating events (all machines tied at the maximum, none if the maximum is 0).
- A plain helper class `RunChartLogic` computes the numbers, labels and texts; the chart data is built in the page class. Charts of a run are built once per run and reused, so that the browser does not redraw them on every change detection.
- No model or backend change.

## Capabilities

### New Capabilities
- `run-charts`: the charts and the machine table of the run view.

### Modified Capabilities

None.

## Impact

- Frontend: `RunChartLogic`, `RunView` (`.gui`, `.java`, `.scss`), tests.
- Covers ANA-4 and ANA-5.
