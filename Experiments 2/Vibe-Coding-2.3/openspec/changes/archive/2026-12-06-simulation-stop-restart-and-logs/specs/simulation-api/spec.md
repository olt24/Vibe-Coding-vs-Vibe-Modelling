# Spec Delta

## ADDED Requirements

### Requirement: Stop endpoint
`POST /api/simulations/{id}/stop` SHALL stop a RUNNING run and answer 200 with the run, waiting up to 1 second for it to end. For a run that has ended it SHALL answer 409 with `{"message": ...}` and change nothing; for an unknown id it SHALL answer 404.

#### Scenario: Stop a running run
- **WHEN** a client posts to the stop endpoint of a running run
- **THEN** the answer is 200 and the run is FAILED with the reason "Stopped by user"

#### Scenario: Stop an ended run
- **WHEN** a client posts to the stop endpoint of a finished run
- **THEN** the answer is 409 with a message and the run is unchanged

#### Scenario: Unknown run
- **WHEN** the id does not exist
- **THEN** the answer is 404

### Requirement: Restart endpoint
`POST /api/simulations/{id}/restart` SHALL create and start a new run with the same name, parameters, machine keys as sent and seed as the given ended run, and answer 201 with the new run in state RUNNING. For a RUNNING run it SHALL answer 409; for an unknown id 404.

#### Scenario: Restart
- **WHEN** a client restarts a finished run
- **THEN** the answer is 201 with a new simulationId, the same name and configuration, and state RUNNING

#### Scenario: Restart of a running run
- **WHEN** a client restarts a RUNNING run
- **THEN** the answer is 409 and no run is created

### Requirement: Action log in run details
`GET /api/simulations/{id}` SHALL return, for each slot, its `actionLog` as an array of the lines of its log window. The list of runs and slots that have not logged anything SHALL NOT break: an empty log is an empty array.

#### Scenario: Details with logs
- **WHEN** a finished run is read
- **THEN** each slot that started has its action log lines, ending with its slot-ended line

#### Scenario: Window in the details
- **WHEN** a slot logged more than 400 lines
- **THEN** its `actionLog` has exactly 400 entries, the first being the "lines skipped" line

#### Scenario: Unstarted slot
- **WHEN** a slot has not started
- **THEN** its `actionLog` is an empty array
