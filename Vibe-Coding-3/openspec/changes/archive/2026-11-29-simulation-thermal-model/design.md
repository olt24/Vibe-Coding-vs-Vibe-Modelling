# Design

## Context

`SimulationEngine` (step 09) keeps for each machine its Table 4.2 state, the package it holds, the time its activity ends and its power. At each event time it ends the due activities in process order and then repeats creation, transfers and "when" exits until nothing changes. MOD-5 and MOD-6 (SRS pages 15–16), Table 1.3 and PLAN.md I-9, I-10 and I-11 are binding. Of the six states a machine can enter by a transfer, `VacuumGripper01`, `VacuumGripper02` and `HighBay01` enter activities, `ConveyorBelt01` and `MultiProcessing01` wait states with a "when" exit; none of them is a state a package leaves a machine from. See proposal.md for motivation.

## Goals / Non-Goals

**Goals:**
- Heat as a small addition to the engine that leaves a run without overheating exactly as it was.

**Non-Goals:**
- Logging events (step 20) and showing heat (step 13).

## Decisions

### A phase beside the state
Each machine gets a phase: normal, overheated or restarting. The Table 4.2 state stays the state entered on receipt, so conditions of other machines see it from that moment without any special case. The phase alone decides three things: the power (0 W, 60 W, or that of the state), the one timer of the machine (the end of the phase, or of the activity in the normal phase), and what is shown (OVERHEATED, or MOD-9). A "when" exit is not taken while the phase is not normal. One method starts whatever the machine's phase and state call for, so power and timer cannot disagree.
Alternative: two extra states per machine — rejected: other machines would then not see the state entered on receipt, and Table 4.2 would no longer be recognisable.

### Where heat is counted
Heat is added in the transfer, not in the receipt that creation shares. If it then exceeds `HEAT_THRESHOLD`, the event is counted, the heat reset and the phase set before the target's state is entered. The event is queued and the listener called once everything at that instant has happened. So it sees a consistent line, and a listener that fails cannot leave an instant half done: the next advance continues from a complete line.

### Time
Cooling is a further event time: the next multiple of 180 s. At an event time the engine first ends the due timers (activities and phases) in process order, then cools if due, then settles (I-11). The rule of step 09 holds for the new events too: those due at the end time do not happen.

### Constants and interface
`ModelConstants` gains `RESTART_ENERGY_USAGE`, `HEAT_THRESHOLD`, `COOLING_INTERVAL_MS`, `OVERHEAT_TIMEOUT` and `RESTART_TIME`, the times in milliseconds as in Table 1.3. `OverheatingListener` is a public interface taking the machine and the simulated time; the constructor accepts one, and the constructor without it ignores events. `MachineStatus` gains the heat level and the overheating counter, and computes the overload percentage.

### Tests
Reaching heat 21 takes a long run, whose other events make exact times hard to work out. A package-private method sets a machine's heat level, so that unit tests can make a chosen transfer overheat in the one-package timeline of step 09 and check times, power and the held-back exit by hand. A multiplier chosen so that a transfer falls on 180 s shows the order of cooling and transfer. Long runs, in which heat arises by itself, check what must always hold. `SimulationAcceptanceTest` adds AC-4 to AC-6.

If a result misses a tolerance, the model is wrong: the cause is found, and neither tolerances nor durations are changed.

## Risks / Trade-offs

- [A hook that sets heat is in the production class] → it is package-private, documented as for tests, and the long runs and acceptance cases do not use it.
- [The tolerances of ± 5 % and ± 1 event could hide a wrong reading] → the unit tests fix the readings of I-9 to I-11 to exact times, and the acceptance values are also compared more closely, with any difference explained.
