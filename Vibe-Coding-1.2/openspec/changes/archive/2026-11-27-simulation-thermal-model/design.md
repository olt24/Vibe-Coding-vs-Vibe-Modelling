# Design

## Context

`SimulationEngine` keeps per machine its Table 4.2 state, held package and the end of its activity. At each event time it ends due activities and then repeats package creation, transfers and "when" exits until nothing changes. PLAN.md I-9 to I-11 fix how overheating fits in. Every state that follows a receipt is one that no package can leave from, so an overheated machine takes part in no transfer. Two of those states, ConveyorBelt01 and MultiProcessing01 WaitingGripper, are wait states with a "when" exit.

## Goals / Non-Goals

**Goals:**
- The thermal rules as an addition that leaves a run without overheating exactly as before.

**Non-Goals:**
- Changing durations or tolerances to meet the acceptance values; a mismatch means the model is wrong (PLAN.md step 10).
- Logging overheating events (step 20) and showing heat in the UI (step 13).

## Decisions

### Overheating is a phase beside the state
Per machine the engine adds its heat level, its counter, a phase (none, overheated, restarting) and the time the phase ends. The Table 4.2 state is entered on receipt as before, so other machines see it without any special case. While a machine is in a phase, its activity has no end time and its "when" exit is not looked at. When restarting ends, the timer of its current state starts. Alternative: two more states in `MachineState`. Rejected: they are not in Table 4.2, and others have to keep seeing the state entered on receipt.

Power and twin state follow from the phase first and from the state otherwise.

### Detection
A transfer raises the target's heat after the target has taken its "on receive" exit. If the level is then above `HEAT_THRESHOLD`, the phase starts at once, taking the activity's end time away again. Package creation goes through a different path that adds no heat.

### Timed events
Cooling is an event of its own at every multiple of `COOLING_INTERVAL_MS`, found by arithmetic from the current time. It happens between the ends of activities and phases and the settle loop, as I-11 says, and like every event it does not happen at the end time. The ends of phases join the ends of activities as event times. The two phase lengths are divided by m and rounded to the microsecond like activities.

### Reports
The constructor takes an optional `OverheatListener`. Events found while an instant is being worked out are collected and passed on after the model has come to rest, in the order of detection, so that a listener that reads the engine never sees a half-done instant. A listener must not advance or stop the engine.

### Constants
All constants of Table 1.3 that the engine uses are in `SimulationConstants` under their exact names, with durations in milliseconds as the table gives them.

### Tests that assumed no heat
Some tests of the previous change rely on a run without heat, for example that every minute uses at least 6 × 24 W. They are changed to say what is now true, not given wider limits.

## Risks / Trade-offs

- [The acceptance values are met by luck while a rule is wrong] → each rule has its own test at the instant it applies, and the separate time-stepped simulator used for the previous change gets the thermal rules too and is compared over many runs.
- [With heat, a line could stop for good] → the long-run invariant test keeps requiring completions until the end.
- [A cooling event every 180 s adds events] → about 175,000 in a year, small beside the millions of activity ends.
