# Design

## Context

When a run ends, one transaction stores the columns of `simulation_run` (the series as JSON text), six rows of `machine_result` and one row of `run_package` per generated package, up to 525,600. Completed packages, packages per colour, average lead time and energy per package have no columns (I-15). `GET /api/runs/{id}` reads one row, and the run view already reloads whenever runs may have changed. One Angular component wraps Plotly.

## Goals / Non-Goals

**Goals:**
- Reading a run never loads its package records into the application.
- The rules of I-18 are worked out in one place.

**Non-Goals:**
- Charts of values that ANA-4 does not name, and comparing runs in charts.
- Meeting PER-5 for the longest runs is measured in step 21.

## Decisions

### One query totals the package records
For an ended run the repository asks the database for the packages of the run grouped by colour: their number, the number completed and the sum of their lead times. From those few rows come the colour counts, the completed packages and the average lead time. The primary key `(run_id, package_id)` finds a run's records. Loading the records to add them up was rejected for the longest runs. The sum is read as a decimal number, so that it cannot overflow.

The queries of one run (the row, its machine results, the package totals) need no transaction between them: the end of a run is committed at once, and results are read only when the row shows its end.

### The backend derives, the UI formats
A pure record, `RunReport`, holds the results as the API gives them. Its factory works out energy per package, each machine's share and energy per package (0 for a divisor of 0) and `mostOverheated`, so ties and no overheating are tested without a database or a browser. The UI only formats and draws.

`results` is part of the single run, not a request of its own: the view needs both at once, and they can then never disagree.

Both energy series are in the API, being results of Table 4.3. Which one is charted depends only on T and is chosen by the UI, from the configured T, also for a run stopped early.

### The view
- A new `RunResultsComponent` takes the results and T and builds the values, its six chart definitions and its table once for each loaded run. The run view shows it for an ended run and a sentence otherwise.
- All charts are bar charts through the existing component, without Plotly's toolbar, resizing with the page. Values on bars and in hover texts have two decimals, and counts none. An axis of counts steps in whole numbers: Plotly would otherwise mark halves of an overheating event, so for counts up to 10 the step is set to 1. Each stands in a titled figure. Where a chart has at most 24 bars, each bar is labelled with its value, so that small results such as the packages of a one-hour run can be read without pointing.
- Hours and minutes are numbered from 1 on the axes: "1" is the first.
- Processed packages per machine are a result of Table 4.3 that ANA-5 does not list; they get a column of the machine table.
- Estimated throughput and estimated time per package are whole numbers by definition and are shown with two decimals like the real ones beside them.

## Risks / Trade-offs

- [A run of 365 days has 8,760 hours to chart and 525,600 records to total] → One grouped query and a bar chart of that size are expected to stay within the 3 s of PER-5; this is not measured here, and step 21 measures it.
- [The view reloads and redraws whenever any run starts or ends] → Rare, and the redraw updates the charts in place.
