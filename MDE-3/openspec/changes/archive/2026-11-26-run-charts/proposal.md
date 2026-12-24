# Proposal

## Why

The run results page shows numbers only. Users need to see a run: where machines overheated, how packages and energy developed over time, and how estimate and real values differ (SRS ANA-4), and they need a per-machine energy table that points to the machines with the most overheating events (ANA-5).

## What Changes

- The page `RunView` gets six charts: overheating events per machine (bar chart, six bars in process order), packages per simulated hour (bar chart, labels "h0", "h1", ...), estimated against real throughput (bar chart, two bars, packages/h), estimated against real time per package (bar chart, two bars, min), total energy over simulated time (line chart from the stored energy series, x labels in minutes if T <= 300 min, else in hours), and energy per machine (bar chart, Wh).
- The page `RunView` gets a machine table in process order: energy (Wh), share of the total energy (%), energy per generated package (Wh, 0 if no package was generated) and overheating events, plus a line naming the machine or machines with the most overheating events (all machines tied at the maximum; none when the maximum is 0).
- The chart data and the table figures come from a plain, unit-tested helper class; the page builds the chart data objects once per loaded run and returns the same object on later change-detection cycles.
- Out of scope: comparing runs (step 20), live charts during a run, any model or backend change.

## Capabilities

### New Capabilities
- `run-charts`: the charts and the per-machine energy table on the results page of a run.

### Modified Capabilities

(none)

## Impact

- Frontend only: `RunView.java` and `RunView.gui` (+ scss), a new helper `RunCharts` in `frontend/src/main/java/gui`, tests (JVM helper test, SimulatedGUI page test with the AC-5 run). No model, schema or backend change.
- Covers ANA-4, ANA-5.
