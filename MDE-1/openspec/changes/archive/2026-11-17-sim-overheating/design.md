# Design

## Context

`SimulationEngine` (step 10) is an exact, event-driven model in `long` milliseconds with two prepared hooks: `power(machine)` and the shown state of a machine. It processes events strictly before the time it is advanced to. Machines cannot overheat yet. SRS MOD-5 and MOD-6 and the interpretations 2 and 3 of the plan describe heat and overheating; AC-4 to AC-6 give expected results. See proposal.md for the motivation.

## Goals / Non-Goals

**Goals:**
- Heat, cooling and overheating exactly as in MOD-5/MOD-6 and interpretations 2 and 3, still pacing-independent.
- AC-4, AC-5 and AC-6 reproduced within the stated tolerances.

**Non-Goals:**
- Run results (step 12), logging and the runner (step 13), any UI.

## Decisions

**D1: State per machine.** `heat[]` (int), `overheatCount[]`, a `phase[]` (0 none, 1 overheated at 0 W, 2 restart at `RESTART_ENERGY_USAGE`) and `phaseEnd[]` (simulated ms). A machine is frozen while its phase is not 0. A list of `OverheatingEvent` (machine index, name, time) records the events in order.

**D2: Entering the overheated phase.** In `receive(...)`, for a package received by transfer: `heat++`; after the machine has entered its on-receive state, if `heat > HEAT_THRESHOLD`: count the event, `heat = 0`, `phase = 1`, `phaseEnd = now + round(OVERHEAT_TIMEOUT ÷ m)`, and clear its activity timer. A creation at `SortingLine01` does not add heat (interpretation 3). The state stays the entered state, so other machines see it there.

**D3: Leaving the phases.** At `phaseEnd`, phase 1 becomes phase 2 with `phaseEnd = now + round(RESTART_TIME ÷ m)`; at the end of phase 2 the machine thaws: if its state is an activity, its timer starts at `now + duration`; if it is a wait state, its "when" exits are evaluated from the next loop on. While frozen, the machine runs no timer and no "when" exit. None of the on-receive states of Table 4.2 is a source state of an edge, and a frozen machine is not in a target state, so it can neither eject nor receive; no extra guard is needed beyond a check.

**D4: Cooling (interpretation).** The plan leaves the position of cooling within an instant open. Taken: cooling is processed first at its instant (when the instant is a multiple of 180,000 ms), before the phase ends and timers, so a package received at exactly that instant sees the already cooled level. Cooling times and phase ends are event times for the event loop, so energy is counted exactly up to them. Events at exactly the end instant are still not processed.

**D5: Hooks.** `power(machine)`: 0 W in phase 1, `RESTART_ENERGY_USAGE` in phase 2, otherwise active/idle as before. `getTwinState`: OVERHEATED in both phases. The "IDLE for an instant, then RUNNING" of MOD-9 collapses at engine level into the normal shown state from the thaw instant on.

**D6: Accessors.** `getHeatLevel`, `getOverheatingCount`, `isOverheated`, and `getOverheatingEvents()` (unmodifiable list of `OverheatingEvent`). The earlier restriction "valid only while no machine receives more than 20 packages" no longer applies.

**D7: Tests.** `OverheatingTest`: the heat sequence of one package (0, 1, 1, 2, 1, 1 before the first cooling, 0, 0, 0, 1, 0, 0 after it, all 0 after the second); the energy of the first overheating machine of the AC-4 run at multiplier 1: exactly 0 W during 30 s and 60 W during 5 s, shown state OVERHEATED and the normal state afterwards; the entered state is visible and its timer starts after the pause; AC-4, AC-5 and AC-6 with the tolerances of the plan (counts max(1, 5 %), overheating events ±1, energy ±5 %); invariants (heat never above `HEAT_THRESHOLD`, never negative; count equals the events; events in time order); small steps equal one large step including heat and events; same seed same events. The existing `SimulationEngineTest` stays as it is.

**D8: If an acceptance run does not match.** The alternative readings are tried one at a time and reported: cooling after the timers at its instant, whether the package that overheats counts as received, and whether creations add heat. The reading is not tuned silently; if none fits, the user is asked.

**D9: Result of the acceptance runs (done).** The readings of D2 and D4 reproduce the SRS values exactly, for every colour seed tried (1 to 3), so none of the alternatives of D8 had to be tried: AC-4 generated 36, completed 33, overheating `[0,0,0,2,0,0]` (both events at `VacuumGripper01`), energy 293.40 Wh; AC-5 generated 86, completed 83, overheating `[0,1,1,5,1,1]`, energy 731.10 Wh; AC-6 generated 576, completed 576, overheating `[0,4,4,32,4,4]`, energy 5578.14 Wh. The one-day run takes about 60 ms. Mutation check: loosening the threshold (`>` to `>=`) makes the acceptance tests fail; restored.

## Risks / Trade-offs

- [AC-4 to AC-6 may not match the chosen readings] -> D8: test the alternatives, report, ask.
- [The longest run is 1440 simulated minutes] -> the engine is event-driven; the test checks that it takes well under a few seconds.
- [A frozen machine in a wait state] -> its "when" exits are skipped until the thaw; tested through the overheating of `VacuumGripper01` (a long chain of states).
