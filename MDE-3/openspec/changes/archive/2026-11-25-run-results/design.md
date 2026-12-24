# Design

## Context

`SimulationEngine` knows packages, per-machine energy, overheating counters and processed steps, but not energy over time. Table 4.3 needs a series.

## Decisions

- **`RunResults`.** `RunResults.of(SimulationEngine)` builds an immutable value object; T and g come from the engine (`durationMs()`, new `creationIntervalMs()`), so a stopped run automatically uses the configured T. Integer arithmetic on milliseconds avoids floating-point rounding for the rounded-up and rounded-down values: expected = ceil(durationMs ÷ gMs), estimated throughput = floor(expected × 3,600,000 ÷ durationMs), estimated time per package = floor(durationMs ÷ (60,000 × max(expected, 1))).
- **Energy series.** The engine records the cumulative total energy at every multiple of the series interval (60,000 ms if T ≤ 300 min, else 3,600,000 ms) while it integrates; power is constant between events, so boundaries inside a span are interpolated exactly. `RunResults` turns the cumulative values into per-interval energies and appends the partial interval up to the simulated time reached when it is non-empty (interpretation 8).
- **Packages per hour.** Counted from the creation times; the list length is the hour of the latest created package plus one.
- **Not stored.** `RunResults` also exposes completed packages, packages per colour, average lead time and energy per package; `toStoredValues()` returns the `RunResultValues` of step 09 and leaves those out (interpretation 17).
- **Tests.** Table 4.3 values for AC-2 to AC-6, series length and sum, stopped runs, the zero-package case, `toStoredValues()`.

## Risks / Trade-offs

- [Series entry count at exact multiples of the interval] → a boundary exactly at the end adds no extra partial entry; covered by tests (T = 60 → 60 entries).
