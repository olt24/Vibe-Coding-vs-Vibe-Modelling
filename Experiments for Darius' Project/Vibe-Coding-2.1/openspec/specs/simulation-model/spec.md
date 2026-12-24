# simulation-model Specification

## Purpose

Defines how a simulated machine slot of the production line processes a batch of workpieces, including timing, energy, errors and results. Durations, colour effects and energy figures are modelling choices, not measurements (AS-2).

## Requirements

### Requirement: Run parameters
The model SHALL take the error chance and non-recoverable share (0 to 100 %), retries per workpiece, recovery time, red and blue workpiece counts (at least one in total), order `COLOR_SORTED` or `RANDOM` and a seed, and SHALL reject values outside these ranges.

#### Scenario: Invalid parameters
- **WHEN** a chance is above 100, a number is negative or there is no workpiece
- **THEN** the parameters are rejected

### Requirement: Workpiece batch
Workpieces SHALL be numbered from 1, the red ones first, then the blue ones, and shuffled with the seed only for `RANDOM`, each keeping its number and colour. Every slot SHALL get the same order in its own copy (MOD-1).

#### Scenario: Sorted
- **WHEN** 2 red and 3 blue workpieces are ordered `COLOR_SORTED`
- **THEN** they are 1 and 2 red, then 3, 4 and 5 blue

#### Scenario: Random
- **WHEN** the order is `RANDOM` and two batches use the same seed
- **THEN** both have the same shuffled order

### Requirement: Slot processes
The six slots `sortingLine`, `vacuumGripper-1`, `conveyorBelt`, `vacuumGripper-2`, `multiProcessing` and `highBay` SHALL run the processes of Table 4.1 with their transitions and durations, with slot machine names `sortingLine`, `vacuumGripper` (both grippers), `conveyorBelt`, `multiProcessing` and `highBay`.

#### Scenario: Cycles
- **WHEN** the processes are compared with Table 4.1
- **THEN** the cycles are 4,000, 7,000, 4,000, 7,000, 12,000 and 10,000 ms (44,000 in total) in 4, 6, 3, 6, 9 and 8 transitions

### Requirement: Internal attributes
The grippers, the multi-processing station and the high bay SHALL keep the internal attributes of Table 5.1 and change them by the effects and resets of Table 4.1, only when a transition succeeds. `storedItems` SHALL start at 0 in each run.

#### Scenario: Stored workpieces
- **WHEN** a high bay processes 3 workpieces without errors
- **THEN** `storedItems` is 3, the crane is at HOME and nothing is on the cantilever

#### Scenario: Failed transition
- **WHEN** a transition fails
- **THEN** its effect is not applied

### Requirement: Extra time
A successful transition SHALL take additionally: 500 ms for the first transition of a workpiece whose colour differs from the sorting line's current tool colour (none at the start of the slot), after which the tool has that colour; 500 ms on every multiProcessing transition of a red workpiece; 400 ms on every highBay transition of a blue one. Failed transitions take no extra time.

#### Scenario: Retried workpiece
- **WHEN** a sorting line workpiece fails after its first transition and restarts
- **THEN** no second tool swap time is added

#### Scenario: Failed first transition
- **WHEN** the first transition of the first workpiece fails
- **THEN** it takes 500 ms without a tool swap

### Requirement: Transitions
A slot SHALL process its workpieces one at a time through its transitions in order. Each executed transition SHALL take its duration plus extra time, consume 2 Wh and fail with the error chance; without an error the slot SHALL enter the transition's state (MOD-4).

#### Scenario: AC-5 slot values
- **WHEN** each slot processes 1 red and 1 blue workpiece in sorted order without errors
- **THEN** the plant durations are 9,000, 14,000, 8,000, 14,000, 28,500 and 23,200 ms and the consumptions 16, 24, 12, 24, 36 and 32 Wh

### Requirement: Errors and recovery
An error SHALL be non-recoverable with its configured share and recoverable otherwise, with a message of its group in Table 4.2. A recoverable error SHALL set ERROR, count, and add the recovery time as downtime; the workpiece then restarts at the first transition, unless it had more recoverable errors than the retries allow. A non-recoverable error SHALL be permanent at once and SHALL NOT count (MOD-5).

#### Scenario: Retries exhausted
- **WHEN** a conveyor belt processes 1 workpiece with error chance 100 %, no non-recoverable share, 2 retries and 10 s recovery (AC-8)
- **THEN** it fails with 3 errors, 30,000 ms downtime, 1,500 ms plant duration, 12 Wh, nothing processed and a recoverable message

#### Scenario: Non-recoverable
- **WHEN** a sorting line processes 1 workpiece with error chance 100 % and non-recoverable share 100 % (AC-7)
- **THEN** it fails with 0 errors, 500 ms plant duration, 2 Wh and a non-recoverable message

### Requirement: Permanent failure
A permanent failure SHALL leave the slot in ERROR, end it and give the reason `<slot machine name>: <message>` (MOD-6).

#### Scenario: Reason
- **WHEN** the second vacuum gripper fails permanently for lack of power
- **THEN** the reason is `vacuumGripper: Not enough power`

### Requirement: Slot results
A slot SHALL report processed workpieces, recoverable errors, downtime, plant duration (durations and extra times of executed transitions, without downtime), consumption as 2 Wh per executed transition plus 0.2 Wh per second of downtime rounded to whole Wh, and throughput as processed workpieces per hour of plant duration plus downtime, 0 if none (Table 4.3).

#### Scenario: AC-6 slot values
- **WHEN** the sorting line and the high bay each process 2 red and 3 blue workpieces in sorted order without errors
- **THEN** they report 21,000 ms, 40 Wh, 857.1 pkg/h and 59,600 ms, 80 Wh, 302.0 pkg/h

### Requirement: Reproducible runs
All random draws, for the order and the error rolls, SHALL derive from the seed, each slot with its own sequence, so equal parameters give equal results regardless of timing (SIM-11).

#### Scenario: Equal seeds
- **WHEN** a slot processes a `RANDOM` batch with errors twice with the same seed
- **THEN** all results, the final state and the reason are equal

### Requirement: Waiting and stopping
The slot SHALL take every wait through a replaceable pacer and SHALL end when the pacer reports a stop: it enters ERROR and keeps the results reached by completed transitions and recoveries.

#### Scenario: Stop
- **WHEN** a stop is reported during the third transition
- **THEN** the slot ends as stopped, in ERROR, with the results of two transitions
