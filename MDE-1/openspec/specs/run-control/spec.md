# run-control Specification

## Purpose
Defines how a simulation run is started, paced against real time, stopped and stored: validation of the run parameters, rejection of invalid or concurrent starts, progress and live statistics while it runs, results after it ends, logging, and independence from the live twins.

## Requirements

### Requirement: Parameter ranges
A run SHALL only be started with parameters in the ranges of SRS Table 3.2: days 0 to 365, hours 0 to 23, minutes 0 to 59, a total duration T of at least 1 minute and at most 365 days, a speed multiplier s from 1 to 500, a package generation interval g from 1.0 to 5.0 minutes and each machine multiplier m from 0.5 to 2.0, with g and each m given in steps of 0.1.

#### Scenario: Defaults are valid
- **WHEN** a run is started with 0 days, 2 hours, 30 minutes, s = 2, g = 1.0 and all m = 1.0
- **THEN** the parameters are accepted

#### Scenario: Duration limits
- **WHEN** T is 0 minutes, and when T is 365 days plus 1 minute
- **THEN** both are rejected, while T = 1 minute and T = 365 days are accepted

#### Scenario: Out of range values
- **WHEN** hours is 24, minutes is 60, s is 0 or 501, g is 0.9, 5.1 or 1.25, or an m is 0.4, 2.1 or 1.05
- **THEN** the start is rejected and the message names the field and its allowed range

### Requirement: Rejected starts change nothing
A start that is rejected because its parameters are invalid, or because a run is already active, SHALL create no run and change no run state; the reason SHALL be written to the status message of the simulation service.

#### Scenario: Second start
- **WHEN** a run is active and a second run is started
- **THEN** the message says that a run is already active, no new run is stored and the active run continues

#### Scenario: Invalid parameters
- **WHEN** a run is started with an out-of-range value
- **THEN** no run is stored and the status message gives the reason

### Requirement: A started run is stored at once
When a run is accepted, it SHALL be stored with its parameters immediately, before it has advanced, the service SHALL show that a run is active together with its identifier and its total simulated seconds, and the status message SHALL be empty.

#### Scenario: Start
- **WHEN** a valid run is started
- **THEN** a running run with its parameters and six empty results exists, and the service shows the run active with its identifier

### Requirement: Pacing against real time
A run's simulated time SHALL start at 0 and advance at s times real time, up to T, and SHALL be computed from the elapsed real time so that the results do not depend on how often it is advanced.

#### Scenario: Simulated time
- **WHEN** s is 20 and 15 seconds of real time have passed
- **THEN** 5 minutes of simulated time have passed

#### Scenario: Cap at T
- **WHEN** more real time has passed than T needs
- **THEN** the simulated time does not exceed T

### Requirement: Results do not depend on speed
Runs with the same parameters and the same random seed SHALL give the same numbers of generated packages and the same total energy at any speed multiplier.

#### Scenario: Speed 10 against speed 500
- **WHEN** the parameters of AC-5 (T = 150 minutes, g = 1.0) are run at s = 10 and at s = 500
- **THEN** the generated packages and the total energy differ by at most 5 %

### Requirement: Progress and live statistics
While a run is active, the service SHALL show its elapsed and total simulated seconds and the live statistics (expected, generated and completed packages, overheating events, packages per colour, average lead time and real throughput), updated about every 250 ms of real time, once at the start and once at the end.

#### Scenario: Updates
- **WHEN** a run is active
- **THEN** the progress values are updated at most every 250 ms and the elapsed simulated seconds grow with time

### Requirement: End of a run
A run SHALL end when its simulated time reaches T or when it is stopped. At its end the engine SHALL be finished, the results SHALL be stored with the run together with its end time and its real duration, the service SHALL show no active run (active run identifier 0) and SHALL keep the identifier of the ended run as the last ended run.

#### Scenario: Completed run
- **WHEN** the simulated time reaches T
- **THEN** the run is stored with its results, not running, and the last ended run is this run

#### Scenario: Start after the end
- **WHEN** a new run is started after the previous one ended
- **THEN** it is accepted and gets a higher identifier

### Requirement: Stopping a run
Stopping the active run SHALL end it at once at the simulated time reached so far and store its results for that time, while the expected packages keep the configured T. Stopping when no run is active SHALL change nothing but the status message.

#### Scenario: Stopped after 15 seconds
- **WHEN** a run with the parameters of AC-3 and s = 20 is stopped after 15 seconds of real time
- **THEN** the run is not running, 2 packages were generated, 1 completed, the total energy is about 20.26 Wh within 5 %, and the expected packages are 4

#### Scenario: No active run
- **WHEN** a run is stopped while none is active
- **THEN** the status message says that no run is active and nothing else changes

### Requirement: Logging
The application SHALL log every run start with the run identifier and the parameters, every run end with the identifier, the reason (completed or stopped) and the generated packages, and every overheating event with the run identifier, the machine and the simulated time. A failure while storing the results SHALL be logged, and the run SHALL still be marked as not active.

#### Scenario: Log lines
- **WHEN** a run with overheating is started and runs to its end
- **THEN** the log contains a start line, an overheating line and an end line

### Requirement: Live twins are not touched
A run SHALL not change the live twins, the snapshots or the activity samples.

#### Scenario: Unchanged during a run
- **WHEN** a run is started, runs to its end and the live twins, snapshots and samples are compared before and after
- **THEN** they are equal

### Requirement: Runs survive a restart
A run started through the run control, with its parameters and six results, SHALL be readable after the application context is restarted on the same database.

#### Scenario: After a restart
- **WHEN** a run was controlled and ended and the application is restarted on the same database
- **THEN** the run, its parameters and its six results are read back
