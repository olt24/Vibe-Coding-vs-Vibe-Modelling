# Design

## Context

The backend has no simulation yet. `twin.Machine` (the six machines, declared in process order) and `twin.MachineState` are plain enums. The model is SRS chapter 4 (pages 14–22; tables read from the rendered pages) with the constants of Table 1.3. PLAN.md Decisions "Simulation algorithm" and "Random numbers" and Interpretations I-11, I-17 and I-19 are binding. Steps 10, 11, 14 and 16 build on this engine. See proposal.md for motivation.

Worked through by hand, Table 4.2 gives AC-2's six energies exactly: active for 5.28, 33, 3.68, 44, 33 and 64 s. The 33 s of `VacuumGripper02` include a move back to `P2` after `ConveyorBelt01` is free again, although `SortingLine01` is empty by then.

## Goals / Non-Goals

**Goals:**
- Results that are exact and the same however the engine is advanced.
- Tables 4.1 and 4.2 readable in the code, so that they can be compared with the SRS.

**Non-Goals:**
- Heat, cooling and overheating; their place in the order of an instant is left open for step 10.
- The `Random` bean, threads, pacing, storage and range checks (steps 11 and 20). The engine takes its `Random` as a constructor argument.

## Decisions

### Package `simulation.engine`
Plain Java: no Spring, no clock, no I/O, no threads. It may use only `twin.Machine` and `twin.MachineState` from the rest of the backend; a test checks the imports. It is not thread-safe: one thread owns an engine (Decision "Run pacing").

- `ModelConstants`: the constants of Table 1.3 that exist so far, under their exact names.
- `SimulationParameters`: T in whole minutes, g in tenths of a minute (an integer, so that ⌈T ÷ g⌉ and creation times are exact), and a multiplier for each of the six machines. It rejects values the engine cannot compute safely with: a missing machine, T below 1 minute or above ten years, g below 0.1 minutes, and a multiplier that is not a number from 0.001 to 1000. The narrower ranges of Table 3.2 are step 11.
- `ModelState`: one constant per row of Table 4.2, with its machine, exact name and duration. The exits are in the engine as three switches (end of activity, on receive, on eject), one ordered list of "when" conditions, and the six edges as data (`TransferEdge`).
- `SimulationEngine`: the line. Status is returned as immutable records (`MachineStatus`, `SimulatedPackage`, `RunResults`). `latestPackages(n)` avoids copying every package for the tracking view.
- `EnergyMeter` (package-private): the energy accounts.

Alternative: a table of exits with condition objects — rejected: the few special cases (colour choice, completion, ordered exits) read better as code.

### Time and events
Simulated time is a `long` in microseconds. An activity lasts its Table 4.2 duration ÷ mᵢ, rounded to the nearest microsecond. There is no event queue: with six machines, the next event is the earliest end of a running activity or the next creation time if that lies ahead. A creation that is due while `SortingLine01` is occupied is not an event of its own; it happens in the same instant in which a transfer empties it. At each event time the engine ends the due activities in process order and then repeats creation, E1 to E6 and the "when" exits until a pass changes nothing (I-11).

### What "advance to t" means
`advanceTo(t)` runs every event due **before** t and sets the time to t; an event due at t runs when time moves past t. The events at time 0 run when the engine is created. So the rule that nothing happens at the end time holds for T and for any stop time without a special case, even if the engine had already been advanced to exactly that time. `advanceTo` beyond T goes to T and ends the run; `endAt(stop)` advances to the stop time, at most T, and ends it. Going back in time is an error; on an ended engine both calls do nothing.
Alternative: running events due at t — rejected: stopping at the time already reached could not undo them.

### Energy
Power is constant between events. The meter adds power × duration as whole microjoules in a `long` (a year at full power stays far within range), so nothing is lost to rounding and the step sizes cannot matter. It splits each interval at minute boundaries, keeping the latest 300 minute entries and all hour entries. Wh are computed only when results are read.

### Packages
All packages of a run are kept, since step 11 stores one record for each. The colour is `random.nextInt(3)` at creation, the engine's only draw.

### AC-3 energy
The engine gives 39.7749 Wh where chapter 7 prints 39.78, 0.013 % less and far within the ± 5 %. Adding up by hand what Table 4.2 gives for the four packages (591.56 s of activity) yields the engine's value. The difference equals 0.0025 s of activity, which no rule or path of the tables could make, so it is taken to come from the program that produced the figures. The model is left as the tables say.

### Tests
`SimulationAcceptanceTest` holds AC-2 and AC-3 with the tolerances of chapter 7, written once. Unit tests cover: names and durations against Table 4.2; the milestone times; for long runs, that every state change observed is an exit of Table 4.2 and that every exit occurs, that each "when" exit is taken only while its condition holds, the order of activities that end together, the time of every package creation, and the rules for holding packages. A package-private hook reports state changes to tests, because states that are left in the instant they are entered cannot be seen from outside. Energy is checked against values worked out by hand, determinism by comparing runs advanced in random steps or with other seeds.

## Risks / Trade-offs

- [The tolerances of AC-2 and AC-3 could hide a small error] → the engine tests also check the hand-computed times and energies exactly.
- [One reading of MOD-2 cannot be tested yet] → in the long runs of this model a line that once held a package back never caught up, so counting g from the actual creation (what the engine does) and from the due time give the same times. The overheating pauses of step 10 can make them differ; that step should add the case.
- [A very long run keeps many packages] → at most about 525,600 small objects for a year; a test runs a year to make sure it finishes quickly.
