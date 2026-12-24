# Design

## Context

`ftdt.sim` holds only `SimConstants`, `RunParameters`, `RunResultValues` and `RunStore`. The engine is pure Java (no Spring, no domain classes) and carries `@jsweet.lang.Erased` because the frontend transpiler compiles backend sources. Simulated time is a `long` in milliseconds, so there is no floating-point drift and results do not depend on pacing (PER-3).

## Goals / Non-Goals

**Goals:** the Table 4.2 and 4.1 behaviour exactly, deterministic, fast (a long run is computed without pacing in well under a second), testable against AC-2 and AC-3.
**Non-Goals:** heat/overheating (step 11), Table 4.3 results (step 12), pacing/persistence (step 13), UI.

## Decisions

- **Table-driven model.** `MachineModel` describes one machine: states (name, duration in s or none, timed exit, "on receive" exit, "on eject" exit or "stays", ordered "when" exits with conditions, a completes-package flag, the sorting exit by colour) and the initial state. Conditions are "machine X is in one of these states (or a state with this prefix)". The six models and the six edges are static tables, so a test can compare them with the SRS.
- **Reading of the SRS that AC-2 forces.** `VacuumGripper01` exit (a) of `Idle3` requires `HighBay01` in `WaitingForGripperToLoad`; with it the single package of AC-2 is completed 173.28 s after creation (traced by hand before coding). `SortingLine01` stays in its WaitingOutgoing state after eject, so `VacuumGripper02` may start P1toP2 while that state is held (literal Table 4.2).
- **Holding.** A machine holds a package from receive to eject; the model states which state is entered on receive and on eject.
- **Engine.** `SimulationEngine(durationMs, gMinutes, multipliers, random)`: the constructor creates package 0 at time 0. `advanceTo(simMs)` clamps to the run duration, then repeats: find the next event time (earliest timer, or the creation time if still in the future); if it is not after the target, integrate energy to it and settle that instant; finally integrate to the target. Energy is accumulated in W·ms per machine and reported in Wh.
- **Settling an instant.** (1) due timers in process order; (2) loop until nothing changes: creation, transfers E1…E6 once each in order, "when" exits machine by machine in process order. Entering a timed state sets its timer to `now + round(d × 1000 ÷ m)`.
- **End of the run.** A package is never created at or after the configured duration (AC-2: T = 5, g = 5 gives 1 package although the next one would be due at 5 min); other events at exactly the duration are processed. `finish()` freezes the engine: later `advanceTo` calls change nothing, including energy (MOD-10).
- **Twin state.** `TwinState` has IDLE, RUNNING and OVERHEATED (the last is used from step 11). RUNNING while the machine is in a timed state.
- **Packages and counters.** `Package` (id, colour, creation time, completion time or -1, transfer count; read-only for callers). Per machine `processedSteps` counts receives by transfer plus creations for SortingLine01 (a freshly created package is not a transfer).
- **Random.** `SharedRandom` wraps `java.util.Random`; seed from `FTDT_RANDOM_SEED` (environment first, then system property), random when unset. Each engine takes its own `SharedRandom` so a fixed seed repeats the colour sequence for every run.
- **Names.** `Package` shadows `java.lang.Package` inside `ftdt.sim` on purpose (plan name); `PackageColour` has RED, BLUE, WHITE and is independent of the generated `Colour` enum.

## Risks / Trade-offs

- [Reading of an ambiguous Table 4.2 row] → AC-2 and AC-3 are asserted in tests; the table is also checked state by state.
- [Zero-duration loops] → every duration is at least 1 ms; the settle loop has an iteration guard that throws.
