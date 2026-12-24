# Design

## Context

`SimulationEngine` (step 10) settles instants in a fixed order. Heat is added to it without changing that order's meaning; constants come only from `SimConstants`.

## Decisions

- **Heat.** `int[] heat` per machine; `+1` in the transfer code for the receiving machine only (creation adds none, interpretation 3). Cooling is an event at every multiple of `COOLING_INTERVAL_MS`; it is processed first in the settle of that instant, before timers and transfers (the order is open in the SRS; any fixed choice is reproducible, and the acceptance tolerances absorb the difference).
- **Overheating at the transfer.** After the receiving machine entered its on-receive state, if `heat > HEAT_THRESHOLD`: counter +1, heat 0, event appended, phase 1 until `t + round(OVERHEAT_TIMEOUT ÷ m)`, phase 2 until that plus `round(RESTART_TIME ÷ m)`.
- **Frozen machines.** While a phase is active the machine has no timer, evaluates no "when" exit and takes part in no transfer; its power is 0 W in phase 1 and `RESTART_ENERGY_USAGE` in phase 2; its twin state is OVERHEATED. Phase changes are events: a phase-1 end starts phase 2; a phase-2 end resumes the machine: a timed state gets its timer now with the full duration, a wait state is evaluated by the normal "when" step (interpretation 2). Phase ends are processed together with the timers in process order.
- **Accessors.** `heatLevel(m)`, `overheatingCounter(m)`, `overheatingEvents()` returning immutable `OverheatingEvent` (machine index, machine name, simulated ms).
- **Tests.** AC-4 to AC-6 at engine level (tolerance of 5 % for energy and max(1, 5 %) for package counts; ±1 per overheating count), plus unit scenarios found in a deterministic seeded run: power 0 W and 60 W in the two phases, twin state OVERHEATED, multiplier scaling, no heat for the first package, cooling floor at 0.

## Risks / Trade-offs

- [Order of cooling against transfers at the same instant] → fixed and documented; the acceptance counts have tolerances.
- [Acceptance values not met] → tolerances first; if the numbers are far off the interpretation is revisited with the SRS before any tuning.
