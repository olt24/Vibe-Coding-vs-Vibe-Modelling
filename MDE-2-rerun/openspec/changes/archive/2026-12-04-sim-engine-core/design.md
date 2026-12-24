## Context

`ftdt.sim` holds `SimConstants` and the run store. PLAN fixes a pure-Java discrete-event engine with simulated time as `long` milliseconds, `advanceTo(simMs)`, a same-instant order, the class names `MachineModel`, `Package`, `SimulationEngine`, `SharedRandom`, and its accessors. Steps 11 to 13 and 16 build on it: heat, results, the runner, packages and simulated twins in the UI.

## Goals / Non-Goals

**Goals:** a model table that can be compared with SRS Table 4.2 line by line, deterministic event processing, AC-2 and AC-3.

**Non-Goals:** heat (step 11), Table 4.3 results (step 12), threads, pacing, persistence.

## Decisions

**D1 – The model is data.** `MachineModel` lists, per machine in process order, its states in the order of Table 4.2, each with duration, "on receive" target, "on eject" target, timed target and ordered "when" exits. A "when" condition is a function of the states of the other machines. The one timed exit that depends on the package colour (`SortingLine01`) and the completing exit (`HighBay01`) are flags of their states. Edges of Table 4.1 are a list next to it. Writing the behaviour as code in six classes was rejected: harder to check against the table.

**D2 – The engine knows T.** `new SimulationEngine(durationMs, intervalMinutes, multipliers, random)`. Events are processed only before T; at T time and energy stop. Without this, `advanceTo(300000)` in AC-2 would create a second package at 5:00, while the SRS expects one (also `packages per hour` `[36]` for AC-4, which a creation at 60:00 would break). `advanceTo(t)` processes every event ≤ t that lies before T; `finish()` ends the run at the current time. Time never goes back.

**D3 – Same instant (PLAN).** (1) Due activity timers in process order; (2) until nothing changes: package creation, transfers E1…E6, then "when" exits machine by machine in process order.

**D4 – Creation clock.** The next creation is due `round(g × 60000)` ms after the actual last creation (interpretation 4); the first at 0.

**D5 – Energy by state changes.** Each machine adds `power × time` when it changes state; the accessor adds the part since the last change. Wh = W·ms ÷ 3 600 000. Integer-millisecond times keep this free of drift.

**D6 – Reused types.** Colours are `ftdt.Colour` (without `NONE`), twin states `ftdt.MachineState`, machine names and order `MachineCatalog`. New classes carry `@jsweet.lang.Erased`.

**D7 – `SharedRandom` is injected.** `SharedRandom.shared()` is the one generator of the application, seeded from the system property or environment variable `FTDT_RANDOM_SEED` (the property wins, for tests); the engine receives it as a constructor argument. A seed that is not a whole number is reported as an error rather than silently ignored.

**D8 – Read access only.** The engine hands out unmodifiable lists; `Package` has no public setters.

## Risks / Trade-offs

- [A condition reads a state that changed earlier in the same instant] → that is the intended fixed order (D3); AC-2/AC-3 check the outcome.
- [`Package` shadows `java.lang.Package`] → PLAN's name; users import `ftdt.sim.Package`.
- [Heat missing] → results beyond 20 packages per machine are wrong until step 11, which follows next.

## Open Questions

None.
