# line-simulation Specification

## Purpose

Simulates the six machines of the line and the packages moving through it over simulated time, as the model of SRS Chapter 4 prescribes.

## Requirements

### Requirement: Machine behaviour
Each of the six machines SHALL follow its own state machine of SRS Table 4.2: it is in exactly one state, starts a run in the state marked initial, leaves states by the listed exits and holds at most one package.

#### Scenario: Start of a run
- **WHEN** a run has not yet advanced
- **THEN** every machine is in its initial state and holds no package

#### Scenario: Several exits
- **WHEN** more than one "when" exit of a state could apply, as in `Idle3` of `VacuumGripper01`
- **THEN** the first listed exit whose condition holds is taken, as soon as it holds

### Requirement: Activity duration
An activity SHALL last its duration in Table 4.2 divided by the machine's power multiplier, in simulated time, rounded to whole milliseconds.

#### Scenario: Sorting at normal speed
- **WHEN** `SortingLine01` with multiplier 1.0 receives a package
- **THEN** it is in `Running` for 5.28 s

#### Scenario: Faster machine
- **WHEN** a machine has multiplier 2.0
- **THEN** its activities last half as long

### Requirement: Package creation
A package SHALL be created at simulated time 0 and whenever at least g minutes have passed since the last creation, provided `SortingLine01` holds none; otherwise as soon as it is empty. It gets the next ID from 0, a colour drawn uniformly from RED, BLUE and WHITE, and its creation time.

#### Scenario: Sorting line still occupied
- **WHEN** a creation is due while `SortingLine01` holds a package
- **THEN** the package is created at the instant `SortingLine01` becomes empty, and the next one is due g minutes after that

### Requirement: Transfers
A package SHALL move along an edge of Table 4.1 as soon as the source holds it in a source state of the edge and the target waits empty in the target state; the move takes no time.

#### Scenario: A package passes the line
- **WHEN** a single package runs through the line
- **THEN** `VacuumGripper01` receives it twice and every other machine once

### Requirement: Completion
When `HighBay01` finishes `StoringPacket`, its package SHALL be completed: it leaves the line and keeps its completion time.

#### Scenario: Lead time of the first package
- **WHEN** one package runs through the line with all multipliers 1.0
- **THEN** it is completed 173.28 s after its creation (±5 %)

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

### Requirement: End of a run
A run SHALL end when simulated time reaches T or when it is ended earlier. At and after the end nothing SHALL be created or moved, energy stops counting, and packages in the line stay uncompleted.

#### Scenario: Creation due at the end
- **WHEN** a creation falls due exactly at T
- **THEN** no package is created

#### Scenario: Ended early
- **WHEN** a run is ended before T and then asked to advance
- **THEN** no machine, package or energy value changes any more

### Requirement: Results independent of pacing
The outcome of a run SHALL be the same however simulated time is advanced, in one step or in many, given the same parameters and random draws.

#### Scenario: Many small steps
- **WHEN** the same run is advanced once in one step and once in steps of 7 ms
- **THEN** packages, times, states and energies are equal

### Requirement: Fixable random draws
Random draws SHALL come from one generator whose seed can be fixed with `FTDT_RANDOM_SEED`; without it the seed is random.

#### Scenario: Fixed seed
- **WHEN** a run is simulated twice from the same fixed seed
- **THEN** both give the same sequence of package colours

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
