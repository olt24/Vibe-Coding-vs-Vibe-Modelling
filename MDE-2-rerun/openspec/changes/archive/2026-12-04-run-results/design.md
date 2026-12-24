## Context

`SimulationEngine` knows packages, counters and the energy up to its current time. `RunStore.finishRun` takes a `RunTotals` record with one energy series. PLAN interpretation 8 (revised 2026-12-04) asks for both series of Table 4.3, and interpretation 17 keeps completed packages, colours, lead time and energy per package out of the database.

## Goals / Non-Goals

**Goals:** every value of Table 4.3 from one place, usable both while a run is active and at its end; AC-2 to AC-6.

**Non-Goals:** pacing, commands, UI, storing the values interpretation 17 excludes.

## Decisions

**D1 – `RunResults` is a record computed from an engine.** `RunResults.of(engine)` reads; `totals()` returns the `RunTotals` that is stored. Keeping the computation outside the engine leaves the engine with behaviour only.

**D2 – Whole-number rates use whole numbers.** With T and g in milliseconds, expected packages are `(T + g − 1) / g`, estimated throughput `expected × 3 600 000 / T` and estimated time per package `T / (max(expected,1) × 60 000)`. Floating point would turn exact quotients such as 60 ÷ 1.5 into candidates for rounding errors.

**D3 – The engine keeps an energy history.** While advancing it notes the total energy at every full simulated minute; between two events the powers are constant, so the value at a minute mark is exact whatever steps the caller takes. It keeps the marks of the last 300 minutes and one per full hour. Differences of marks give the series; the partial last interval comes from the current energy. Computing the series later from a log of power changes was rejected: the log grows with the run.

**D4 – Model and store.** `List<Double> energySeriesMinutes` joins `SimulationRun`; `RunTotals` gains the field after `energySeries`; `RunStore` stores it like the other lists, and `SimulationRunDbObserver` overrides its add method too. `energySeries` is the hourly series.

**D5 – Series end where the run ends**, at T or at the stop instant (interpretation 8). A run stopped at time 0 has empty series.

## Risks / Trade-offs

- [Series entries are differences of large sums and carry floating-point noise] → tests compare with a tolerance of 1e-6 Wh.
- [Computing results while a long run is active walks all packages] → under 300 000 packages for a year; a few milliseconds.
- [Schema change] → set `backend/data/` aside before the next start.

## Migration Plan

Set the local database aside; it holds no runs yet.

## Open Questions

None.
