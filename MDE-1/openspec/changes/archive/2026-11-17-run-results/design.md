# Design

## Context

`SimulationEngine` (steps 10 and 11) is exact and event-driven and knows its cumulative energy only at the time it was last advanced to. `RunStore.finishRun` (step 09) stores a `RunOutcome` with the Table 5.1 values. SRS Table 4.3 defines the run results; AC-2 to AC-6 give reference values. See proposal.md for the motivation.

## Goals / Non-Goals

**Goals:**
- One class that computes every Table 4.3 value, with the exact rounding rules, for a finished or stopped run.
- The values of AC-2 to AC-6, and a proven connection to `RunStore`.

**Non-Goals:**
- Live statistics and the runner (step 13), any UI, the run view (step 14).

## Decisions

**D1: `RunResults.of(engine, T, g)`.** An immutable value class computed once from the engine, the configured duration T in whole minutes and g. It does not change the engine. T is the configured duration also for a stopped run (SRS Table 4.3); the engine time is only used for the energy series and for what has happened so far.

**D2: Formulas.** Expected = ⌈T ÷ g⌉ with a small epsilon (1e-9) so that quotients like 60 ÷ 1.5 do not round up by floating-point noise. Estimated throughput = ⌊expected × 60 ÷ T⌋ and estimated time per package = ⌊T ÷ max(expected, 1)⌋ in integer arithmetic; real throughput = N × 60 ÷ T and real time per package = T ÷ max(N, 1) as doubles. Packages per hour from the creation times in ms: hour k holds the packages with `60,000·60·k <= creation < 60,000·60·(k+1)`; the list runs to the hour of the latest package, and is empty without packages. Average lead time over completed packages in simulated seconds, 0 if none. Energy per package = total ÷ N, 0 if N = 0.

**D3: Energy at every minute (engine).** `accountEnergy` is split at every multiple of 60,000 ms and records the cumulative total in a growable `double[]` (index 0 = 0 Wh). No new events are needed and nothing else changes: power × time is an integer number of W·ms, so the sums are exact and bit-identical to before. For the longest run (365 days) that is 525,600 numbers. Accessors: `getRecordedMinutes()` and `getTotalEnergyWhAtMinute(minute)` (rejects minutes beyond the recorded ones).

**D4: Energy series (interpretation).** The plan's interpretation 8: per minute if T ≤ 300 minutes, per hour otherwise. An entry is the cumulative energy at the interval end minus that at its start; the final partial interval up to the time the engine reached counts as one entry (using the engine's current total); a run stopped early ends at the stop instant; an engine that has not advanced gives an empty series. A literal reading of SRS Table 4.3 suggests two series (hourly for the whole run, per minute for the latest 300 minutes); the plan's single series is used because Table 5.1 stores one list (`energySeries`), and this is recorded as an interpretation.

**D5: Stored outcome.** `toOutcome()` fills the existing `RunOutcome` with the Table 5.1 values (expected, generated, throughputs, times per package, packages per hour, total energy, energy series, and the six machine outcomes). Completed packages, packages per colour, average lead time and energy per package are not stored (interpretation 17) but stay available as getters for the live statistics of step 13. Energy per package of a stored run is computed from stored fields when a run is shown (step 14).

**D6: Tests.** `RunResultsTest` checks every Table 4.3 value of AC-2 to AC-6 against the SRS (with the tolerances of the plan), the engine-level AC-7 (AC-3 parameters stopped at exactly 5 minutes: 2 generated, 1 completed, 20.26 Wh), the energy series (counts, sums, partial interval, stopped run, hourly for T > 300), edge cases (no package, hour boundary, invalid arguments), and the minute totals of the engine (cumulative, equal to a shorter run, stepwise equal to one step). A mock-based integration test runs engine → results → outcome → `RunStore.createRun/finishRun` → read back.

## Risks / Trade-offs

- [Rounding differences in expected packages] -> epsilon in ⌈T ÷ g⌉; the five reference values are tested.
- [Packages-per-hour lists are sensitive to the hour boundary] -> exact integer comparison of ms; `[36]` and `[36, 34, 16]` are tested.
- [Memory for 365-day runs] -> about 4 MB for the minute totals; acceptable.
- [The single energy series differs from a literal reading of Table 4.3] -> recorded as an interpretation; changing it later affects only the series builder.
