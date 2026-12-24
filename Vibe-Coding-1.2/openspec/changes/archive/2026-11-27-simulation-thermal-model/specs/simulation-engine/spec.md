# Spec Delta

## ADDED Requirements

### Requirement: Heat levels
Every machine SHALL start a run with heat level 0. Each package it receives by transfer SHALL add 1; the creation of a package at SortingLine01 SHALL add nothing. At every multiple of 180 s of simulated time, every heat level SHALL drop by 1, but not below 0 (MOD-5).

#### Scenario: Receipts and cooling
- **WHEN** a machine has received packages by transfer and a multiple of 180 s is reached
- **THEN** its heat level is the number of those receipts, less one for each such multiple at which it was above 0

#### Scenario: Creation
- **WHEN** SortingLine01 receives a new package
- **THEN** its heat level stays 0

#### Scenario: Cooling at the end time
- **WHEN** a run ends exactly at a multiple of 180 s
- **THEN** no cooling happens then

### Requirement: Overheating
When a transfer raises a machine's heat level above 20, the machine SHALL at that instant count one overheating event, reset its heat to 0 and be overheated: 30 s ÷ m at 0 W, then 5 s ÷ m at 60 W (MOD-6, PLAN.md I-9, I-10). It SHALL enter the state that follows the receipt, whose activity timer starts only when both phases are over.

#### Scenario: The threshold
- **WHEN** a transfer raises a heat level to 20
- **THEN** nothing overheats, and the next such receipt without cooling in between does

#### Scenario: Activity after overheating
- **WHEN** a machine with m = 1 overheats on receiving a package that starts an activity
- **THEN** the activity ends 35 s plus its duration after the receipt

#### Scenario: Faster machine
- **WHEN** a machine with m = 2.0 overheats
- **THEN** the two phases last 15 s and 2.5 s

#### Scenario: Others during overheating
- **WHEN** a machine is overheated
- **THEN** other machines' conditions see the state it entered on receiving the package

#### Scenario: Waiting condition during overheating
- **WHEN** an overheated machine's "when" condition holds, as for ConveyorBelt01 once VacuumGripper02 is in P4
- **THEN** it takes that exit only when both phases are over, and at once then if the condition still holds

### Requirement: Overheating reports
A run SHALL give each machine's number of overheating events (`overheatingCounter`) among its results, and SHALL report each event once to a listener, with the machine and the simulated time, in the order in which they happen. The reports SHALL NOT depend on how time is advanced.

#### Scenario: One report for each event
- **WHEN** a run in which machines overheat has ended
- **THEN** the listener has had as many reports for each machine as its counter says, each with the time of the transfer that caused it

## MODIFIED Requirements

### Requirement: Activity durations
An activity SHALL last its duration of Table 4.2 divided by the machine's speed multiplier m, in simulated time (MOD-4). A wait state SHALL end only by a transfer or when its "when" condition holds, which it SHALL do as soon as it holds, except while the machine is overheated.

#### Scenario: Faster machine
- **WHEN** a machine has m = 2.0
- **THEN** each of its activities lasts half its duration in the table

#### Scenario: One package through the line
- **WHEN** T = 5 min, g = 5 and every m = 1
- **THEN** the package leaves SortingLine01 at 17.28 s, reaches MultiProcessing01 at 47.28 s and is completed at 173.28 s

### Requirement: Order within one instant
Everything due at one simulated instant SHALL happen in this order: first the due activities end and the due overheating phases pass on, in process order; then cooling, if due; then, repeated until nothing changes, package creation, the transfers E1 to E6 in that order, and the "when" exits in process order (PLAN.md I-11).

#### Scenario: Chain at one instant
- **WHEN** the end of an activity makes a transfer possible, and the transfer makes a condition hold
- **THEN** all of it happens at that same instant

#### Scenario: Receipt at a cooling instant
- **WHEN** a transfer happens at a multiple of 180 s
- **THEN** the heat levels drop first, and the receipt is added afterwards

### Requirement: Simulated twin state
A simulated machine's state SHALL be OVERHEATED during both phases of an overheating, and otherwise RUNNING during an activity and IDLE in a wait state (MOD-9).

#### Scenario: Activity and wait
- **WHEN** a machine starts an activity and later enters a wait state
- **THEN** its state is RUNNING and then IDLE

#### Scenario: Overheated
- **WHEN** a machine overheats
- **THEN** its state is OVERHEATED until the restart phase ends, and then RUNNING or IDLE according to the state it goes on in

### Requirement: Energy
A machine SHALL draw 120 W during an activity and 24 W in a wait state, except while overheated, when it SHALL draw 0 W and then 60 W while restarting. Its energy SHALL be the exact integral of its power over simulated time from 0 to the current or end time, in Wh (MOD-7). Total energy is the sum of the six, and energy per package is total energy divided by the generated packages, 0 without one.

#### Scenario: Idle machine
- **WHEN** a machine waits for 5 minutes
- **THEN** it has used 2 Wh

#### Scenario: One overheating
- **WHEN** a machine with m = 1 goes through one overheating
- **THEN** it uses no energy for 30 s and 300 J (about 0.083 Wh) in the 5 s of restarting

### Requirement: View of the line
A run SHALL give each machine's twin state, Table 4.2 state name, held package, heat level, overload (heat level ÷ 20 × 100 %) and `overheatingCounter`, and each package's colour, creation and completion time and position on the package path: 0 at SortingLine01 up to 6 at HighBay01, VacuumGripper01 being positions 3 and 5 (PLAN.md I-19).

#### Scenario: Second pass through VacuumGripper01
- **WHEN** a package is held by VacuumGripper01 after MultiProcessing01
- **THEN** its position is 5

#### Scenario: Overload
- **WHEN** a machine has heat level 5
- **THEN** its overload is 25 %

### Requirement: Acceptance runs
A run SHALL give the expected values of the acceptance criteria AC-2 to AC-6: package counts within max(1, 5 %), energies and times within 5 % and overheating events within 1 per machine.

#### Scenario: AC-2
- **WHEN** T = 5 min, g = 5 and every m = 1 run to the end
- **THEN** 1 package is expected, generated and completed; the lead time is 173.28 s; the energies in process order are 2.14, 2.88, 2.10, 3.17, 2.88 and 3.71 Wh, together 16.88 Wh; `processedSteps` is 1, 1, 1, 2, 1, 1; nothing overheats

#### Scenario: AC-3
- **WHEN** T = 10 min, g = 3 and every m = 1 run to the end
- **THEN** 4 packages are expected and generated, 3 are completed, the total energy is 39.78 Wh and nothing overheats

#### Scenario: AC-4
- **WHEN** T = 60 min, g = 1.5 and every m = 1 run to the end
- **THEN** 40 packages are expected, 36 generated and 33 completed; packages per hour is [36]; real throughput is 36.00 per hour and real time per package 1.67 min; the total energy is 293.40 Wh; there are 2 overheating events, both at VacuumGripper01

#### Scenario: AC-5
- **WHEN** T = 150 min, g = 1.0 and every m = 1 run to the end
- **THEN** 150 packages are expected, 86 generated and 83 completed; packages per hour is [36, 34, 16]; the total energy is 731.10 Wh; the events in process order are 0, 1, 1, 5, 1, 1

#### Scenario: AC-6
- **WHEN** T = 1440 min, g = 2.5, both vacuum grippers have m = 2.0 and the rest m = 1
- **THEN** 576 packages are expected, generated and completed; the total energy is 5578.14 Wh; the events in process order are 0, 4, 4, 32, 4, 4
