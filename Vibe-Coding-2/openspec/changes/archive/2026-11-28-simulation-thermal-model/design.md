# Design

## Context

`SimulationEngine` runs discrete events: at each instant it ends the due activities, then repeats creation, transfers and "when" exits. Energy is integrated from each machine's current power. PLAN.md I-9, I-10 and I-11 fix the readings of MOD-6.

Every state that a receipt leads into (SortingLine01 Running, VacuumGripper02 P2toP3, ConveyorBelt01 and MultiProcessing01 WaitingGripper, VacuumGripper01 ConveyorToMultiIncoming and MultiOutgoingToHighbay, HighBay01 StoringPacket) is the source state of no transfer edge. So an overheated machine, which holds the package it just received, could not hand it on anyway: only its activity timer and its "when" exit need holding back.

## Goals / Non-Goals

**Goals:**
- The thermal rules inside the engine, with nothing else changing for runs in which no machine overheats.

**Non-Goals:**
- Pacing, storage, API and views (steps 11 to 14).
- Tuning anything to the acceptance values: a mismatch is a fault in the model to find (PLAN.md step 10).

## Decisions

### Thermal phase beside the Table 4.2 state
A machine keeps its Table 4.2 state, which others see, and has a thermal phase beside it: none, overheated or restarting. On detection the machine enters the receipt's state with a thermal phase and no activity timer. While the phase is not none, it takes no "when" exit, its state is OVERHEATED and its power follows the phase. When the restart ends, the state's activity timer starts.
*Alternative:* two extra model states. Rejected: others must see the receipt's state during the phases (MOD-6).

### Heat and cooling
Heat rises where a transfer, not a creation, hands a package over; detection follows in the same step (I-9). Cooling is an event of its own, due at each multiple of 180 s; as such an instant also exists when nothing else happens, cooling is applied exactly then, after the ending phases and activities of that instant and before transfers (I-11).

### Constants
`ModelConstants` gains `RESTART_ENERGY_USAGE`, `HEAT_THRESHOLD`, `COOLING_INTERVAL_MS`, `OVERHEAT_TIMEOUT` and `RESTART_TIME`, under their names in Table 1.3 and with its values, times in milliseconds as there. The table's other constants belong to later steps.

### Listener
`OverheatingListener`, given to the engine's constructor, is called with the machine and time at each detection, from the thread that advances the engine. It must not call back into the engine. The existing constructor without a listener stays.

### Proving the order within an instant
Cooling and a transfer in the same instant happen only for particular parameters. The test uses fixed parameters, found by searching, for which a transfer falls exactly on a multiple of 180 s, and asserts that instant itself.

## Risks / Trade-offs

- [AC-4 to AC-6 could fail because of a misreading] → the failing values show which rule to examine; durations and tolerances are not changed.
- [Overheating also breaks the earlier assumption that a machine draws at least 24 W] → the property test's energy bound becomes 0 to 120 W.
