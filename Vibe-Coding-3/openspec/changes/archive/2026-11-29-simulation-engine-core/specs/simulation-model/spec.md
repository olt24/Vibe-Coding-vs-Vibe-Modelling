# Spec Delta

## Purpose

Defines how the simulated production line behaves over simulated time: its machines, the packages that pass through it and the energy it uses.

## ADDED Requirements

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
Every state, duration and exit SHALL be that of SRS Table 4.2. An activity MUST last its duration divided by the machine's power multiplier. A "when" exit is taken as soon as its condition holds; where a state lists several, the first that holds wins. A condition on a machine's state holds whether or not that machine holds a package. (MOD-4, AS-2)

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
Events due at the same simulated instant SHALL happen in this order: first the activities that end then, machine by machine in process order; then, repeated until nothing changes, package creation, the transfers E1 to E6 in that order, and the "when" exits in process order. (I-11)

#### Scenario: Chain at one instant
- **WHEN** the end of an activity makes a transfer possible, and the transfer makes a condition hold
- **THEN** the transfer and the exit happen at the same simulated instant

### Requirement: Completion
When `HighBay01` finishes `StoringPacket`, its package SHALL be completed: it leaves the line and keeps its completion time. (MOD-8)

#### Scenario: Stored package
- **WHEN** `HighBay01` has stored a package
- **THEN** the package is completed with that time, no machine holds it, and `HighBay01` is `NotReadyToReceive`

### Requirement: Simulated twin state
A simulated machine's state SHALL be RUNNING during an activity and IDLE in a wait state. (MOD-9)

#### Scenario: Activity and waiting
- **WHEN** a machine is in an activity of Table 4.2, and later in a wait state
- **THEN** its state is RUNNING, and later IDLE, whether or not it holds a package

### Requirement: Machine and package status
At any simulated time the engine SHALL tell for each machine its state, its Table 4.2 state name and the package it holds, and for each package its ID, colour, creation time, completion time and position on the path: 0 for `SortingLine01` to 6 for `HighBay01`, with `VacuumGripper01` at 3 and at 5. (I-19)

#### Scenario: Second visit
- **WHEN** `VacuumGripper01` holds a package it received from `MultiProcessing01`
- **THEN** the package's position is 5

#### Scenario: Progress
- **WHEN** a package is at position 3, or is completed
- **THEN** its progress is 3 ÷ 7 as a percentage, or 100 %

### Requirement: Power and energy
A machine SHALL draw `ACTIVE_ENERGY_USAGE` (120 W) during an activity and `IDLE_ENERGY_USAGE` (24 W) in a wait state. Its energy MUST be the exact integral of its power over simulated time, in Wh. (MOD-7)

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
