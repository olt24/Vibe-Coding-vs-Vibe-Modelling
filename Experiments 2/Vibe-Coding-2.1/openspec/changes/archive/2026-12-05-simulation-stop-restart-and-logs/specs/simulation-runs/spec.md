# Spec Delta

## ADDED Requirements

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

## MODIFIED Requirements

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
