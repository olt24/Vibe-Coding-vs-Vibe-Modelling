# Design

## Context

Nothing simulates yet. `twin.Machine`, `twin.TwinState` and `twin.PackageColor` are plain Java, and `Machine` is declared in process order. PLAN.md Decisions "Simulation algorithm" and "Random numbers" and I-11 and I-17 are binding.

A hand trace of AC-2 through Table 4.2 gives the three times of the step's check (17.28, 47.28 and 173.28 s) and the six machine energies of AC-2 exactly, which confirms the reading of the tables.

## Goals / Non-Goals

**Goals:**
- A model that later steps extend (thermal rules, step 10) and drive (run pacing, step 11) without changing its results.

**Non-Goals:**
- Heat, overheating and their listener (step 10).
- Pacing, concurrency, storage, API and UI (steps 11 to 14).
- Checking the ranges of Table 3.2, which belongs to the API that takes user input (step 11). The model needs only what it computes with.

## Decisions

### Package `simulation/engine`
- `SimulationParameters`: T in minutes, g and mᵢ held as whole tenths, made from the decimal values.
- `ModelConstants`: the constants of Table 1.3 that this step uses, under their names.
- `ModelState`: every state of Table 4.2 with its machine, exact name and base duration (none for a wait state).
- `TransferEdge`: the edges E1 to E6 with their source and target states.
- `ModelRules`: the exits of Table 4.2, as pure functions of states. So each row of the tables, including the priority in Idle3, which ordinary runs rarely reach, is tested directly.
- `SimulationEngine`: not thread-safe, as one thread owns it. With its `EnergyMeter`, which integrates the energy, it is the only mutable part.
- `RunResults`, `MachineStatus` and `PackageView`: read-only records of the results and for the views.

### Discrete events, exact numbers
Time is a `long` of microseconds. An activity lasts its base duration × 10 ÷ mᵢ in tenths, rounded to the microsecond. g in tenths of a minute is 6,000,000 µs per tenth, and expected packages are computed in integers. Energy is a `long` of microjoules (W × µs), so integration is exact; Wh appear only in results.
The next instant is the earliest end of an activity, or the time the next package is due if SortingLine01 is empty then. A due package that has to wait needs no event of its own: the transfer that empties the sorting line happens at some instant, and creation is checked again within it.
*Alternative:* fixed time steps. Rejected by the "Simulation algorithm" decision.

### Instants and the end
The constructor runs the instant 0. `advanceTo(t)` runs the instants before min(t, T), then integrates energy up to that time; on reaching T it ends the simulation. `endAt(t)` is `advanceTo(t)` followed by ending. So events at exactly an end time never run, whether that time is T or a stop, and a stop at the time just reached still excludes the events of that time. The loop at one instant ends, because every "when" exit leads into an activity, which has a duration.

### Energy series
Energy is integrated in pieces cut at each minute boundary. Each piece goes into the current minute and hour. All hours are kept, and only the latest 300 minutes. An interval appears once time has passed in it, so a run ending on a boundary has no empty last entry.

### Reading state
Results and views are computed on request into immutable records, so a caller keeps a consistent picture while the engine goes on. All packages are kept, as results and later storage need them (I-15). A run of 365 days creates a few hundred thousand, which fits in memory.

### Tests
The rules are tested row by row. The engine is tested with exact times, by advancing to just before and just after an event. A test scans the engine's sources for framework, clock, input/output and thread use. Properties that hold for any parameters are checked over many seeded parameter sets, including a 365-day run, to show that the line never deadlocks.

## Risks / Trade-offs

- [The model could match AC-2 and AC-3 and still be wrong elsewhere] → every row of Table 4.2 is tested directly; AC-4 to AC-6 test long runs once the thermal rules exist (step 10), and tolerances are not widened.
- [Activity durations that do not divide evenly are rounded to the microsecond] → the error is below a second even over a 365-day run, far inside the tolerances.
