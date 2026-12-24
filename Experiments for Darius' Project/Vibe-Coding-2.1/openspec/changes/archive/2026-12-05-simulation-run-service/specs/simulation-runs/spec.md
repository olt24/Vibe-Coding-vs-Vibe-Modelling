# Spec Delta

## Purpose

Defines how simulation runs are requested, executed against the simulation model, stored and read.

## ADDED Requirements

### Requirement: Creating a run
`POST /api/simulations` with the names of Table 3.3 (chances as integer percent, recovery in seconds) SHALL create a run in state RUNNING with its configuration, seed and slots, start it at once and answer with it. Seed 0 SHALL be replaced by a random integer from 1 to 2^31 − 1. Several runs MAY be active (SIM-3).

#### Scenario: Started
- **WHEN** a valid full run is requested
- **THEN** the response is HTTP 201 with a RUNNING run with six slots in line order and its identifier

#### Scenario: Drawn seed
- **WHEN** the seed is 0
- **THEN** the run's configuration holds a seed of at least 1

#### Scenario: Defaults
- **WHEN** a request gives only a name and `allMachines` true
- **THEN** speed 1, no errors, 2 retries, 10 s recovery, 1 red and 1 blue workpiece, `COLOR_SORTED` and a drawn seed are used

### Requirement: Validating a request
A request SHALL be refused with HTTP 400 and `{"message": ...}` naming the problem, creating no run, when it is not a JSON object, the name is missing or blank, a value has the wrong type, is negative or fractional, a chance exceeds 100, the speed is below 1, the order is unknown, there is no workpiece, or a partial run names no, an unknown or a repeated slot key (SIM-1, I-9). Unknown keys SHALL be ignored.

#### Scenario: Wrong type
- **WHEN** `redPackagesCount` is the string `"2"` or `1.5`
- **THEN** the response is 400 and no run exists

#### Scenario: Partial run without machines
- **WHEN** `allMachines` is false and `machineKeys` is empty
- **THEN** the response is 400 with a message about the machines

### Requirement: Slots of a run
A full run SHALL get all six slots in line order, a partial run the selected ones. `machineKeys` SHALL be stored as sent. Each slot SHALL have the slot machine name, its key, a configuration copy with its process name, the state INIT until it starts, and the internal attributes of Table 5.1.

#### Scenario: Partial run
- **WHEN** a partial run selects `highBay,sortingLine`
- **THEN** it has those two slots in line order and `machineKeys` reads `highBay,sortingLine`

### Requirement: Full runs are sequential
In a full run the slots SHALL work one after another in line order, each on the whole batch, and a permanent failure SHALL end the run at once so that later slots never start (MOD-2).

#### Scenario: AC-7
- **WHEN** a full run with 1 red workpiece and 100 % non-recoverable errors runs
- **THEN** it is FAILED with a reason of `sortingLine`, only that slot has a result (0 processed, 0 errors, 500 ms, 2 Wh, 0 pkg/h), the other five stay INIT, the total is 2 Wh and the machine count 1

### Requirement: Partial runs are parallel
In a partial run the selected slots SHALL work in parallel and independently. The run SHALL end when all have ended and, if any failed, be FAILED with the reason of the failure at the smallest model time, ties going to the earlier slot in line order (MOD-3, I-12).

#### Scenario: One slot fails
- **WHEN** one of two parallel slots fails permanently
- **THEN** the other finishes its batch and the run then fails with the failed slot's reason

### Requirement: Pacing
A slot SHALL take its plant time and downtime divided by the speed in real time, without accumulating delays (MOD-4). Plant durations and all results except real durations SHALL not depend on the speed (PER-3).

#### Scenario: AC-8 time
- **WHEN** AC-8 is run at speed 100
- **THEN** it takes about 0.3 s

#### Scenario: Two speeds
- **WHEN** the same configuration and seed run at two speeds
- **THEN** all results other than real durations are equal

#### Scenario: Fast runs
- **WHEN** a gripper slot processes 1,000 workpieces at speed 10,000
- **THEN** the run finishes in under 3 s (PER-4)

### Requirement: Run states
A run SHALL be RUNNING from its start, FINISHED when all slots processed all workpieces, or FAILED with a `failureReason` (MOD-8).

#### Scenario: While running
- **WHEN** a long full run is read shortly after its start
- **THEN** it is RUNNING with 6 machines, the first slot running with a result and the others INIT without one

### Requirement: Slot and run results
Only started slots SHALL have results: those of Table 4.3 with `realDurationMs`, and `duration` in whole seconds, at least 1 once the slot has ended. The run SHALL have `duration` in whole seconds, updated every second and at least 1 at the end, `totalConsumption`, `countMachines` (slots while running, then started slots) and `avgConsumption` rounded down.

#### Scenario: AC-5
- **WHEN** a full run of 1 red and 1 blue workpiece at speed 100 runs
- **THEN** it is FINISHED after about 1 s with the slot results of Table 7.2, total 144 Wh, average 24 Wh, 6 machines, a mean throughput of 548.6 pkg/h, no downtime, 12 processed workpieces and no errors

#### Scenario: AC-6
- **WHEN** a partial run of `sortingLine,highBay` with 2 red and 3 blue workpieces at speed 10 runs
- **THEN** it is FINISHED after about 6 s with the slot values of AC-6, total 120 Wh, average 60 Wh and mean throughput 579.6 pkg/h

### Requirement: Runs are stored and readable
Runs with configuration, slots and results SHALL be stored in the database and stay available; DTPS SHALL not delete them (DAT-1 to DAT-3). Each entity SHALL have a generated identifier. `GET /api/simulations` SHALL list all runs and `GET /api/simulations/{id}` one, with HTTP 404 for an unknown identifier.

#### Scenario: Read after the end
- **WHEN** a finished run is read
- **THEN** its configuration, slots and results are returned

#### Scenario: Unknown run
- **WHEN** an unknown identifier is read
- **THEN** the response is 404 with a message

### Requirement: Runs leave the line alone
A run SHALL never change a monitored machine or the global statistics (ING-7).

#### Scenario: After a run
- **WHEN** a run has finished
- **THEN** the monitored machines and statistics are unchanged

### Requirement: Large batches
A run SHALL be possible for any workpiece count whose order can be held in memory; a larger one SHALL be refused with HTTP 400 and no run.

#### Scenario: Many sorted workpieces
- **WHEN** a run of a hundred million sorted workpieces is requested
- **THEN** it is created without memory for each of them

#### Scenario: Too many
- **WHEN** a random order of about two thousand million workpieces is requested
- **THEN** the response is 400 and the backend keeps running
