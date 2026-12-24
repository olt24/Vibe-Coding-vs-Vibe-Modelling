# simulation-control Specification

## Purpose
Defines stopping a running simulation run within a second (with its log line and reason) and restarting an ended run with the same parameters and seed.

## Requirements

### Requirement: Stop a run
`POST /api/simulations/{id}/stop` SHALL stop a RUNNING run. Every running slot SHALL end within 1 second real time at any speed, also during an error recovery wait. Each stopped slot SHALL enter ERROR and keep the results reached, with `duration` 0. The run SHALL become FAILED with the failure reason "Stopped by user", also when another slot of a partial run had failed before. In a full run slots that have not started SHALL never start and stay in INIT without a result.

#### Scenario: Stop after five seconds
- **WHEN** a full run at speed 1 is stopped after 5 seconds
- **THEN** within 1 second the run is FAILED "Stopped by user", the sorting line is in ERROR with `duration` 0, and the other five slots are in INIT without a result

#### Scenario: Stop during a recovery wait
- **WHEN** a slot waits 60 seconds of recovery time and the run is stopped
- **THEN** the run is FAILED within 1 second

### Requirement: Stop log line
The stop SHALL be logged exactly once in the whole run, as the last line of the slot that was still running and is latest in line order, after that slot's own "Slot ended" line. Other stopped slots log only their "Slot ended" line.

#### Scenario: Parallel slots stopped
- **WHEN** a partial run of multiProcessing and highBay is stopped while both run
- **THEN** both logs end with a "Slot ended" line, and only the highBay log has the further last line "Stopped by user"

### Requirement: Stop only running runs
Stopping an unknown run SHALL answer 404, and stopping a run that has ended SHALL answer 409 with a message and change nothing.

#### Scenario: Stop a finished run
- **WHEN** a finished run is stopped
- **THEN** the answer is 409 and the run stays FINISHED

### Requirement: Restart a run
`POST /api/simulations/{id}/restart` SHALL start a new run with the same name, mode, machine keys as sent, parameters and actual seed as an ended run, answering 201 with the new run's details, and SHALL keep the old run. A RUNNING run SHALL answer 409 and an unknown id 404.

#### Scenario: Equal results
- **WHEN** two runs with seed 42 and error chances run, and one is restarted
- **THEN** all three agree in state, failure reason and per-slot processed count, errors, downtime, plant duration and consumption

#### Scenario: Restart a running run
- **WHEN** a running run is restarted
- **THEN** the answer is 409 and no run is created
