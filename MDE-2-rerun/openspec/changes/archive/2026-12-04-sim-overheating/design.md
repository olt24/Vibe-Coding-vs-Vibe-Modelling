## Context

`ftdt.sim.SimulationEngine` (step 10) runs the line without heat. PLAN's interpretations 2 and 3 settle when a machine overheats and what adds heat; SimConstants holds the five values.

## Goals / Non-Goals

**Goals:** AC-4 to AC-6, with overheating as a small addition to the existing event processing.

**Non-Goals:** results of Table 4.3, logging, UI, changing `MachineModel`.

## Decisions

**D1 – Overheating is a phase of the machine, not a state of the model.** A machine keeps the state it entered and additionally is in phase `OVERHEATED` or `RESTARTING` with its own end time. While in a phase it has no activity timer and its "when" exits are not tried; when the restart ends, the timer starts or the exits are tried. Extra states in `MachineModel` were rejected: other machines must see the entered state, and the table would stop matching Table 4.2. Transfers need no check: no state entered on receiving a package is a source or target state of an edge.

**D2 – Only transfers add heat**, at the instant of the transfer, right after the on-receive state was entered; creation does not (interpretation 3).

**D3 – Cooling is a timed event** at every multiple of `COOLING_INTERVAL_MS`, applied before anything else at that instant. PLAN's same-instant order does not mention it; doing it first means a package arriving at that very instant counts against the cooled level. Like everything else, none happens at the end of the run.

**D4 – Phase ends belong to "due timers in process order"** (first step of the same-instant order).

**D5 – Phase lengths** are `round(OVERHEAT_TIMEOUT ÷ m)` and `round(RESTART_TIME ÷ m)` ms, from `SimConstants`.

**D6 – New accessors:** `heatLevel(machine)`, `overheatingCounter(machine)` and `overheatingEvents()`, an unmodifiable list of `OverheatingEvent(machine, time)` in order of occurrence, which the runner of step 13 can log from.

## Risks / Trade-offs

- [The acceptance values depend on the reading of MOD-6] → AC-4 to AC-6 are tests; if they miss, the interpretation is revisited rather than the tolerances.
- [A long run lists many events] → 365 days at the shortest interval stays in the tens of thousands.

## Open Questions

None.
