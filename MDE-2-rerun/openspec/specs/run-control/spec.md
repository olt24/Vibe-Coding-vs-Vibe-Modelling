# run-control Specification

## Purpose

Lets a user run the simulation of the line: start it with chosen parameters, follow it while it advances faster than real time, stop it, and find it stored.

## Requirements

### Requirement: Parameter ranges
A start request SHALL be rejected, with a message saying why, unless T = `simulationDays`·1440 + `simulationHours`·60 + `simulationMinutes` lies between 1 min and 365 days (days 0 to 365, hours 0 to 23, minutes 0 to 59), `speedMultiplier` between 1 and 500, `packageGenerationInterval` between 1.0 and 5.0 and every machine multiplier between 0.5 and 2.0, the last two with at most one decimal.

#### Scenario: Out of range
- **WHEN** a run is requested with a value outside these ranges
- **THEN** no run is stored or started and the status message names the value

#### Scenario: Limits
- **WHEN** a run is requested with values exactly at the limits
- **THEN** it starts

### Requirement: One active run
A start request SHALL start a run only if none is active; otherwise it SHALL be rejected with a message and change nothing else.

#### Scenario: Second start
- **WHEN** a start is requested while a run is active
- **THEN** no further run is stored, the active run continues and the status message says that a run is active

### Requirement: Starting a run
An accepted request SHALL at once store the run with its parameters, flag it and the application as running and begin simulating at simulated time 0.

#### Scenario: Run started
- **WHEN** a run is started
- **THEN** a stored run with these parameters exists and is flagged running, and the active run is announced with its ID and total duration

### Requirement: Speed
Simulated time SHALL advance at `speedMultiplier` times real time, and the outcome for equal parameters SHALL differ by at most 5 % in generated packages and total energy between s = 10 and s = 500 for T ≥ 120 min.

#### Scenario: Elapsed time
- **WHEN** a run with s = 20 has been active for 15 s
- **THEN** 5 min have been simulated

#### Scenario: Any speed (AC-8)
- **WHEN** the AC-5 parameters are run at s = 10 and at s = 500
- **THEN** generated packages and total energy differ by at most 5 %

### Requirement: Progress
While a run is active the application SHALL publish, at least every 300 ms of real time, elapsed and total simulated seconds, expected, generated and completed packages, overheating events, packages per colour, average lead time and real throughput.

#### Scenario: Following a run
- **WHEN** simulated time has advanced
- **THEN** the published progress shows the new values

### Requirement: End of a run
A run SHALL end when simulated time reaches T or when the user stops it. Its results, end time and real duration SHALL then be stored, it SHALL no longer be flagged as running, and the application SHALL announce the ID of the run that ended.

#### Scenario: Reaching T
- **WHEN** simulated time reaches T
- **THEN** the run ends and is stored with its results

#### Scenario: Stopped by the user (AC-7)
- **WHEN** the AC-3 parameters are run at s = 20 and stopped 15 s after the start
- **THEN** the run is no longer flagged as running and is stored with 2 generated and 1 completed package and 20.26 Wh (±5 %)

#### Scenario: Nothing to stop
- **WHEN** a stop is requested while no run is active
- **THEN** nothing changes but the status message

### Requirement: Interrupted runs
No run SHALL stay flagged as running without being simulated: a backend that shuts down ends the active run and stores its results, and after a crash the interrupted run is marked as ended at the next start.

#### Scenario: Restart during a run
- **WHEN** the backend is stopped while a run is active and started again
- **THEN** the run is stored as ended with its results and a new run can be started

#### Scenario: After a crash
- **WHEN** the backend starts and finds a run announced as active that it does not simulate
- **THEN** that run is no longer flagged as running and a new run can be started

### Requirement: Run log
The backend SHALL log every run start with ID and parameters, every run end with ID, reason and generated packages, and every overheating event with run ID, machine and simulated time.

#### Scenario: Reading the log
- **WHEN** a run with an overheating event is run to its end
- **THEN** the log holds its start, the event and its end

### Requirement: Live twins untouched
A simulation run SHALL not change any live twin.

#### Scenario: During a run
- **WHEN** a run is simulated
- **THEN** every value of the six live twins stays as it was
