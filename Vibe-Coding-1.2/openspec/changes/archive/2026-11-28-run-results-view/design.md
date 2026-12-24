# Design

## Context

When a run ends, `RunStore` writes in one transaction its totals and series (series as JSON text) to `simulation_run`, one `machine_result` row per machine and one `run_package` row per generated package. Completed packages, packages per colour, average lead time and energy per package are not stored. `RunReader` reads a run with its parameters in one query. The run view shows them and reloads when the runs change. A reusable Plotly chart component loads the library when first needed.

## Goals / Non-Goals

**Goals:** figures that equal the simulation's own; a fixed number of queries; every charted value also readable as text.

**Non-Goals:** schema changes or new stored values; optimization controls; the PER-5 timing (step 21); exporting results.

## Decisions

**Three queries for an ended run.** The run's row now includes its stored results. If it has no end, there are no results and nothing else is read. Otherwise one query groups the run's packages by colour, giving per colour the count, the number completed and the sum of their lead times, and one reads the six machine rows. The results were committed together with the end, so a row read with an end finds them all. The grouped query uses the primary key's `run_id` prefix. Alternative: loading the packages and counting in Java, which moves up to 525,600 rows for what the database can add up.

**The same arithmetic as the engine.** The average lead time is the sum of whole microseconds ÷ 10⁶ ÷ the number completed, so a test can require it to equal the engine's value exactly. Energy per package is the stored total ÷ the stored number generated.

**The backend derives, the view formats.** Share, energy per package per machine and `mostOverheated` are computed in `analysis/` as part of the results, so ties, no overheating and zero divisors are defined and tested at the API. The API gives both energy series, as both are results of Table 4.3; the view picks the one ANA-4 asks for from the configured T, and uses only that. Alternative: the API picking the series, which would withhold a stored result.

**`results` is one nested object**, null without results, so that the fields a client can rely on are all there or all absent.

**View in two parts.** `RunDetailComponent` keeps name, state and parameters and hands the results to a new `RunResultsComponent`. That component builds its six charts once for each results object it is given: traces and layouts are kept as values, not recreated on every change detection, which would redraw the charts continually. When a reload returns results equal to those shown, the view keeps the old object, so that an ended run's charts are not redrawn each time another run starts or ends.

**Charts.** All six are bar charts: per machine, per hour, the two pairs "estimated" and "real", and the energy series, which holds up to 300 minutes or 8,760 hours. A bar shows each interval of the series with its own value, also the last and a single one; a stepped line would draw neither. The x-axis of a series is the number of the minute or hour from the start, counted from 0, as the packages per hour are. Each chart has a heading and an accessible name. No mode bar.

**Axes.** Where an axis spans only a few values, Plotly divides its steps into fractions: hour −0.4, or half an event. A y-axis of counts whose values are all at most 5, and an x-axis numbering at most 10 hours or minutes, is therefore told to step by 1; beyond that Plotly's own steps are whole. Both axes use `automargin`, so that long machine names widen the margin instead of being cut off.

**The table on a phone.** Six columns do not fit in 360 px. Up to 560 px the stylesheet shows each machine's name on a line of its own above its five figures in equal columns. Because changing the display of table elements can take their meaning away from assistive technology, the table roles are written out. Alternative: scrolling sideways, which hides a column.

**Numbers.** Two decimals for energies, throughput, times, lead time and shares, also for the two estimated figures that Table 4.3 rounds down to whole numbers. Counts are whole numbers. Packages per hour are listed hour by hour; for a long run the list scrolls in its own box.

## Risks / Trade-offs

- [A year-long run has 8,760 hourly values and as many entries of packages per hour] → one trace each, and a scrolling list; the largest run is timed in this step.
- [The grouped query costs more for large runs on every reload of an open view] → reloads happen only when runs change; PER-5 is measured in step 21.
- [Charts are drawn only once Plotly has loaded] → the values are on the page as text before that.
