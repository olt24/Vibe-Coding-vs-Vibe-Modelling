# run-control Specification

## Purpose
Controls simulation runs: starting with validated parameters, advancing at the chosen speed, stopping, ending with stored results, and reporting status and progress to the UI.

## Requirements

### Requirement: Parameter validation
Starting a run SHALL accept only these values: days 0 to 365, hours 0 to 23, minutes 0 to 59 with a total duration T = days × 1440 + hours × 60 + minutes between 1 minute and 365 days; speed multiplier s an integer from 1 to 500; package generation interval g from 1.0 to 5.0 with one decimal; each of the six machine multipliers m from 0.5 to 2.0 with one decimal. Invalid input SHALL be rejected without any change and with the reason in the status message.

#### Scenario: Out of range
- **WHEN** a start is requested with s = 501, g = 5.5, a multiplier of 2.1 or a total duration of 0
- **THEN** it is rejected, no run is stored, nothing becomes active and the status message names the problem

#### Scenario: Too many decimals
- **WHEN** a start is requested with g = 1.25
- **THEN** it is rejected

### Requirement: Single active run
While a run is active a further start SHALL be rejected with a message, without any change to the active run or to the stored runs.

#### Scenario: Second start
- **WHEN** a run is active and another start is requested
- **THEN** no new run is stored, the active run continues and the status message says a run is active

### Requirement: Starting a run
A valid start SHALL store the run with its parameters at once, set the run active with its id, clear the status message and begin advancing the simulation.

#### Scenario: Stored at start
- **WHEN** a valid start is requested
- **THEN** a run with its parameters and six empty machine results exists immediately, is flagged as running, and the active run id is its id

### Requirement: Pacing
An active run SHALL start at simulated time 0 and advance at s times real time, checked every 50 ms real time. The final result SHALL not depend on the speed.

#### Scenario: Speed
- **WHEN** a run with s = 20 has been active for 15 seconds of real time
- **THEN** 300 seconds of simulated time have elapsed

#### Scenario: Same result at different speeds
- **WHEN** the same parameters and seed are run at s = 10 and at s = 500
- **THEN** generated packages and total energy differ by less than 5 %

### Requirement: Progress reporting
While a run is active its status SHALL be updated about every 250 ms real time with elapsed and total simulated seconds, expected, generated and completed packages, overheating events, packages per colour, average lead time and real throughput so far.

#### Scenario: Progress
- **WHEN** a run is active
- **THEN** the elapsed simulated seconds grow and never exceed the total

### Requirement: Stopping a run
Stopping an active run SHALL end it at the simulated time reached, store the results for that elapsed time with the configured duration unchanged, and set the run inactive. Stopping when no run is active SHALL change nothing.

#### Scenario: Stopped early
- **WHEN** a run with T = 10 minutes, g = 3 and s = 20 is stopped after 15 seconds of real time
- **THEN** it is no longer active, 2 packages were generated, 1 completed, and the stored total energy is 20.26 Wh within 5 %

### Requirement: Ending a run
When the simulated time reaches T the run SHALL end: the engine is finished, the results are stored with the real duration and end time, the run is flagged as not running, the status shows no active run and the id of the last ended run is that run.

#### Scenario: Completed
- **WHEN** a run reaches T
- **THEN** the stored run has its results, an end time and a real duration, and the last ended run id equals its id

### Requirement: Logging
The system SHALL log every run start (id and parameters), every run end (id, reason completed or stopped, generated packages) and every overheating event (run id, machine, simulated time).

#### Scenario: Log lines
- **WHEN** a run with overheating completes
- **THEN** the log contains its start, each overheating event and its end

### Requirement: Live twins are untouched
A simulation run SHALL NOT change the live twins or their snapshots.

#### Scenario: Live values
- **WHEN** a run is started, advanced and ended
- **THEN** the values of all live twins are the same as before

### Requirement: Clean state after a restart
When the backend starts, the status SHALL show no active run, even if a run was active when it last stopped; stored runs are kept.

#### Scenario: Crash recovery
- **WHEN** the backend starts after an interrupted run
- **THEN** the status shows no active run and the interrupted run still exists
