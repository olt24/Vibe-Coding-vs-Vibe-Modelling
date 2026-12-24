# Design

## Context

`gui.RunView` shows parameters, result lines and one row per machine. The chart components of the framework take bar and pie values as whole numbers (`List<Integer>`) and line values as `Double`; their data objects are built in the page, and a chart redraws when it is handed a new object.

## Goals / Non-Goals

**Goals:** ANA-4 and ANA-5 on the existing view.

**Non-Goals:** comparing runs (20), suggestions (21 on), charts of a run that is still running.

## Decisions

**D1 – A helper for the chart data.** `gui.RunCharts` builds the data from plain lists and numbers; the page reads the run through methods taking the run. Each chart keeps its data object until its values change, as the monitoring page does, so that it is not redrawn on every change detection.

**D2 – Exact values in bar charts.** In the browser a number is a number, so the value of a bar is handed over unrounded through a one-line replacement; the JVM, where the type is `Integer`, sees it rounded. The exact figures also stand in the bar labels, which tests can check. Rounding was rejected: 1.67 min would be drawn as 2.

**D3 – Energy per machine as bars**, like the other per-machine chart; a pie takes whole numbers too and compares six similar shares worse.

**D4 – Energy over time** uses `energySeriesMinutes` for T ≤ 300 min, labelled by minute, else `energySeries`, labelled by hour (interpretation 8).

**D5 – One table instead of the machine rows**, a `GemTable` keeping the processed steps of ANA-3. Shares are taken of the sum of the six energies and shown with two decimals, so that rounding stays within 0.1 in total.

**D6 – The hour-by-hour line scrolls.** For a run of a year the line of packages per hour has 8,760 entries and pushed table and charts far down; it keeps all of them and scrolls within itself. Found in the browser check.

## Risks / Trade-offs

- [A run of a year has 8,760 hourly points] → drawn once; checked in the browser.
- [Chart rendering cannot be seen by JVM tests] → every chart is checked in a real browser.

## Open Questions

None.
