# Spec Delta

## ADDED Requirements

### Requirement: Heat and cooling
Each machine SHALL have a heat level starting at 0. Each package a machine receives by transfer SHALL add 1 to its heat level; a package created in SortingLine01 adds none. At every multiple of 180,000 simulated ms, not divided by the machine multiplier, every heat level SHALL drop by 1, but not below 0.

#### Scenario: Heat from transfers
- **WHEN** VacuumGripper01 has received two packages by transfer and no cooling instant has passed
- **THEN** its heat level is 2 and SortingLine01 has heat level 0

#### Scenario: Cooling
- **WHEN** simulated time passes a multiple of 180,000 ms
- **THEN** every heat level above 0 is one lower

### Requirement: Overheating
When a transfer raises a machine's heat level above 20, the machine SHALL, at that instant, count one overheating event and reset its heat level to 0. It SHALL then stay OVERHEATED at 0 W for 30,000 ms divided by its multiplier and then at 60 W for 5,000 ms divided by its multiplier. During both phases its state machine is already in the state entered on receive, so other machines see it there, but its activity timer or its "when" evaluation starts only after the phases.

#### Scenario: Overheating event
- **WHEN** a machine receives a package by transfer while its heat level is 20
- **THEN** one overheating event is counted for it at that simulated time, its heat level is 0 and its twin state is OVERHEATED

#### Scenario: Power during overheating
- **WHEN** a machine overheats
- **THEN** it draws 0 W during the first phase and 60 W during the second, and its activity continues afterwards with the full duration

#### Scenario: Multiplier scales the phases
- **WHEN** a machine with multiplier 2.0 overheats
- **THEN** the phases last 15,000 ms and 2,500 ms

### Requirement: Overheating log data
The engine SHALL expose each machine's heat level and overheating counter and the list of all overheating events with machine and simulated time, in the order they happened.

#### Scenario: Event list
- **WHEN** a machine overheats
- **THEN** the event list contains the machine and the simulated time of the transfer

## MODIFIED Requirements

### Requirement: Energy
A machine SHALL draw the active power during an activity and the idle power in a wait state, except while overheated (0 W, then the restart power); its energy is the integral of its power over simulated time in Wh, from time 0 to the simulated time reached.

#### Scenario: One package
- **WHEN** a run of 5 minutes with g = 5 and all multipliers 1.0 is simulated
- **THEN** the total energy is 16.88 Wh within 5 %, with 2.14, 2.88, 2.10, 3.17, 2.88 and 3.71 Wh for the machines in process order

#### Scenario: Overheated machine
- **WHEN** a run of 60 minutes with g = 1.5 is simulated
- **THEN** the total energy is 293.40 Wh within 5 %

### Requirement: Twin state
The simulated state of a machine SHALL be OVERHEATED while it is overheated, otherwise RUNNING during an activity and IDLE in a wait state.

#### Scenario: Running and idle
- **WHEN** SortingLine01 is in Running
- **THEN** its simulated state is RUNNING, and after Running it is IDLE

#### Scenario: Overheated
- **WHEN** a machine is in an overheating phase
- **THEN** its simulated state is OVERHEATED
