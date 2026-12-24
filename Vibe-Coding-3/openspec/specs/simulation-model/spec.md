# simulation-model Specification

## Purpose

Defines how the simulated production line behaves over simulated time: its machines, the packages that pass through it and the energy it uses.

## Requirements

### Requirement: Machine states
Each of the six machines SHALL always be in exactly one state of its own state machine in SRS Table 4.2, known by that table's exact name, and MUST hold at most one package. Every run starts each machine in the state the table marks as initial. (MOD-1)

#### Scenario: Start of a run
- **WHEN** a run starts
- **THEN** `VacuumGripper02` is in `P1`, `VacuumGripper01` in `Idle`, `HighBay01` in `NotReadyToReceive` and `ConveyorBelt01` and `MultiProcessing01` in `WaitingIncoming`, while `SortingLine01` has received the first package and is in `Running`

#### Scenario: One package at most
- **WHEN** a run proceeds
- **THEN** no machine ever holds two packages, and no package is held by two machines

### Requirement: Package creation
At simulated time 0, and whenever at least g minutes have passed since the last package was created, a package SHALL be created if `SortingLine01` holds none; otherwise creation waits until it holds none. A package gets the next ID from 0, a colour drawn uniformly from RED, BLUE and WHITE, and its creation time, and `SortingLine01` receives it. (MOD-2)

#### Scenario: First package
- **WHEN** a run starts
- **THEN** package 0 exists with creation time 0 and `SortingLine01` holds it

#### Scenario: Sorting line still occupied
- **WHEN** a package is due while `SortingLine01` still holds the one before
- **THEN** it is created at the moment `SortingLine01` passes that one on, and the next is due g minutes after that moment

### Requirement: Transfers
A package SHALL move along edge E1 to E6 of SRS Table 4.1 as soon as the source machine is in one of the edge's source states holding a package and the target machine is in the edge's target state holding none. The move takes no time; the target then takes its "on receive" exit and the source its "on eject" exit. (MOD-3)

#### Scenario: Way of the first package
- **WHEN** a run with T = 5 min, g = 5 and every multiplier 1 proceeds
- **THEN** the package leaves `SortingLine01` at 17.28 s, reaches `MultiProcessing01` at 47.28 s and is completed at 173.28 s

#### Scenario: Eject from the sorting line
- **WHEN** `SortingLine01` passes a package on
- **THEN** it stays in its WaitingOutgoing state of that colour, holding nothing

### Requirement: Activities and conditions
Every state, duration and exit SHALL be that of SRS Table 4.2. An activity MUST last its duration divided by the machine's power multiplier. A "when" exit is taken as soon as its condition holds, unless the machine is overheating; where a state lists several, the first that holds wins. A condition on a machine's state holds whether or not that machine holds a package. (MOD-4, AS-2)

#### Scenario: Faster machine
- **WHEN** a machine has the multiplier 2.0
- **THEN** each of its activities lasts half the time of Table 4.2

#### Scenario: Gripper moves back to an empty sorting line
- **WHEN** `VacuumGripper02` is in `P4`, `ConveyorBelt01` becomes `WaitingIncoming` and `SortingLine01` is in a WaitingOutgoing state but holds nothing
- **THEN** `VacuumGripper02` moves to `P4toP2`

#### Scenario: Every exit of the tables
- **WHEN** a long run proceeds
- **THEN** each machine only ever changes state along an exit of Table 4.2, and `VacuumGripper01` leaves `Idle3` to `Idle3ToMultiOutgoing`, `Idle3ToConveyor` or `IdleToConveyor` according to the condition that holds

### Requirement: Order of simultaneous events
Events due at the same simulated instant SHALL happen in this order: first the activities and overheating phases that end then, machine by machine in process order; then cooling; then, repeated until nothing changes, package creation, the transfers E1 to E6 in that order, and the "when" exits in process order. (I-11)

#### Scenario: Chain at one instant
- **WHEN** the end of an activity makes a transfer possible, and the transfer makes a condition hold
- **THEN** the transfer and the exit happen at the same simulated instant

### Requirement: Completion
When `HighBay01` finishes `StoringPacket`, its package SHALL be completed: it leaves the line and keeps its completion time. (MOD-8)

#### Scenario: Stored package
- **WHEN** `HighBay01` has stored a package
- **THEN** the package is completed with that time, no machine holds it, and `HighBay01` is `NotReadyToReceive`

### Requirement: Simulated twin state
A simulated machine's state SHALL be OVERHEATED during both phases of an overheating, otherwise RUNNING during an activity and IDLE in a wait state. (MOD-9, I-10)

#### Scenario: Activity and waiting
- **WHEN** a machine is in an activity of Table 4.2, and later in a wait state
- **THEN** its state is RUNNING, and later IDLE, whether or not it holds a package

#### Scenario: Overheating
- **WHEN** a machine is stopped or restarting after overheating
- **THEN** its state is OVERHEATED

### Requirement: Machine and package status
At any simulated time the engine SHALL tell for each machine its state, Table 4.2 state name, held package, heat level, overload percentage (heat level ÷ 20 × 100) and overheating counter, and for each package its ID, colour, creation time, completion time and position on the path: 0 for `SortingLine01` to 6 for `HighBay01`, with `VacuumGripper01` at 3 and at 5. (I-19)

#### Scenario: Second visit
- **WHEN** `VacuumGripper01` holds a package it received from `MultiProcessing01`
- **THEN** the package's position is 5

#### Scenario: Progress
- **WHEN** a package is at position 3, or is completed
- **THEN** its progress is 3 ÷ 7 as a percentage, or 100 %

#### Scenario: Overload
- **WHEN** a machine's heat level is 7
- **THEN** its overload percentage is 35

### Requirement: Power and energy
Except while overheating, a machine SHALL draw `ACTIVE_ENERGY_USAGE` (120 W) during an activity and `IDLE_ENERGY_USAGE` (24 W) in a wait state; while overheating it draws as the requirement "Overheating" says. Its energy MUST be the exact integral of its power over simulated time, in Wh. (MOD-7)

#### Scenario: One machine
- **WHEN** a run of 5 minutes ends in which a machine was active for 5.28 s
- **THEN** its energy is (300 s × 24 W + 5.28 s × 96 W) ÷ 3600 = 2.1408 Wh

### Requirement: Advancing and ending
The engine SHALL be advanced to any later simulated time up to T, and ended at T or at an earlier stop time. Events due at the end time MUST NOT happen. Once ended, no package is created or moved, unfinished packages stay uncompleted and nothing changes. The results MUST NOT depend on the sizes of the steps, and apart from colours not on the random draws. (MOD-10)

#### Scenario: Any step sizes
- **WHEN** two runs with equal parameters and random draws are advanced to T in different steps
- **THEN** their machines, packages and results are equal

#### Scenario: Other random draws
- **WHEN** two runs with equal parameters draw different colours
- **THEN** everything but the colours, the packages per colour and the colour in the sorting line's state name is equal

#### Scenario: Event at the end
- **WHEN** a run is ended at the very time a package would be created or moved
- **THEN** that does not happen

#### Scenario: After the end
- **WHEN** an ended run is advanced or ended again
- **THEN** its time, machines, packages and results stay as they were

### Requirement: Heat and cooling
Each machine SHALL start a run with heat level 0. Each package it receives by transfer SHALL add 1; the creation of a package at `SortingLine01` MUST NOT. At every multiple of `COOLING_INTERVAL_MS` (180 s) of simulated time every heat level SHALL drop by 1, but not below 0. (MOD-5)

#### Scenario: Receipt by transfer
- **WHEN** a package moves from `SortingLine01` to `VacuumGripper02`
- **THEN** the heat level of `VacuumGripper02` rises by 1, and that of `SortingLine01` stays 0

#### Scenario: Cooling
- **WHEN** simulated time passes 180 s and 360 s while a machine with heat level 1 receives nothing
- **THEN** its heat level is 0 after 180 s and still 0 after 360 s

#### Scenario: Cooling and a transfer at the same instant
- **WHEN** a transfer happens exactly at a multiple of 180 s into a machine with heat level 20
- **THEN** the heat level first drops to 19 and then rises to 20, and the machine does not overheat

### Requirement: Overheating
When a transfer raises a heat level above `HEAT_THRESHOLD` (20), the machine SHALL at that instant count one overheating event, reset its heat level to 0 and stay OVERHEATED at 0 W for `OVERHEAT_TIMEOUT` (30 s), then at `RESTART_ENERGY_USAGE` (60 W) for `RESTART_TIME` (5 s), both divided by its multiplier. Then it continues in the state it entered on receipt, whose timer starts only then. (MOD-6, I-9, I-10)

#### Scenario: Threshold
- **WHEN** a transfer raises a heat level to 20, or to 21
- **THEN** the machine works on, or overheats

#### Scenario: Both phases and the work after them
- **WHEN** `VacuumGripper02` with multiplier 1 overheats on receiving at 17.28 s
- **THEN** it is OVERHEATED at 0 W until 47.28 s and at 60 W until 52.28 s, then RUNNING in `P2toP3` until 68.28 s, when it is in `P3`

#### Scenario: A waiting state after the phases
- **WHEN** the state entered on receipt is a wait state
- **THEN** after the restart the machine is IDLE in that state

#### Scenario: Faster machine
- **WHEN** an overheating machine has the multiplier 2.0
- **THEN** the phases last 15 s and 2.5 s

### Requirement: Overheated machines among the others
From the moment of receipt, other machines SHALL see an overheating machine in the state it entered then. The overheating machine MUST take no "when" exit until both phases have ended; one whose condition holds then is taken at that instant. (MOD-6, I-9)

#### Scenario: Exit held back
- **WHEN** `ConveyorBelt01` overheats on receiving and `VacuumGripper02` reaches `P4` during its phases
- **THEN** the belt stays in `WaitingGripper` and starts `Running` only when its restart ends

### Requirement: Overheating reports
The engine SHALL report each overheating event, with the machine and the simulated time, to a listener, in the order of the events. (MOD-6)

#### Scenario: One event
- **WHEN** a machine overheats
- **THEN** the listener is told that machine and that time once
