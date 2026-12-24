# simulation-runs Specification

## Purpose

Defines how simulation runs are requested, executed against the simulation model, stored and read.

## Requirements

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
A run SHALL be RUNNING from its start, FINISHED when all slots processed all workpieces, or FAILED with a `failureReason` after a permanent failure or a stop (MOD-8).

#### Scenario: While running
- **WHEN** a long full run is read shortly after its start
- **THEN** it is RUNNING with 6 machines, the first slot running with a result and the others INIT without one

#### Scenario: Stopped
- **WHEN** a run is stopped
- **THEN** it is FAILED with the reason `Stopped by user`

### Requirement: Slot and run results
Only started slots SHALL have results: those of Table 4.3 with `realDurationMs`, and `duration` in whole seconds, at least 1 once the slot finished or failed and 0 if stopped. The run SHALL have `duration` in whole seconds, updated every second and at least 1 at the end, `totalConsumption`, `countMachines` (slots while running, then started slots) and `avgConsumption` rounded down.

#### Scenario: AC-5
- **WHEN** a full run of 1 red and 1 blue workpiece at speed 100 runs
- **THEN** it is FINISHED after about 1 s with the slot results of Table 7.2, total 144 Wh, average 24 Wh, 6 machines, a mean throughput of 548.6 pkg/h, no downtime, 12 processed workpieces and no errors

#### Scenario: AC-6
- **WHEN** a partial run of `sortingLine,highBay` with 2 red and 3 blue workpieces at speed 10 runs
- **THEN** it is FINISHED after about 6 s with the slot values of AC-6, total 120 Wh, average 60 Wh and mean throughput 579.6 pkg/h

#### Scenario: Stopped slot
- **WHEN** a run is stopped after 5 s
- **THEN** its stopped slot has duration 0 and the real duration reached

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

### Requirement: Stopping a run
`POST /api/simulations/{id}/stop` SHALL end every running slot of a RUNNING run within 1 s at any speed, also during recovery waits, and answer with the ended run. Each stopped slot SHALL be in ERROR and keep the results reached. In a full run later slots SHALL NOT start (MOD-7). The stop line goes to the running slot latest in line order, or between two slots of a full run to the last started one (I-13).

#### Scenario: AC-10
- **WHEN** a full run of 50 red and 50 blue workpieces at speed 1 is stopped after 5 s
- **THEN** within 1 s it is FAILED with `Stopped by user`, the sorting line is in ERROR with duration 0 and that text as its last line, and the other slots are INIT

#### Scenario: Stop during recovery
- **WHEN** a run waiting for a long recovery is stopped
- **THEN** it ends within 1 s

#### Scenario: A slot had already failed
- **WHEN** a partial run in which one slot has failed is stopped
- **THEN** its reason is `Stopped by user`

### Requirement: Only running runs can be stopped
Stopping a run that is not RUNNING SHALL change nothing and be answered with HTTP 409 and `{"message": ...}`; an unknown identifier with 404.

#### Scenario: Ended run
- **WHEN** a finished run is stopped
- **THEN** the response is 409 and the run is unchanged

### Requirement: Restarting a run
`POST /api/simulations/{id}/restart` SHALL create and start a new run with the name, parameters, slots and seed of an ended run, answer 201 with it and keep the old run (SIM-6). A RUNNING run SHALL be answered with 409, an unknown identifier with 404.

#### Scenario: AC-9
- **WHEN** two full runs with seed 42, 5 red and 5 blue workpieces in random order, 30 % errors, 10 % non-recoverable, 2 retries and 1 s recovery, and a restart of one, have ended
- **THEN** all three have the same state, reason and per slot the same processed workpieces, errors, downtime, plant duration and consumption

#### Scenario: Running run
- **WHEN** a RUNNING run is restarted
- **THEN** the response is 409 and no run is created

### Requirement: Progress is pushed
A `simulation` message SHALL be sent over `/ws` when a run starts, about every 250 ms while it runs and when it ends. Its data SHALL be the run with its slots and results, without action logs.

#### Scenario: Start and end
- **WHEN** a client is connected while a run starts and ends
- **THEN** it receives the run RUNNING first and ended last

### Requirement: Log windows are pushed
While a slot has new lines, a `simulationLog` message with `simulationId`, `slotKey` and its whole `actionLog` window SHALL be sent every second, and once more when the slot ends, so lines never wait more than 5 s (PER-5).

#### Scenario: Slot end
- **WHEN** a slot ends
- **THEN** the last window sent for it equals its stored log

### Requirement: Unexpected failure of a slot
If a slot fails for an unforeseen reason, it SHALL end as a permanent failure with the reason `<slot machine name>: Internal error`: in ERROR, keeping the results reached, with its fatal and end lines logged. The backend and other runs SHALL carry on.

#### Scenario: Failure in the middle of a batch
- **WHEN** a slot fails unexpectedly after one workpiece
- **THEN** it is in ERROR, its log ends with `Fatal error: Internal error` and `Slot ended: 1/3 workpieces`, and its result counts one workpiece
