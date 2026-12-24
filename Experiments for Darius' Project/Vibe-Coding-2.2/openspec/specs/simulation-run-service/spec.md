# simulation-run-service Specification

## Purpose
Defines how a simulation run is executed and stored: persistence in the database, full and partial runs, real-time pacing, speed independence, slot results and totals over time, agreement with the reference model, isolation from monitored machines, and robustness against internal errors.

## Requirements

### Requirement: Persistence of runs
A run, its configuration, its slots and their results SHALL be persisted in H2 with system-generated unique identifiers: a `Simulation`, one `SimConfig` of the run, one `SimMachine` per slot holding its own `SimConfig` copy (with the process name), and a `SimMachineResult` per started slot. Runs SHALL never be deleted, and reads SHALL see the persisted data.

#### Scenario: Rows of a run
- **WHEN** a full run has finished
- **THEN** the database holds one run row, one run configuration, six slot rows with six configuration copies and six result rows

### Requirement: Full runs
In a full run the six slots SHALL work one after another in line order, each over its own copy of the whole batch. A permanent failure SHALL end the run at once, so later slots never start, stay in INIT and have no result.

#### Scenario: Failure in the first slot
- **WHEN** the sorting line fails permanently
- **THEN** the run is FAILED and the other five slots stay in INIT without a result

### Requirement: Partial runs
In a partial run the selected slots SHALL work in parallel and independently. The run SHALL end when all have ended and, if any failed permanently, fail with the reason of the failure with the smallest model time (plant duration plus downtime), ties going to the earlier slot in line order. Several runs MAY be active at the same time.

#### Scenario: Two runs at once
- **WHEN** three runs are started one after another
- **THEN** at some moment at least two are RUNNING together, and all finish

### Requirement: Real-time pacing
A slot SHALL take plant time divided by the speed modifier of real time, downtime included, waiting for absolute deadlines (slot start plus model time divided by speed) so that delays do not accumulate. It SHALL not wait when less than 1 ms ahead, SHALL check for a stop before every transition and SHALL end only after its final deadline.

#### Scenario: Pacing
- **WHEN** a slot's pacer is asked to reach model time 500 ms at speed 10
- **THEN** it returns after about 50 ms

#### Scenario: Stop
- **WHEN** the run's stop latch is released during a wait
- **THEN** the wait ends at once and the pacer reports a stop

### Requirement: Speed independence and speed
Plant durations and all results except real durations SHALL NOT depend on the speed modifier. At speed 10,000 a gripper slot SHALL process 1,000 workpieces (7,000 s of plant time) in under 3 s of real time.

#### Scenario: Two speeds
- **WHEN** the same noisy configuration with the same seed is run at speeds 500 and 5000
- **THEN** every slot result except the real durations is equal

#### Scenario: Fast gripper
- **WHEN** a gripper slot processes 1,000 workpieces at speed 10,000
- **THEN** it finishes in under 3 s with a plant duration of 7,000,000 ms

### Requirement: Slot results over time
A slot SHALL be in INIT until it starts. Its `realDurationMs` SHALL be its wall-clock time and its `duration` whole seconds, at least 1, set when it finishes or fails permanently. While running, the persisted values SHALL be updated at least every 250 ms from the slot's current values.

#### Scenario: Mid-run view
- **WHEN** a full run is read shortly after its start
- **THEN** only the first slot has a result and is running, and the others show INIT

### Requirement: Run results
A run SHALL be RUNNING from its start, FINISHED when all its slots processed all workpieces, and FAILED after a permanent failure. Its `duration` SHALL be whole seconds since its start, updated while running and at least 1 at the end. `failureReason` SHALL be empty or "<slot machine name>: <message>".

#### Scenario: Duration
- **WHEN** a run ends within a second
- **THEN** its duration is 1

### Requirement: Run totals
`totalConsumption` SHALL be the sum of the started slots' consumption, `countMachines` the number of slots while the run is RUNNING and then the number of started slots, and `avgConsumption` the total divided by the machines, rounded down.

#### Scenario: AC-5
- **WHEN** a full run of 1 red and 1 blue workpiece in colour-sorted order at speed 100 has finished
- **THEN** it is FINISHED after about 1 s with 144 Wh total, 24 Wh average, 6 machines and the slot values of Table 7.2

#### Scenario: AC-6
- **WHEN** a partial run of sortingLine and highBay with 2 red and 3 blue workpieces runs at speed 10
- **THEN** it is FINISHED after about 6 s with 21,000 and 59,600 ms plant durations, 40 and 80 Wh, 120 Wh total, 60 Wh average and 2 machines

#### Scenario: AC-7
- **WHEN** a full run of 1 red workpiece has error chance 100 % and non-recoverable share 100 %
- **THEN** it is FAILED with a "sortingLine: ..." reason, only the sorting line has a result (0 processed, 500 ms, 2 Wh), the total is 2 Wh and 1 machine

#### Scenario: AC-8
- **WHEN** a partial run of the conveyor belt with 1 red workpiece, error chance 100 %, no non-recoverable errors, 2 retries and recovery 10 s runs at speed 100
- **THEN** it is FAILED with a "conveyorBelt: ..." recoverable reason, 3 errors, 30,000 ms downtime, 1,500 ms plant duration and 12 Wh after about 0.3 s

### Requirement: Agreement with the model
A threaded run SHALL give the same slot results (except real durations) and failure reason as the reference runner for the same configuration and seed.

#### Scenario: Seed 42
- **WHEN** a full and a partial run with seed 42, errors and RANDOM order are run
- **THEN** their results equal those of the reference runner

### Requirement: Monitored machines untouched
A run SHALL never change a monitored machine.

#### Scenario: Before and after
- **WHEN** a run has finished
- **THEN** the monitored machines are exactly as before the run

### Requirement: Robustness
An unexpected exception in a run SHALL end the run as FAILED with the reason "Internal error: <message>", be logged, and never leave the run RUNNING. Shutting the application down SHALL release all waiting runs.

#### Scenario: Exception
- **WHEN** a slot throws an unexpected exception
- **THEN** the run ends FAILED with an internal-error reason
