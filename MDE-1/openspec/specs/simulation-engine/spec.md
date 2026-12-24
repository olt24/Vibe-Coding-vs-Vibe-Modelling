# simulation-engine Specification

## Purpose
Defines the deterministic simulation model of the production line: six state machines that pass packages along six transfer edges, with package creation and completion, energy per machine, the twin state, a defined end of a run, and a seeded random generator, independent of real-time pacing.

## Requirements

### Requirement: Six machines in exactly one state
The model SHALL have the six machines of SRS Table 1.2 in process order. Each machine SHALL always be in exactly one state of its own state machine of SRS Table 4.2, SHALL start in the state marked initial, and SHALL hold at most one package.

#### Scenario: Start of a run
- **WHEN** an engine is created
- **THEN** every machine is in its initial state and holds no package

#### Scenario: At most one package
- **WHEN** the engine runs
- **THEN** no machine holds more than one package and no package is held by two machines

### Requirement: State machines as in Table 4.2
Each state SHALL have the duration of SRS Table 4.2 in simulated seconds at multiplier 1 (a state without a duration is a wait state) and the exits of that table: on receive, on eject, after the duration, and "when" conditions on the states of other machines.

#### Scenario: Durations and initial states
- **WHEN** the model is listed
- **THEN** it holds the states, durations and initial states of Table 4.2 for all six machines

#### Scenario: Colour decides the exit
- **WHEN** `SortingLine01` leaves `Running` with a BLUE package
- **THEN** it enters `WaitingOutgoingBlue`

### Requirement: Order of "when" exits
Where a state lists several "when" exits, the first that holds SHALL win; `VacuumGripper01` in `Idle3` SHALL try its exits (a), (b), (c) in this order. `SortingLine01` SHALL leave `Running` to `WaitingOutgoingRed`, `WaitingOutgoingBlue` or `WaitingOutgoingWhite` according to the colour of its package.

#### Scenario: Exits of Idle3
- **WHEN** the exits of `VacuumGripper01` in `Idle3` are listed
- **THEN** they are tried in the order (a) to `Idle3ToMultiOutgoing`, (b) to `Idle3ToConveyor`, (c) to `IdleToConveyor`, each with the conditions of Table 4.2

### Requirement: Activity duration
An activity SHALL last its duration divided by the machine's multiplier m in simulated time, rounded to whole milliseconds: `round(d × 1000 ÷ m)` ms.

#### Scenario: Sorting line at m = 1
- **WHEN** `SortingLine01` starts `Running` at multiplier 1.0
- **THEN** it leaves `Running` 5.28 s later

#### Scenario: Faster machine
- **WHEN** `SortingLine01` starts `Running` at multiplier 2.0
- **THEN** it leaves `Running` 2.64 s later

### Requirement: Package creation
At simulated time 0, and whenever at least g minutes have passed since the last package was created, a package SHALL be created if `SortingLine01` holds none; otherwise creation SHALL wait until it holds none. A package SHALL get the next identifier starting at 0, a colour drawn uniformly from RED, BLUE and WHITE, and its creation time, and `SortingLine01` SHALL receive it. The g minutes are counted from the moment the previous package was actually created.

#### Scenario: First package
- **WHEN** the engine is advanced past time 0
- **THEN** package 0 exists with creation time 0 and `SortingLine01` is `Running` with it

#### Scenario: Creation interval
- **WHEN** g is 3 minutes and the line is free
- **THEN** packages are created at 0, 3, 6 and 9 minutes

#### Scenario: Waiting for the sorting line
- **WHEN** a creation is due while `SortingLine01` holds a package
- **THEN** the package is created at the instant `SortingLine01` becomes empty

### Requirement: Transfers
A package SHALL move along a transfer edge of SRS Table 4.1 as soon as the source machine is in one of the edge's source states holding a package and the target machine is in the edge's target state holding none. The move SHALL take no time; the target SHALL then take its on-receive exit and the source its on-eject exit. Edges E1 to E6 SHALL be tried in this order.

#### Scenario: A transfer
- **WHEN** `VacuumGripper02` is in `P3` holding a package and `ConveyorBelt01` is in `WaitingIncoming` holding none
- **THEN** the package moves to `ConveyorBelt01` at that instant, `ConveyorBelt01` goes to `WaitingGripper` and `VacuumGripper02` to `P3toP4`

#### Scenario: Blocked transfer
- **WHEN** the target is not in its target state or holds a package
- **THEN** the package stays where it is

### Requirement: Order within one instant
At one simulated instant the model SHALL first apply cooling if the instant is a multiple of the cooling interval, then take the due phase ends and timers machine by machine in process order, and then repeat until nothing changes: package creation, then the transfers E1 to E6 in order, then the "when" exits machine by machine in process order. The results SHALL be reproducible.

#### Scenario: Repeatable
- **WHEN** two engines are created with the same parameters and the same random seed and advanced the same way
- **THEN** all states, packages, energies, heat levels and overheating events are identical

### Requirement: Package completion
When `HighBay01` finishes `StoringPacket`, its package SHALL be completed: it SHALL leave the line and keep its completion time.

#### Scenario: Lead time of the first package
- **WHEN** a single package passes the empty line at all multipliers 1.0
- **THEN** it is completed 173.28 s after its creation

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

### Requirement: Results of the acceptance runs
For T = 5 min, g = 5 and all multipliers 1.0 the model SHALL generate 1 package and complete 1, with an average lead time of 173.28 s and the processed steps 1, 1, 1, 2, 1, 1 in process order. For T = 10 min and g = 3 it SHALL generate 4 packages and complete 3. A package an engine receives by transfer counts as one processed step of the receiving machine, and a creation counts as one for `SortingLine01`.

#### Scenario: Run of T = 5 min
- **WHEN** the engine is advanced to 5 min and finished
- **THEN** it has generated 1 package, completed 1, and the processed steps are 1, 1, 1, 2, 1, 1

#### Scenario: Run of T = 10 min
- **WHEN** the engine is advanced to 10 min and finished
- **THEN** it has generated 4 packages and completed 3

### Requirement: Twin state of a machine
The state shown for a machine SHALL be RUNNING during an activity, IDLE in a wait state, and OVERHEATED during the overheated and the restart phase.

#### Scenario: Activity and wait
- **WHEN** `SortingLine01` is in `Running`, and later in `WaitingOutgoingRed`
- **THEN** its shown state is RUNNING and then IDLE

#### Scenario: Overheated
- **WHEN** a machine is in its overheated or restart phase
- **THEN** its shown state is OVERHEATED, and afterwards the state of its current state machine state

### Requirement: Events at the end instant
Advancing the engine to a time t SHALL process the events strictly before t and count energy up to t; events at exactly t SHALL be processed by the next advance. Advancing to an earlier time SHALL be rejected. Advancing in several small steps SHALL give the same result as one large step to the same time.

#### Scenario: Creation due at the end
- **WHEN** a creation is due at exactly the end time of the run
- **THEN** no package is created for that instant

#### Scenario: Step size does not matter
- **WHEN** an engine is advanced to 10 min in steps of 50 ms and another in one step
- **THEN** their states, packages and energies are identical

### Requirement: End of a run
After a run has been finished, nothing SHALL be created, moved or completed any more, and packages still in the line SHALL not be completed.

#### Scenario: Advancing after the end
- **WHEN** the engine is finished and advanced further
- **THEN** no state, package, energy or counter changes

### Requirement: Seeded random generator
The random draws of the model SHALL come from one generator whose seed can be fixed by the configuration value `FTDT_RANDOM_SEED` (an environment variable or a system property); if it is not set, a random seed SHALL be used.

#### Scenario: Fixed seed
- **WHEN** two runs use the same fixed seed
- **THEN** they draw the same sequence of package colours

#### Scenario: Colours are drawn uniformly
- **WHEN** many colours are drawn
- **THEN** RED, BLUE and WHITE each occur about one third of the time

### Requirement: Read-only view of the run
The engine SHALL expose, read-only, the state and state name of each machine, the shown state, the package each machine holds, all packages with creation time, completion time and number of transfers, the energy per machine, the processed steps, the numbers of generated and completed packages, the number of packages per colour, the current simulated time and whether the run is finished.

#### Scenario: Reading state
- **WHEN** the accessors are read at any time
- **THEN** they show a consistent view and cannot change the engine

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

### Requirement: Energy at every minute
The engine SHALL record its cumulative total energy over all machines at every full simulated minute (the value at minute 0 being 0), and SHALL expose the number of recorded minutes and the cumulative total at any recorded minute. Recording SHALL not change any other result of the engine.

#### Scenario: Cumulative and monotone
- **WHEN** the engine has been advanced past several minutes
- **THEN** the recorded totals do not decrease from minute to minute and the last one does not exceed the total energy

#### Scenario: Same as a shorter run
- **WHEN** the total recorded at minute m is compared with the total energy of an engine advanced to exactly m minutes
- **THEN** the two are equal

#### Scenario: Out of range
- **WHEN** a minute beyond the recorded minutes is requested
- **THEN** the request is rejected
