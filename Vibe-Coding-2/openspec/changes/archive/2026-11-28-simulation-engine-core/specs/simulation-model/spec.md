# Spec Delta

## Purpose

Models the six machines of the line as state machines that pass packages along, so that throughput and energy use can be predicted for chosen parameters.

## ADDED Requirements

### Requirement: Inputs of the model
The model SHALL take the simulated duration T in whole minutes, the package interval g in minutes with at most one decimal, one speed multiplier mᵢ with at most one decimal for each machine, and a random generator. All values SHALL be positive. It SHALL NOT take the speed multiplier s. It SHALL reject unusable values with a message.

#### Scenario: Two decimals
- **WHEN** g or an mᵢ has two decimals, or any value is not positive
- **THEN** the model is not created and the message names the value

### Requirement: Machine state machines
Each machine SHALL always be in exactly one state of its state machine of SRS Table 4.2, under that table's state names, SHALL start in the state marked initial, and SHALL hold at most one package (MOD-1). It SHALL leave a state only by that table's exits.

#### Scenario: Start
- **WHEN** a run starts
- **THEN** SortingLine01 holds the first package in Running, VacuumGripper02 is in P1, ConveyorBelt01 and MultiProcessing01 in WaitingIncoming, VacuumGripper01 in Idle and HighBay01 in NotReadyToReceive

#### Scenario: Every state
- **WHEN** the states and durations of the model are listed
- **THEN** they are exactly those of Table 4.2 (AS-2)

#### Scenario: Colour decides the outgoing state
- **WHEN** SortingLine01 finishes Running with a RED, BLUE or WHITE package
- **THEN** it enters WaitingOutgoingRed, WaitingOutgoingBlue or WaitingOutgoingWhite

### Requirement: Package creation
At simulated time 0, and whenever at least g minutes have passed since the last package was created, a package SHALL be created and received by SortingLine01 if it holds none; otherwise creation SHALL wait until it is empty (MOD-2). A package SHALL get the next ID from 0, a colour drawn uniformly from RED, BLUE and WHITE, and its creation time. The next interval SHALL count from the actual creation.

#### Scenario: Sorting line still occupied
- **WHEN** a package is due while SortingLine01 holds one
- **THEN** it is created at the moment SortingLine01 hands its package on, and the next one is due g minutes after that

#### Scenario: Interval
- **WHEN** SortingLine01 is empty when a package is due
- **THEN** the package is created exactly g minutes after the previous one

### Requirement: Transfers
A package SHALL move along an edge E1 to E6 of SRS Table 4.1 as soon as the source machine is in one of the edge's source states holding a package, and the target is in the edge's target state holding none (MOD-3). The move SHALL take no time. The target SHALL then take its "on receive" exit and the source its "on eject" exit.

#### Scenario: Sorting line after ejecting
- **WHEN** SortingLine01 hands its package to VacuumGripper02
- **THEN** it holds none and stays in its WaitingOutgoing state

#### Scenario: Target occupied or elsewhere
- **WHEN** the target is not in the target state, or already holds a package
- **THEN** the package stays where it is

### Requirement: Activities and condition exits
An activity SHALL last its Table 4.2 duration divided by the machine's mᵢ in simulated time (MOD-4). A "when" exit SHALL be taken as soon as its condition holds; where a state lists several, the first that holds SHALL win. Conditions SHALL test the named states only, not who holds a package.

#### Scenario: Faster machine
- **WHEN** a machine has mᵢ = 2.0
- **THEN** each of its activities takes half its Table 4.2 duration

#### Scenario: VacuumGripper02 and an empty sorting line
- **WHEN** VacuumGripper02 is in P1 or P4 while ConveyorBelt01 is in WaitingIncoming and SortingLine01 is in a WaitingOutgoing state without a package
- **THEN** VacuumGripper02 starts towards P2

#### Scenario: Priority in Idle3
- **WHEN** VacuumGripper01 is in Idle3 and more than one of its three conditions holds
- **THEN** it takes the first that holds of (a) to Idle3ToMultiOutgoing, (b) to Idle3ToConveyor and (c) to IdleToConveyor

### Requirement: Events at one instant
At one instant of simulated time the model SHALL first end the activities that are due, in process order, and then repeat until nothing changes: package creation, the transfers E1 to E6 in that order, and the "when" exits in process order (PLAN.md I-11).

#### Scenario: Chain at one instant
- **WHEN** a finished activity makes a condition true, which enables a transfer, which enables another exit
- **THEN** all of them happen at the same simulated time

### Requirement: Completion
When HighBay01 finishes StoringPacket, its package SHALL be completed: it leaves the line and keeps its completion time (MOD-8).

#### Scenario: One package through the line
- **WHEN** T = 5 min, g = 5 and every mᵢ = 1.0
- **THEN** the package leaves SortingLine01 at 17.28 s, reaches MultiProcessing01 at 47.28 s and is completed at 173.28 s

### Requirement: Simulated machine state
A simulated machine's state SHALL be RUNNING during an activity and IDLE in a wait state (MOD-9).

#### Scenario: Activity and wait
- **WHEN** a machine is in an activity, and later in a wait state
- **THEN** its state is RUNNING, then IDLE

### Requirement: Energy
A machine SHALL draw 120 W (ACTIVE_ENERGY_USAGE) during an activity and 24 W (IDLE_ENERGY_USAGE) in a wait state, and its energy SHALL be the integral of that power over simulated time, in Wh, without accumulated rounding (MOD-7).

#### Scenario: One activity
- **WHEN** a machine spends 5.28 s of 300 s in an activity and waits the rest
- **THEN** its energy is (5.28 × 120 + 294.72 × 24) ÷ 3600 Wh

### Requirement: End of the simulation
Advancing to a simulated time SHALL apply the events before it, and the simulation SHALL end when it reaches T or is ended at an earlier time. Events at exactly the end time SHALL NOT happen. After the end, nothing SHALL change: no package is created or moved, those still in the line stay uncompleted, and the results stay as they were (MOD-10).

#### Scenario: Event at the end time
- **WHEN** a package would be created at exactly T
- **THEN** it is not created

#### Scenario: Stopped early
- **WHEN** the simulation is ended at a time before T and then asked to advance further
- **THEN** its time, results and states stay those at the end time

#### Scenario: Time going back
- **WHEN** it is asked to advance to a time before the one it has reached
- **THEN** nothing changes

### Requirement: Results independent of how time advances
For equal parameters and random draws, the results and states at a simulated time SHALL be the same however the time was reached. The random colours SHALL change nothing but the colours and what is named after them.

#### Scenario: Small and large steps
- **WHEN** one simulation advances in many small steps and another in one step
- **THEN** their results and states are identical

#### Scenario: Other colours
- **WHEN** two simulations differ only in their random generator
- **THEN** every count, time and energy is the same

### Requirement: Package results
The model SHALL give the package results of SRS Table 4.3, with T always the configured duration: expected packages ⌈T ÷ g⌉ computed exactly; generated and completed packages; generated packages per colour; estimated throughput (expected × 60 ÷ T, rounded down) and real throughput (generated × 60 ÷ T) in packages/h; estimated time per package (T ÷ max(expected, 1), rounded down) and real time per package (T ÷ max(generated, 1)) in minutes.

#### Scenario: Exact division
- **WHEN** T = 60 and g = 1.5
- **THEN** expected packages are 40, and T = 10 with g = 3 gives 4

#### Scenario: Stopped early
- **WHEN** a run with T = 60 is ended after 5 minutes
- **THEN** expected packages and both throughputs use T = 60

### Requirement: Time results
The model SHALL give the packages created in each simulated hour, from hour 0 to the hour of the latest package, and the average lead time of the completed packages in simulated seconds, with no value while none is completed.

#### Scenario: Hours
- **WHEN** packages are created over two and a half hours
- **THEN** there are three counts, which add up to the generated packages

#### Scenario: Nothing completed
- **WHEN** no package is completed
- **THEN** there is no average lead time

### Requirement: Energy and machine results
The model SHALL give each machine's energy, the total, and the total divided by the generated packages; the total energy used within each simulated hour of the run and within each of its latest 300 simulated minutes (PLAN.md I-17), a final partial interval being one entry; and for each machine its processed packages (received by transfer, and for SortingLine01 by creation) and its overheating events, which are 0 until the thermal rules exist.

#### Scenario: Series
- **WHEN** a run of 62.5 minutes has ended
- **THEN** there are 2 hourly entries and 63 minute entries, each hour's and minute's energy counted only in its own entry, and the hourly entries add up to the total energy

#### Scenario: Long run
- **WHEN** a run lasts more than 300 minutes
- **THEN** the minute series holds the latest 300 minutes

### Requirement: State for views
The model SHALL give at any time each machine's state, its Table 4.2 state name and the package it holds, and for each package its ID, colour, creation and completion time and its position along the path: 0 SortingLine01, 1 VacuumGripper02, 2 ConveyorBelt01, 3 VacuumGripper01 the first time, 4 MultiProcessing01, 5 VacuumGripper01 the second time, 6 HighBay01 (PLAN.md I-19).

#### Scenario: Second pass through VacuumGripper01
- **WHEN** VacuumGripper01 takes a package from MultiProcessing01
- **THEN** its position is 5

#### Scenario: Completed
- **WHEN** a package is completed
- **THEN** it is marked completed and no machine holds it

### Requirement: Pure model
The model SHALL depend on no framework, clock or input and output, so that it runs the same on any host.

#### Scenario: Sources
- **WHEN** the model's sources are checked
- **THEN** they use no framework, no clock and no file, network or thread

### Requirement: Acceptance values
With every mᵢ = 1.0 the model SHALL produce the values of SRS acceptance criteria AC-2 and AC-3, with package counts within ±max(1, 5 %) and energies and times within ±5 %.

#### Scenario: AC-2
- **WHEN** T = 5 and g = 5 and the run ends
- **THEN** expected 1, generated 1, completed 1, average lead time 173.28 s, total energy 16.88 Wh, energy per machine 2.14, 2.88, 2.10, 3.17, 2.88 and 3.71 Wh, processed packages 1, 1, 1, 2, 1 and 1, and no overheating

#### Scenario: AC-3
- **WHEN** T = 10 and g = 3 and the run ends
- **THEN** expected 4, generated 4, completed 3, total energy 39.78 Wh and no overheating
