# Spec Delta

## ADDED Requirements

### Requirement: Heat and cooling
Each machine SHALL have a heat level, starting at 0. Each package it receives by transfer SHALL raise it by 1; a package SortingLine01 receives by creation SHALL NOT. At every multiple of 180 s (COOLING_INTERVAL_MS) of simulated time, every heat level SHALL drop by 1, but not below 0 (MOD-5).

#### Scenario: Receipt by transfer
- **WHEN** a machine receives a package from another machine
- **THEN** its heat level rises by 1

#### Scenario: Created package
- **WHEN** SortingLine01 receives a newly created package
- **THEN** its heat level does not change

#### Scenario: Cooling
- **WHEN** simulated time reaches 180 s, 360 s and so on
- **THEN** every heat level above 0 drops by exactly 1 at that moment, and one at 0 stays 0

#### Scenario: Receipt at a cooling time
- **WHEN** a transfer happens at the same instant as cooling
- **THEN** cooling is applied first, and the receipt then raises the heat level

### Requirement: Overheating
When a transfer raises a machine's heat level above 20 (HEAT_THRESHOLD), then at that same instant the machine SHALL count one overheating event, reset its heat level to 0, and be overheated for 30 s ÷ mᵢ (OVERHEAT_TIMEOUT) followed by a restart of 5 s ÷ mᵢ (RESTART_TIME) (MOD-6, PLAN.md I-9). It SHALL be in the state that the receipt put it in from that instant, and that state's activity SHALL start only when the restart ends.

#### Scenario: Threshold
- **WHEN** a machine's heat level rises to 20, and later to 21
- **THEN** it does not overheat at 20, and at 21 it overheats with its heat level back at 0

#### Scenario: Phases
- **WHEN** a machine with speed multiplier m overheats
- **THEN** it is overheated for 30 s ÷ m and restarting for 5 s ÷ m, and its activity then runs its full duration

#### Scenario: Others see the new state
- **WHEN** MultiProcessing01 overheats on receiving a package from VacuumGripper01
- **THEN** VacuumGripper01 and the others act on MultiProcessing01 being in WaitingGripper from that instant

#### Scenario: No exit until the restart ends
- **WHEN** the condition of an overheated machine's "when" exit holds during the two phases
- **THEN** the machine takes that exit only when the restart ends

### Requirement: Overheating reports
The model SHALL report each overheating event, with the machine and the simulated time, to a listener it is given, once and when it happens.

#### Scenario: Events of a run
- **WHEN** a run ends in which machines overheated
- **THEN** the listener has heard of as many events for each machine as the machine's counter shows, in time order

## MODIFIED Requirements

### Requirement: Events at one instant
At one instant of simulated time the model SHALL first end the activities and the MOD-6 phases that are due, in process order, then apply cooling if it is due, and then repeat until nothing changes: package creation, the transfers E1 to E6 in that order, and the "when" exits in process order (PLAN.md I-11).

#### Scenario: Chain at one instant
- **WHEN** a finished activity makes a condition true, which enables a transfer, which enables another exit
- **THEN** all of them happen at the same simulated time

### Requirement: Simulated machine state
A simulated machine's state SHALL be OVERHEATED during the overheated and restart phases of MOD-6, and otherwise RUNNING during an activity and IDLE in a wait state (MOD-9, PLAN.md I-10).

#### Scenario: Activity and wait
- **WHEN** a machine is in an activity, and later in a wait state
- **THEN** its state is RUNNING, then IDLE

#### Scenario: After the restart
- **WHEN** the restart ends and the machine continues in an activity or in a wait state
- **THEN** its state is RUNNING or IDLE accordingly

### Requirement: Energy
A machine SHALL draw 120 W (ACTIVE_ENERGY_USAGE) during an activity and 24 W (IDLE_ENERGY_USAGE) in a wait state, except during MOD-6, when it SHALL draw 0 W while overheated and 60 W (RESTART_ENERGY_USAGE) while restarting. Its energy SHALL be the integral of that power over simulated time, in Wh, without accumulated rounding (MOD-7).

#### Scenario: One activity
- **WHEN** a machine spends 5.28 s of 300 s in an activity and waits the rest
- **THEN** its energy is (5.28 × 120 + 294.72 × 24) ÷ 3600 Wh

#### Scenario: Overheating
- **WHEN** a machine with speed multiplier 1.0 goes through both phases
- **THEN** it uses nothing in the first 30 s and 5 × 60 ÷ 3600 Wh in the next 5 s

### Requirement: Energy and machine results
The model SHALL give each machine's energy, the total, and the total divided by the generated packages; the total energy used within each simulated hour of the run and within each of its latest 300 simulated minutes (PLAN.md I-17), a final partial interval being one entry; and for each machine its processed packages (received by transfer, and for SortingLine01 by creation) and its overheating events.

#### Scenario: Series
- **WHEN** a run of 62.5 minutes has ended
- **THEN** there are 2 hourly entries and 63 minute entries, each hour's and minute's energy counted only in its own entry, and the hourly entries add up to the total energy

#### Scenario: Long run
- **WHEN** a run lasts more than 300 minutes
- **THEN** the minute series holds the latest 300 minutes

#### Scenario: Overheating counted
- **WHEN** a machine has overheated twice
- **THEN** its results show 2 overheating events

### Requirement: State for views
The model SHALL give at any time each machine's state, its Table 4.2 state name, the package it holds, its heat level, its overload (the heat level as a percentage of HEAT_THRESHOLD) and its overheating counter, and for each package its ID, colour, creation and completion time and its position along the path: 0 SortingLine01, 1 VacuumGripper02, 2 ConveyorBelt01, 3 VacuumGripper01 the first time, 4 MultiProcessing01, 5 VacuumGripper01 the second time, 6 HighBay01 (PLAN.md I-19).

#### Scenario: Second pass through VacuumGripper01
- **WHEN** VacuumGripper01 takes a package from MultiProcessing01
- **THEN** its position is 5

#### Scenario: Completed
- **WHEN** a package is completed
- **THEN** it is marked completed and no machine holds it

#### Scenario: Overload
- **WHEN** a machine's heat level is 7
- **THEN** its overload is 35 %

### Requirement: Acceptance values
The model SHALL produce the values of SRS acceptance criteria AC-2 to AC-6, with every mᵢ = 1.0 unless a criterion says otherwise, with package counts within ±max(1, 5 %), energies and times within ±5 % and overheating events within ±1 per machine.

#### Scenario: AC-2
- **WHEN** T = 5 and g = 5 and the run ends
- **THEN** expected 1, generated 1, completed 1, average lead time 173.28 s, total energy 16.88 Wh, energy per machine 2.14, 2.88, 2.10, 3.17, 2.88 and 3.71 Wh, processed packages 1, 1, 1, 2, 1 and 1, and no overheating

#### Scenario: AC-3
- **WHEN** T = 10 and g = 3 and the run ends
- **THEN** expected 4, generated 4, completed 3, total energy 39.78 Wh and no overheating

#### Scenario: AC-4
- **WHEN** T = 60 and g = 1.5 and the run ends
- **THEN** expected 40, generated 36, completed 33, packages per hour [36], real throughput 36.00 packages/h, real time per package 1.67 min, total energy 293.40 Wh, and 2 overheating events, both at VacuumGripper01

#### Scenario: AC-5
- **WHEN** T = 150 and g = 1.0 and the run ends
- **THEN** expected 150, generated 86, completed 83, packages per hour [36, 34, 16], total energy 731.10 Wh, and overheating events 0, 1, 1, 5, 1 and 1 in process order

#### Scenario: AC-6
- **WHEN** T = 1440, g = 2.5 and mᵢ = 2.0 for both VacuumGrippers and the run ends
- **THEN** expected 576, generated 576, completed 576, total energy 5578.14 Wh, and overheating events 0, 4, 4, 32, 4 and 4 in process order
