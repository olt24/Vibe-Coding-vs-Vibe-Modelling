# Design

## Context

See proposal.md. The "UI-only computations" and "Routes" decisions of `PLAN.md` apply and are not repeated.

Observed:

- `SimulationComparison.gui` is a heading inside `NavContainer`; its route and the sidebar entry exist.
- The run data holds what the view needs: a run's `state`, `fullSimulation`, `duration`, `totalConsumption`, `avgConsumption`, `countMachines`, and for each slot that has started a `SimMachineResult` with `processedPackagesCount`, `errorCount`, `downtimeMs`, `simulatedDurationMs`, `realDurationMs`, `duration`, `consumption` and `throughput` (a double, unrounded). A slot without a result has none, and `getResult()` of a missing result logs an error: `getResultGem().isPresent()` first.
- The overview and the run details show the patterns to reuse: page parameters set in `init`; a copy of the manager's current run list handed on when a run is added (`notifySimulationAdded`; a copy of the page's own copy would miss runs); a run chosen by its `simulationId`; slots in line order by `RunDetailText.inLineOrder` (the slot key comes from the process name of the slot's configuration); explicit status and mode texts (`SimulationList`); rows made of `GemRow`s of `GemText`, as a `GemTable` fails when its body changes live; helpers that accept `null`, because a nested component and a just-added run are empty at first.
- The step 10 publisher writes the run's duration every second and the slots' results every 200 ms, so a view that reads them through the domain objects redraws as often as that.

## Goals / Non-Goals

**Goals:**

- Aggregates and texts that are plain, JVM-tested Java with the numbers of AC-5 and AC-6.
- A comparison that follows running runs and costs little while a side is collapsed.

**Non-Goals:**

- More than two runs, charts, changes to the model or the backend.

## Decisions

**`RunComparison` in `gui/logic`, plain Java.** It reads a `Simulation` and returns the numbers and texts, all `null`-safe:

- `labels()`: the ten row labels in order (Status, Mode, Duration (s), Total consumption (Wh), Average consumption (Wh), Average throughput (pkg/h), Total downtime (s), Processed workpieces, Errors, Machines).
- `valueText(run, label)`: the text of a row for a run (empty for no run). Status and mode use `SimulationList` texts, duration, consumption, average consumption and machines are the run's own values, and the rest are aggregates.
- Aggregates over the slots that have a result: `averageThroughput(run)` (the mean of the unrounded `throughput`, 0 if none), `totalDowntimeMs(run)`, `processed(run)`, `errors(run)`.
- Formatting: `oneDecimal(double)` rounds half up on the tenth with integer arithmetic (`548.58` gives `548.6`), `secondsText(ms)` gives `30 s` or `1.5 s` (one decimal only when not whole).
- `slotsWithResult(run)`: the slots in line order that have a result; a list that is new on each call and compared with `sameSlots` by the component, as in the run details.
- Per-machine texts: `machineKey(slot)`, `processedOf`, `errorsOf`, `downtimeMsOf`, `plantMsOf`, `realMsOf`, `realSecondsOf`, `consumptionOf`, `throughputOf` (one decimal).

**The page chooses by identifier.** Page parameters: the runs, `leftId` and `rightId` (strings, empty for no choice) and `leftExpanded` and `rightExpanded`. Each choice is a `GemDropdownInput` whose options are the runs as `Option(simulationId, "<id> - <name>")` plus an empty first option; the option list keeps its instance while the ids and names are the same. The chosen run of a side is found by id as a list of none or one, kept while the choice is the same. When a run is added the page hands on a copy of the manager's list, as the overview does, so the choices and a chosen run follow the data.

**Rows that line up.** A single list of the row labels is iterated once; each row is a `GemRow` with the label, the left value and the right value (`getLeftValue(label)`, `getRightValue(label)`, each used once), so that the two sides align and each helper is used once in the file. Values are read from the chosen run on every redraw, so they follow the run: its duration changes every second, which redraws the rows.

**Machine results.** Each side has a toggle (`GemButton`, **Show machines** or **Hide machines**) and, only while it is open, a reusable component `ComparisonMachines(run)` that draws a header row and one `GemRow` per slot with a result, in line order, with a `GemText` for each of the eight values (fixed widths so the columns line up). Collapsed sides draw nothing. Each guard sits in its own column (two guards in one array do not parse).

**Tests.** Plain JVM tests (with the mock setup, to build runs) for `RunComparison`: the aggregates for the AC-5 and AC-6 results of SRS Table 7.2 (the throughputs unrounded, mean 548.6 and 579.6, downtime 0 s, 12 processed, 0 errors), downtime in s for whole and fractional seconds, `oneDecimal` at its edges, machines without a result, a run without slots, and `null`. Mock tests of the page: no choice shows empty rows, the rows of a chosen run, both sides at once, the same run on both sides, a choice that survives a new run, the options, and the toggles. Browser checks: AC-5 against AC-6 with their values, expanding the AC-5 side, and a running run followed live.

## Risks / Trade-offs

- [The values may not redraw when a slot's result changes, because they are read through slot and result objects in plain helpers] → the run's `duration` changes every second while it works and redraws the view, as in the details; the browser check follows a running run, and if a value stays stale the page observes the chosen runs as the overview does.
- [Many fast writes of a verbose run may load the view] → the aggregates are cheap sums over at most six slots; the machine table is drawn only when open.
- [`throughput` rounding: the stored value is a double, but the engine may have rounded it] → the AC-5 and AC-6 means from the stored values are checked in the browser against 548.6 and 579.6; if the stored values were rounded, the check shows it and the design is updated.
- [A run chosen on a side may disappear] → runs are never deleted; a choice of a run that is not in the list shows empty rows.
- [Two grippers have the same machine name] → the slot key comes from the process name, as in the run details.

## As built

- The machine results of a side start with a title line `Machines of run <id> - <name>`, so that two open sides can be told apart.
- The two choices share one list of options; the helper that keeps a side's expanded run is inlined in the page, as a private static helper called from a template getter gets extra arguments in the generated TypeScript.
- The average throughput of the engine's real runs came out as 548.6 and 579.6 in the browser; the JVM tests use the unrounded values to pin the rule that the mean is taken before rounding.
