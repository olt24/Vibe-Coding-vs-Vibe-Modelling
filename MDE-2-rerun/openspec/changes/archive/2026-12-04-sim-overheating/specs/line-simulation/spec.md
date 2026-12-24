## ADDED Requirements

### Requirement: Heat and cooling
Every machine SHALL have a heat level that starts at 0, rises by 1 for each package it receives by transfer, and drops by 1, but not below 0, at every multiple of `COOLING_INTERVAL_MS` of simulated time, whatever its multiplier.

#### Scenario: Receiving a package
- **WHEN** a package moves to a machine along an edge of Table 4.1
- **THEN** that machine's heat level rises by 1

#### Scenario: Created package
- **WHEN** `SortingLine01` receives a newly created package
- **THEN** its heat level does not change

#### Scenario: Cooling
- **WHEN** simulated time reaches 180 s, 360 s and every further multiple
- **THEN** each heat level above 0 drops by 1

### Requirement: Overheating
When a transfer raises a machine's heat level above `HEAT_THRESHOLD`, the machine SHALL count one overheating event, reset its heat level to 0 and stay overheated for `OVERHEAT_TIMEOUT` and then `RESTART_TIME`, both divided by its multiplier. It is already in the state it entered, but that state's timer or "when" exits start only afterwards.

#### Scenario: Threshold exceeded
- **WHEN** a machine with heat level 20 receives a package
- **THEN** it counts one overheating event, its heat level is 0 and it is overheated

#### Scenario: Continuing afterwards
- **WHEN** a machine with multiplier 1.0 overheats on entering an activity
- **THEN** 35 s later the activity starts and lasts its full duration

#### Scenario: Others see the entered state
- **WHEN** a machine is overheated
- **THEN** other machines' conditions see it in the state it entered, and it takes no exit of its own

#### Scenario: Reported events
- **WHEN** machines overheat during a run
- **THEN** each event is listed with its machine and simulated time

### Requirement: Acceptance runs with overheating
The simulation SHALL reproduce SRS AC-4 to AC-6 with package counts within max(1, 5 %), energies within 5 % and overheating events within 1 per machine.

#### Scenario: AC-4
- **WHEN** a run with T = 60 min and g = 1.5 reaches its end
- **THEN** 36 packages were generated, 33 completed, 293.40 Wh used, with 2 overheating events, both at `VacuumGripper01`

#### Scenario: AC-5
- **WHEN** a run with T = 150 min and g = 1.0 reaches its end
- **THEN** 86 packages were generated, 83 completed, 731.10 Wh used, with 0, 1, 1, 5, 1 and 1 overheating events in process order

#### Scenario: AC-6
- **WHEN** a run with T = 1440 min, g = 2.5 and multiplier 2.0 for both vacuum grippers reaches its end
- **THEN** 576 packages were generated and completed, 5578.14 Wh used, with 0, 4, 4, 32, 4 and 4 overheating events in process order

## MODIFIED Requirements

### Requirement: Machine energy
A machine SHALL draw `ACTIVE_ENERGY_USAGE` during an activity and `IDLE_ENERGY_USAGE` in a wait state, except while overheated: nothing during `OVERHEAT_TIMEOUT` and `RESTART_ENERGY_USAGE` during `RESTART_TIME`. Its energy SHALL be the integral of this power over the simulated time of the run, in Wh.

#### Scenario: Acceptance run AC-2
- **WHEN** a run with T = 5 min, g = 5 and all multipliers 1.0 reaches its end
- **THEN** one package was generated and completed, the machines used 2.14, 2.88, 2.10, 3.17, 2.88 and 3.71 Wh in process order, 16.88 Wh in total (±5 %), and processed 1, 1, 1, 2, 1 and 1 packages

#### Scenario: Acceptance run AC-3
- **WHEN** a run with T = 10 min and g = 3 reaches its end
- **THEN** four packages were generated, three completed and 39.78 Wh used (±5 %)

#### Scenario: Energy while overheated
- **WHEN** a machine with multiplier 1.0 is overheated
- **THEN** it uses no energy for 30 s and then 60 W for 5 s

### Requirement: Simulated twin state
A machine of the simulation SHALL show `OVERHEATED` while it is overheated, otherwise `RUNNING` during an activity and `IDLE` in a wait state.

#### Scenario: Machine at work
- **WHEN** `SortingLine01` is in `Running`
- **THEN** its simulated state is `RUNNING`, and `IDLE` once it waits for the transfer

#### Scenario: Overheated machine
- **WHEN** a machine is in the timeout or the restart after overheating
- **THEN** its simulated state is `OVERHEATED`
