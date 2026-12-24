# run-lifecycle Specification

## Purpose

Defines how a simulation run is started, advanced in real time, followed, stopped and ended, and the HTTP API for it.

## Requirements

### Requirement: Starting a run
`POST /api/simulation/start` with parameters as a JSON body SHALL start a run and answer 201 with `{"runId": ...}`. At most one run MUST be active: while one is, the request SHALL be answered 409 with a message, also when several requests arrive at once. A body not sent as `application/json` MUST be refused with 415. (SIM-3)

#### Scenario: Start
- **WHEN** valid parameters are posted while no run is active
- **THEN** the answer is 201 with the new run's ID, and that run is active

#### Scenario: Second start
- **WHEN** valid parameters are posted while a run is active
- **THEN** the answer is 409 with a message, and the active run goes on unchanged

#### Scenario: Starts at the same moment
- **WHEN** several valid start requests arrive at once while no run is active
- **THEN** exactly one is answered 201, all others 409, and one run is stored

#### Scenario: Other content type
- **WHEN** the body is sent as `text/plain`, as a form on another site would send it
- **THEN** the answer is 415 and no run starts

### Requirement: Parameter format and ranges
The body SHALL be a JSON object with exactly `simulationDays`, `simulationHours`, `simulationMinutes`, `speedMultiplier`, `packageGenerationInterval` and `machinePowerMultipliers`, the last with exactly the six machine names. Any other body, or a value outside Table 3.2 as read by I-12, MUST be answered 400 with a message naming the problem, and starts and stores nothing. (SIM-3, I-12)

#### Scenario: Limits
- **WHEN** T is 1 or 525,600 minutes in total, s is 1 or 500, g is 1.0 or 5.0 and each multiplier is 0.5 or 2.0
- **THEN** the run starts

#### Scenario: Out of range
- **WHEN** T is 0 or 525,601 minutes in total, a part of T is negative, s is 0 or 501, g is 0.9 or 5.1, or a multiplier is 0.4 or 2.1
- **THEN** the answer is 400 and its message names the parameter

#### Scenario: Not the right kind of number
- **WHEN** a part of T or s is not a whole number, g or a multiplier has more than one decimal, or a value is not a number
- **THEN** the answer is 400 and its message names the parameter

#### Scenario: Wrong shape
- **WHEN** the body is not a JSON object, lacks a field or a machine, has an unknown field or machine, names one twice, or is over-long
- **THEN** the answer is 400 with a message

### Requirement: Simulated time
A run's simulated time SHALL start at 0 and advance at s times real time, however the host schedules the backend, so that delays do not add up. The run SHALL end by itself when simulated time reaches T. (SIM-5, SIM-6)

#### Scenario: Pace
- **WHEN** 15 s of real time have passed in a run with s = 20
- **THEN** its simulated time is 300 s

#### Scenario: Reaching T
- **WHEN** the real time passes T ÷ s
- **THEN** the run ends at simulated time T without a request

### Requirement: Stopping a run
`POST /api/simulation/stop` SHALL advance the active run to its current simulated time, end it there and answer 200 with `{"runId": ...}` once its results are stored. Without an active run it MUST answer 409 with a message. (SIM-4, SIM-6, MOD-10)

#### Scenario: AC-7
- **WHEN** a run with T = 10 min, s = 20 and g = 3 is stopped at simulated time 5.00 min
- **THEN** it is no longer flagged as running, 2 packages were generated and 1 completed, and its stored total energy is 20.26 Wh within 5 %

#### Scenario: Nothing to stop
- **WHEN** stop is requested while no run is active
- **THEN** the answer is 409 with a message

### Requirement: Run status
`GET /api/simulation` SHALL answer with `running`, `runId`, `parameters`, `elapsedSimulatedSeconds`, `totalSimulatedSeconds`, `percentageDone`, `expectedPackages`, `generatedPackages`, `completedPackages`, `overheatingEvents` and `machines`. It tells of the active run, else of the run that ended last since the backend started, else all but `running` are null. It MUST answer while a run's results are being stored. (SIM-6, MON-2, MON-3)

#### Scenario: During a run
- **WHEN** the status is read during a run
- **THEN** `running` is true and the values are those of the run now, at most 200 ms old

#### Scenario: After a run
- **WHEN** the status is read after a run has ended
- **THEN** `running` is false and the values are those at its end

#### Scenario: No run yet
- **WHEN** no run has been started since the backend started
- **THEN** `running` is false and every other value is null

#### Scenario: Simulated machines
- **WHEN** the status of a run is read
- **THEN** `machines` lists the six machines in process order, each with `machineName`, `state`, `stateName` of SRS Table 4.2, `heldPackage` as `{"id", "colour"}` or null, `heatLevel`, `overloadPercentage` and `overheatingCounter`

### Requirement: Running flag
A run SHALL be flagged as running from its start until its end results are stored, and not longer. If they cannot be stored, it MUST stay flagged, so that no other run starts, and storing SHALL be tried again until it succeeds. (SIM-6, SIM-9)

#### Scenario: Storing fails
- **WHEN** storing the results of an ended run fails
- **THEN** the failure is logged, the run is still flagged as running, a start is answered 409, and the run is stored and unflagged once the database works again

### Requirement: Results independent of speed
For equal parameters and random draws, a run's results SHALL NOT depend on s or on when the backend advances it. In any case, generated packages and total energy at s = 10 and at s = 500 with the parameters of AC-5 MUST differ by at most 5 %. (PER-3, AC-8)

#### Scenario: AC-8
- **WHEN** a run with the parameters of AC-5 is made once at s = 10 and once at s = 500
- **THEN** the generated packages and the total energy differ by at most 5 %

### Requirement: Runs leave the live line alone
A run MUST NOT read or change a live twin. Ingestion SHALL go on during a run. (ING-9)

#### Scenario: Run during ingestion
- **WHEN** messages are processed while a run is active
- **THEN** they change the live twins as without a run, and the run changes no live twin

### Requirement: Shutdown during a run
An orderly shutdown of the backend SHALL end an active run as a stop would and store its results before the database closes, and MUST start no run once it has begun. After a crash the run keeps what was stored at its start and is not flagged as running. (I-13)

#### Scenario: Orderly shutdown
- **WHEN** the backend is shut down while a run is active
- **THEN** after the next start the run is stored with an end time and results, and no run is active

#### Scenario: Crash
- **WHEN** the backend ends without shutting down while a run is active
- **THEN** after the next start the run has its parameters but no end time or results, and no run is active
