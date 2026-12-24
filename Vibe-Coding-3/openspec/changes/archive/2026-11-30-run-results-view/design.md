# Design

## Context

When a run ends, `RunStore` writes to `simulation_run` the expected and generated packages, both throughputs and times per package, total energy and the three series as JSON, six `machine_result` rows and one `run_package` row per package. `RunReader.find` reads a run and its parameters; the run view shows them and loads again when a run starts or ends. `PlotlyChartComponent` draws any chart and loads Plotly lazily. PLAN.md Interpretations I-15, I-17 and I-18 are binding. See proposal.md for motivation.

## Goals / Non-Goals

**Goals:**
- Every number is worked out in one place, and a run read from the database shows what the simulation reported.
- A run of 365 days opens without drawing or building thousands of elements at once.

**Non-Goals:**
- Measuring PER-5 with large databases (step 21).

## Decisions

### Reading the results
`RunReader.find` adds `results` for an ended run with two further queries: the six `machine_result` rows, and one aggregate over the run's `run_package` rows grouped by colour, giving per colour the count, the completed count and the sum of lead times. From these and the stored totals follow completed packages, packages per colour, average lead time (the sum ÷ completed, in simulated seconds) and energy per package (total ÷ generated, 0 for none). So a run takes at most three queries.
Alternative: loading the package rows and counting in Java — rejected: a year-long run has 525,600 of them.

### Machine figures on the backend
The response carries each machine's share and energy per generated package and the list of machines with the most events, so I-18 is applied and tested in one place.

### Series
Both series are sent as stored: at most 8,760 hours and 300 minutes. The view charts minutes when T, from the parameters, is at most 300, else hours; such a run's minute series holds all its minutes. The values of both are in a closed disclosure whose tables are built only when it is opened. For T above 300 the stored data does not say which minute a stopped run ended in, so the latest minutes are numbered from the oldest kept.

### Charts
A pure function turns the results into six chart descriptions: title, Plotly data and layout, and a sentence that describes the values for those who cannot see the chart. A series with at most 100 entries is drawn as bars, a longer one as a line, which Plotly draws as one path. The charts are made once per answer from the backend, so they are redrawn only when it changes.

### View
A component `app-run-results` below the parameters: the figures of the run, the charts in a grid that becomes one column in a narrow window, then the machine table, which scrolls sideways there, the sentence about overheating and the series values. Two decimals for Wh, packages per hour, minutes, seconds and the shares in percent; counts are whole.

### Tests
JUnit: results read back against the simulation that was stored, nothing completed, ties, no overheating, shares, the statement count, and unknown IDs as before. Karma: the chart descriptions with T = 300 and 301, long series, the component's texts and table, ties and none, and the view's three states. Browser: an ended AC-4 run with six drawn charts, the table and the named machine; the active run turning into results; `/runs/999999`.

## Risks / Trade-offs

- [8,760 rows in the hour table of a year-long run] → built only on request.
- [Six charts redraw when the view loads again] → it loads again only when a run starts or ends.
