# Design

## Context

`RunView` already loads the run, its `SimulationParameters` and its six `MachineResult` objects (sorted in process order) into fields in `loadChildren`. `SimulationRun` stores `packagesPerHour`, `energySeries`, the estimated and real throughput and time per package. No model change is needed.

## Decisions

1. **Plain helper `RunCharts`** (static, JSweet-safe loops, no framework types) computes everything numeric: the share per machine (machine energy / sum of the six machine energies x 100, all 0 when the sum is 0, so the shares sum to 100), energy per package per machine (0 for N = 0), the overheating maximum and the names at the maximum (none when the maximum is 0), the hour labels "h0".., and the energy x labels (minutes if T <= 300, else hours; one label per series entry). It is unit-tested on the JVM without the GUI.
2. **Chart data in the page HWC**: `RunView` builds `GemBarChartData` / `GemLineChartData` from the helper's arrays with the chart-type builders (no `.build().get()` on chart types, `montigem-charts`). The data objects are built once when the results are loaded (in `loadChildren`) and kept in fields; the getters bound in the `.gui` return the same object while nothing changed, because chart components redraw their whole animated SVG at every new data object (see the project note about `Monitoring.getChartData`). For a run that is still running the charts show the state at page load (no live update); the page already says the results are not final.
3. **Energy per machine as a bar chart** (not a pie): one builder family for five of six charts, fixed order, values readable on the axis.
4. **Table**: built from `GemRow`/`GemColumn` with a header row and one row per machine (not `GemTable`, which cannot grow in this project and needs `!important` sizing); the cell texts come from the helper. The tests assert on the cell texts, not on the component class.
5. **Units and rounding**: energy with one decimal (`SimulationFormRules.oneDecimal`), shares with one decimal, throughput as stored.
6. **Titles**: each chart sits in a `GemCard` with a title naming the quantity and unit.

## Risks

- The chart components must not fail on empty data (a run still running with no results yet): helpers return empty lists, and the charts are guarded behind `isRunFound()`.
- The first task checks the generated chart type names after `sync_gui2java2ts`, and that JSweet accepts the builder classes (they extend the data types in the transpiled form).

## Found while building

- The generated GUI TOP class already owns a getter `get<Instance>Data()` for every chart instance (`overheatingChart` gives `getOverheatingChartData()`), so the page methods that return chart data are named `compute...Data()`.
- A static helper in the page class gets observer arguments added to its calls by the transpiler and then fails to compile; the static chart builders therefore live in the plain class `RunChartData`.
- The generated bar entry types its numbers as `Integer`; decimal values are passed through an unchecked cast (they are plain numbers in JS).
- Browser only: a bar entry with `stack = null` draws axes but no bars. Each entry gets the stack name "bars". `GemBarChart` and `GemLineChart` have no `displayLegend` parameter, so the single-series legend stays.
- A running run's charts are built when the page loads (no live update); the run view says the results are not final.
