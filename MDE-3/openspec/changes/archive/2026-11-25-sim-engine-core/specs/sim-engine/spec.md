# Spec Delta

## Purpose

Simulates the six-station production line in simulated time: packages are created, move between machines and are completed, while every machine follows its state machine and uses energy.

## ADDED Requirements

### Requirement: Machine states and initial state
Each of the six machines SHALL always be in exactly one state of its own state machine of SRS Table 4.2, start in the state marked initial, and hold at most one package.

#### Scenario: Start of a run
- **WHEN** a run starts
- **THEN** SortingLine01 is in WaitingIncoming, VacuumGripper02 in P1, ConveyorBelt01 in WaitingIncoming, VacuumGripper01 in Idle, MultiProcessing01 in WaitingIncoming and HighBay01 in NotReadyToReceive

### Requirement: Package creation
At simulated time 0, and whenever at least g minutes of simulated time have passed since the last package was created, the engine SHALL create a package if SortingLine01 holds none, otherwise as soon as it is empty. A package gets the next ID starting at 0, a colour drawn uniformly from RED, BLUE and WHITE, and its creation time; SortingLine01 receives it. No package SHALL be created at or after the end of the run.

#### Scenario: Creation interval
- **WHEN** a run of 10 minutes with g = 3 is simulated
- **THEN** 4 packages are created, at 0, 3, 6 and 9 minutes

#### Scenario: Blocked creation
- **WHEN** a package is due while SortingLine01 still holds one
- **THEN** it is created at the instant SortingLine01 becomes empty and the next interval counts from that instant

#### Scenario: No creation at the end
- **WHEN** a run of 5 minutes with g = 5 is simulated
- **THEN** exactly 1 package is created, none at minute 5

### Requirement: Package transfers
A package SHALL move along a transfer edge of SRS Table 4.1 as soon as the source machine is in one of the edge's source states holding a package and the target machine is in the edge's target state holding none. The move takes no time; the target then takes its "on receive" exit and the source its "on eject" exit.

#### Scenario: Immediate transfer
- **WHEN** VacuumGripper02 is in P3 with a package and ConveyorBelt01 is empty in WaitingIncoming
- **THEN** the package is in ConveyorBelt01 at the same simulated instant and VacuumGripper02 leaves P3

### Requirement: Activities and exits
An activity SHALL last its duration of Table 4.2 divided by the machine's multiplier m in simulated time (rounded to whole milliseconds). A "when" exit SHALL be taken as soon as its condition holds; where a state lists several exits, the first that holds wins. SortingLine01 leaves Running into the WaitingOutgoing state that matches the package colour.

#### Scenario: Sorting duration
- **WHEN** SortingLine01 receives a package at m = 1.0
- **THEN** it stays in Running for 5.28 s of simulated time and then enters the WaitingOutgoing state of the package's colour

#### Scenario: Multiplier
- **WHEN** a machine runs at m = 2.0
- **THEN** its activities last half as long

### Requirement: Energy
A machine SHALL draw the active power during an activity and the idle power in a wait state; its energy is the integral of its power over simulated time in Wh, from time 0 to the simulated time reached.

#### Scenario: One package
- **WHEN** a run of 5 minutes with g = 5 and all multipliers 1.0 is simulated
- **THEN** the total energy is 16.88 Wh within 5 %, with 2.14, 2.88, 2.10, 3.17, 2.88 and 3.71 Wh for the machines in process order

### Requirement: Package completion
When HighBay01 finishes StoringPacket, its package SHALL be completed: it leaves the line and keeps its completion time.

#### Scenario: Lead time
- **WHEN** one package passes through the line in a run of 5 minutes with g = 5
- **THEN** it is completed 173.28 s after its creation and 1 package is completed

### Requirement: Twin state
The simulated state of a machine SHALL be RUNNING during an activity and IDLE in a wait state.

#### Scenario: Running and idle
- **WHEN** SortingLine01 is in Running
- **THEN** its simulated state is RUNNING, and after Running it is IDLE

### Requirement: End of a run
Once a run has ended, no package SHALL be created or moved, no machine SHALL change state, energy SHALL not increase, and packages still in the line SHALL not be completed.

#### Scenario: Events after the end
- **WHEN** the simulation is advanced after the run was finished
- **THEN** states, packages and energy are unchanged

### Requirement: Reproducible random colours
The random numbers of the model SHALL use one seed taken from the environment variable or property `FTDT_RANDOM_SEED`; when it is unset the seed is random.

#### Scenario: Fixed seed
- **WHEN** two runs are simulated with the same fixed seed
- **THEN** their packages have the same colour sequence

### Requirement: Order of simultaneous events
Events at the same simulated instant SHALL be processed in a fixed order: due timers in process order, then repeatedly until nothing changes package creation, transfers E1 to E6 in order, and "when" exits machine by machine in process order, so that runs are reproducible.

#### Scenario: Same result twice
- **WHEN** the same parameters and seed are simulated twice
- **THEN** all packages, times and energies are identical
