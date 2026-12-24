# simulation-engine Specification

## Purpose

Defines the simulation of the production line over simulated time and the results of a run, following the simulation model of the requirements (SRS chapter 4).

## Requirements

### Requirement: Machine state machines
A run SHALL give each of the six machines exactly one state of its own state machine in SRS Table 4.2, under its exact name, starting in the initial state. A machine SHALL hold at most one package (MOD-1). Activities and exits SHALL be those of the table (AS-2).

#### Scenario: Start of a run
- **WHEN** a run starts
- **THEN** VacuumGripper02 is in P1, VacuumGripper01 in Idle, HighBay01 in NotReadyToReceive and the other three in WaitingIncoming, except that SortingLine01 has received the first package and is in Running

#### Scenario: The exits of Idle3
- **WHEN** VacuumGripper01 is in Idle3 and its exit (a), (b) or (c) holds
- **THEN** it takes that exit: (a) to Idle3ToMultiOutgoing, (b) to Idle3ToConveyor and (c) to IdleToConveyor

### Requirement: Activity durations
An activity SHALL last its duration of Table 4.2 divided by the machine's speed multiplier m, in simulated time (MOD-4). A wait state SHALL end only by a transfer or when its "when" condition holds, which it SHALL do as soon as it holds, except while the machine is overheated.

#### Scenario: Faster machine
- **WHEN** a machine has m = 2.0
- **THEN** each of its activities lasts half its duration in the table

#### Scenario: One package through the line
- **WHEN** T = 5 min, g = 5 and every m = 1
- **THEN** the package leaves SortingLine01 at 17.28 s, reaches MultiProcessing01 at 47.28 s and is completed at 173.28 s

### Requirement: Package creation
A package SHALL be created at simulated time 0, and then whenever at least g minutes have passed since the last creation, if SortingLine01 holds none; otherwise as soon as it holds none (MOD-2). It gets the next ID from 0, a colour drawn uniformly from RED, BLUE and WHITE, and its creation time, and SortingLine01 receives it.

#### Scenario: Waiting for SortingLine01
- **WHEN** a package is due while SortingLine01 still holds the previous one
- **THEN** it is created at the instant SortingLine01 ejects, and the next one is due g minutes after that instant

### Requirement: Package transfers
A package SHALL move along an edge of SRS Table 4.1 as soon as the source holds a package in one of the edge's source states and the target is empty in the edge's target state (MOD-3). The move takes no time. SortingLine01 SHALL stay in its WaitingOutgoing state after ejecting.

#### Scenario: Gripper condition after an ejection
- **WHEN** SortingLine01 is empty in a WaitingOutgoing state and ConveyorBelt01 is in WaitingIncoming
- **THEN** VacuumGripper02 in P4 starts P4toP2, as the condition tests only the state of SortingLine01

### Requirement: Completion
When HighBay01 finishes StoringPacket, its package SHALL be completed: it leaves the line and keeps its completion time (MOD-8).

#### Scenario: Stored package
- **WHEN** HighBay01 finishes StoringPacket
- **THEN** HighBay01 is empty in NotReadyToReceive, and the package is completed at that time

### Requirement: Order within one instant
Everything due at one simulated instant SHALL happen in this order: first the due activities end and the due overheating phases pass on, in process order; then cooling, if due; then, repeated until nothing changes, package creation, the transfers E1 to E6 in that order, and the "when" exits in process order (PLAN.md I-11).

#### Scenario: Chain at one instant
- **WHEN** the end of an activity makes a transfer possible, and the transfer makes a condition hold
- **THEN** all of it happens at that same instant

#### Scenario: Receipt at a cooling instant
- **WHEN** a transfer happens at a multiple of 180 s
- **THEN** the heat levels drop first, and the receipt is added afterwards

### Requirement: End of a run
A run SHALL end when simulated time reaches T, or when it is stopped at an earlier time. Events at exactly the end time SHALL NOT happen, and afterwards no package is created or moved and nothing else changes; packages still in the line are not completed (MOD-10).

#### Scenario: Event at the end time
- **WHEN** a package would be completed exactly at the end time
- **THEN** it stays in the line, not completed

#### Scenario: After the end
- **WHEN** an ended run is advanced further or stopped again
- **THEN** its states, packages and results stay as they were

### Requirement: Independence from how time advances
The same T, g, m and random source SHALL give identical states, packages and results however the caller splits the way to a time into steps. The random source SHALL affect package colours only, with one draw per package.

#### Scenario: Different step sizes
- **WHEN** one run is advanced to its end at once and another in many small or uneven steps
- **THEN** their results are identical

#### Scenario: Different seeds
- **WHEN** two runs differ only in the seed
- **THEN** they differ only in package colours and the counts per colour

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

### Requirement: Energy series
A run SHALL give the total energy used within each simulated hour for the whole run, and within each simulated minute for the latest 300 minutes. A final partial interval is one entry, and the entries are not cumulative (PLAN.md I-17).

#### Scenario: Stopped early
- **WHEN** a run is stopped after 90.5 minutes
- **THEN** there are 2 hourly and 91 minute entries, the last of each covering the partial interval, and the hourly ones add up to the total energy

#### Scenario: Long run
- **WHEN** a run is longer than 300 minutes
- **THEN** the minute entries are the latest 300, and the hourly ones cover the whole run

### Requirement: Package results
A run SHALL give the generated and completed packages, the generated ones per colour, those created in each simulated hour from hour 0 to the latest package's hour, the average lead time of the completed ones in seconds (none without one), and per machine the packages it received (`processedSteps`).

#### Scenario: One package
- **WHEN** a run with T = 5 min, g = 5 and every m = 1 ends
- **THEN** `processedSteps` is 1, 1, 1, 2, 1, 1 in process order, as VacuumGripper01 receives the package twice and SortingLine01 receives it by creation

### Requirement: Throughput results
With T the configured duration in minutes, also for a stopped run, and N generated packages, a run SHALL give the expected packages as T ÷ g rounded up, computed exactly; estimated throughput expected × 60 ÷ T rounded down; real throughput N × 60 ÷ T; estimated time per package T ÷ max(expected, 1) rounded down; and real time per package T ÷ max(N, 1).

#### Scenario: Exact rounding
- **WHEN** T is 21 minutes and g = 1.4, where floating-point division gives a little more than 15
- **THEN** exactly 15 packages are expected, not 16

#### Scenario: Stopped run
- **WHEN** a run is stopped before T
- **THEN** throughput and times per package still use the configured T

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
