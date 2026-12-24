# Spec Delta

## ADDED Requirements

### Requirement: Heat level
Each machine SHALL have a heat level that starts at 0. Each package a machine receives by transfer SHALL add 1 to its heat level; a package that `SortingLine01` receives because it was created adds nothing.

#### Scenario: Transfers add heat
- **WHEN** a single package passes the empty line
- **THEN** the heat levels in process order are 0, 1, 1, 2, 1, 1 (`VacuumGripper01` receives the package twice)

### Requirement: Cooling
At every multiple of `COOLING_INTERVAL_MS` simulated milliseconds (180 s, not divided by a machine multiplier), every heat level SHALL drop by 1, but not below 0.

#### Scenario: Levels drop
- **WHEN** a single package has passed the line and the engine is advanced past 180 s
- **THEN** the heat levels are 0, 0, 0, 1, 0, 0

#### Scenario: Not below zero
- **WHEN** the engine is advanced past 360 s
- **THEN** all heat levels are 0

### Requirement: Overheating
When a transfer raises a machine's heat level above `HEAT_THRESHOLD` (to 21 or more), the machine SHALL, at the instant it enters its on-receive state, count one overheating event, reset its heat level to 0, be overheated for `OVERHEAT_TIMEOUT` divided by its multiplier m and then restart for `RESTART_TIME` divided by m. It SHALL then continue in the state it entered, whose timer starts only then.

#### Scenario: Event and reset
- **WHEN** a transfer raises a heat level above `HEAT_THRESHOLD`
- **THEN** one overheating event is counted for that machine, its heat level is 0 and the event is listed with the machine and the simulated time

#### Scenario: Timer starts after the pause
- **WHEN** a machine overheats on entering an activity state at multiplier 1.0
- **THEN** the state does not change until 35 s plus the activity duration after the event

#### Scenario: Wait state after the pause
- **WHEN** the entered state is a wait state
- **THEN** its "when" exits are evaluated only after the restart

#### Scenario: Frozen machine
- **WHEN** a machine is in the overheated or restart phase
- **THEN** it neither receives nor ejects a package

#### Scenario: State visible to others
- **WHEN** a machine is overheated
- **THEN** its state is the state it entered on receiving the package and other machines see it in that state

### Requirement: Overheating counts and events
The model SHALL expose, read-only, the heat level and the overheating count of each machine and the list of overheating events in the order in which they occurred, each with the machine and the simulated time.

#### Scenario: Counts match events
- **WHEN** a run with overheating is read
- **THEN** the overheating count of each machine equals the number of its events in the list, and the events are in nondecreasing time order

### Requirement: Acceptance runs with overheating
The model SHALL reproduce the results of the acceptance runs AC-4, AC-5 and AC-6 of the SRS: packages generated and completed, overheating events per machine and total energy. Package counts are compared with a tolerance of the larger of 1 and 5 %, overheating counts within one, and energies within 5 %.

#### Scenario: AC-4
- **WHEN** the engine is advanced to 60 min with g = 1.5 and finished
- **THEN** 36 packages are generated, 33 completed, 2 overheating events occurred, both at `VacuumGripper01`, and the total energy is 293.40 Wh within 5 %

#### Scenario: AC-5
- **WHEN** the engine is advanced to 150 min with g = 1.0 and finished
- **THEN** 86 packages are generated, 83 completed, the overheating events per machine are 0, 1, 1, 5, 1, 1 (each within one) and the total energy is 731.10 Wh within 5 %

#### Scenario: AC-6
- **WHEN** the engine is advanced to 1440 min with g = 2.5 and multiplier 2.0 for `VacuumGripper01` and `VacuumGripper02`
- **THEN** 576 packages are generated and completed, the overheating events per machine are 0, 4, 4, 32, 4, 4 (each within one) and the total energy is 5578.14 Wh within 5 %

## MODIFIED Requirements

### Requirement: Energy per machine
A machine SHALL draw `ACTIVE_ENERGY_USAGE` during an activity and `IDLE_ENERGY_USAGE` in a wait state, except while it is overheated, when it draws 0 W, and during its restart, when it draws `RESTART_ENERGY_USAGE`. Its energy SHALL be the integral of its power over simulated time in Wh, counted from time 0 up to the time the engine was last advanced to, including idle time after the last event.

#### Scenario: Run of T = 5 min, g = 5, all m = 1.0
- **WHEN** the engine is advanced to 5 min
- **THEN** the energy per machine in process order is 2.14, 2.88, 2.10, 3.17, 2.88 and 3.71 Wh and the total 16.88 Wh, each within 5 %

#### Scenario: Run of T = 10 min, g = 3
- **WHEN** the engine is advanced to 10 min
- **THEN** the total energy is 39.78 Wh within 5 %

#### Scenario: Power while overheated
- **WHEN** a machine with multiplier 1.0 overheats
- **THEN** it draws 0 W for the next 30 s and `RESTART_ENERGY_USAGE` for the following 5 s

### Requirement: Twin state of a machine
The state shown for a machine SHALL be RUNNING during an activity, IDLE in a wait state, and OVERHEATED during the overheated and the restart phase.

#### Scenario: Activity and wait
- **WHEN** `SortingLine01` is in `Running`, and later in `WaitingOutgoingRed`
- **THEN** its shown state is RUNNING and then IDLE

#### Scenario: Overheated
- **WHEN** a machine is in its overheated or restart phase
- **THEN** its shown state is OVERHEATED, and afterwards the state of its current state machine state

### Requirement: Order within one instant
At one simulated instant the model SHALL first apply cooling if the instant is a multiple of the cooling interval, then take the due phase ends and timers machine by machine in process order, and then repeat until nothing changes: package creation, then the transfers E1 to E6 in order, then the "when" exits machine by machine in process order. The results SHALL be reproducible.

#### Scenario: Repeatable
- **WHEN** two engines are created with the same parameters and the same random seed and advanced the same way
- **THEN** all states, packages, energies, heat levels and overheating events are identical
