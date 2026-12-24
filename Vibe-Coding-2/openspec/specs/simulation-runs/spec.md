# simulation-runs Specification

## Purpose

Lets a production analyst run the simulation model with chosen parameters at a chosen speed, stop it, and keep every run with its results in the database.

## Requirements

### Requirement: Run parameters
A run SHALL be started with a JSON object with `simulationDays`, `simulationHours`, `simulationMinutes`, `speedMultiplier`, `packageGenerationInterval` and `machinePowerMultipliers`, an object with one value for each of the six machines. Every field SHALL be required and no other SHALL be accepted. The values SHALL be those of SRS Table 3.2 read as in PLAN.md I-12.

#### Scenario: Accepted values
- **WHEN** the three duration parts are whole numbers of 0 or more whose total is 1 to 525,600 minutes, s is a whole number from 1 to 500, g is from 1.0 to 5.0 and each mᵢ from 0.5 to 2.0, both with at most one decimal
- **THEN** the run is started

#### Scenario: Duration parts beyond their units
- **WHEN** `simulationDays` is 0, `simulationHours` 0 and `simulationMinutes` 90
- **THEN** the duration is 90 minutes

#### Scenario: Value out of range
- **WHEN** any value is missing, of the wrong type, not whole where it must be, with more than one decimal, out of range, or a field or machine is unknown
- **THEN** the response is 400 with a message naming it, and no run is started

#### Scenario: Not JSON
- **WHEN** the body is not a JSON object, or is not sent as JSON
- **THEN** the response is 400 or 415 with a message, and no run is started

### Requirement: Starting a run
`POST /api/simulation/start` SHALL start a run and answer 201 with `{"runId": ...}` once the run is stored. At most one run SHALL be active; while one is, a start SHALL be refused with 409 and a message, also when several requests arrive at once (SIM-3).

#### Scenario: Concurrent starts
- **WHEN** several valid start requests arrive at the same time while no run is active
- **THEN** exactly one is answered 201 and the others 409

#### Scenario: Start while active
- **WHEN** a start is requested while a run is active, or is still being stored
- **THEN** the response is 409 with a message, and the active run goes on unchanged

### Requirement: Simulated time passes at s times real time
A run's simulated time SHALL start at 0 and advance at s times real time, measured by a clock that is never set back (SIM-5). The simulation SHALL be advanced at least every 100 ms, and the time of an advance SHALL be counted from the start of the run, so that delays do not add up.

#### Scenario: Elapsed time
- **WHEN** 15 s of real time have passed in a run with s = 20
- **THEN** its simulated time is 300 s

#### Scenario: Late advance
- **WHEN** an advance comes late
- **THEN** the next one brings the simulated time to s times the real time since the start

### Requirement: Ending a run
A run SHALL end when its simulated time reaches its duration, or when it is stopped (SIM-6). A stop SHALL first advance it to the simulated time reached then. Nothing due at the end time or later SHALL happen (MOD-10). A run SHALL be flagged as running until its end is stored.

#### Scenario: Reaching the duration
- **WHEN** the simulated time reaches the duration
- **THEN** the run ends by itself, is stored, and is no longer running

#### Scenario: Stopped at 5 minutes (AC-7)
- **WHEN** a run with T = 10, s = 20 and g = 3 is stopped at exactly 5.00 minutes of simulated time
- **THEN** it is not running, 2 packages were generated, 1 completed, and its total energy is 20.26 Wh within 5 %

### Requirement: Stopping a run
`POST /api/simulation/stop` SHALL stop the active run and answer 200 with `{"runId": ...}` once its end is stored (SIM-4). Without an active run it SHALL answer 409 with a message.

#### Scenario: Stop
- **WHEN** a stop is requested during a run
- **THEN** the response is 200 with the run's ID, and the run is no longer running

#### Scenario: Nothing to stop
- **WHEN** a stop is requested while no run is active
- **THEN** the response is 409 with a message

### Requirement: Run progress
`GET /api/simulation` SHALL give `running`, `runId`, `parameters` as given at the start, `elapsedSimulatedSeconds`, `totalSimulatedSeconds`, `percentDone`, `expectedPackages`, `generatedPackages`, `completedPackages`, `overheatingEvents` and `machines`. After a run has ended, it SHALL give that run's last values with `running` false; before the first run since the start of the backend, every field but `running` SHALL be null.

#### Scenario: During a run
- **WHEN** a client asks during a run
- **THEN** the values are those of the simulation at most 200 ms before

#### Scenario: Before any run
- **WHEN** no run has been started since the backend started
- **THEN** the response is 200 with `running` false and null for every other field

### Requirement: Runs are stored when they start
When a run starts, the backend SHALL store it with a name `Run <id>`, its start time, its parameters, and its parameter vector in the order g, SortingLine01, ConveyorBelt01, VacuumGripper01, VacuumGripper02, MultiProcessing01, HighBay01 (SRS OPT-3). A run that cannot be stored SHALL NOT start.

#### Scenario: Stored at start
- **WHEN** a run has started
- **THEN** the database holds it with those values and without end time or results

#### Scenario: Database fails at start
- **WHEN** the run cannot be written
- **THEN** the response is an error with a message, nothing of the run is stored, and no run is active

### Requirement: Run results are stored when a run ends
When a run ends, the backend SHALL store, all at once or not at all: its end time, its real duration in ms, the results SRS Table 5.1 stores (expected and generated packages, estimated and real throughput, estimated and real time per package, packages per hour, total energy and both energy series), the six machine results, and one record for each generated package with its ID, colour, creation time and completion time (PLAN.md I-15). Values computed when shown SHALL NOT be stored.

#### Scenario: Ended run
- **WHEN** a run has ended
- **THEN** the database holds those results, six machine results and as many package records as generated packages, and no column for completed packages, packages per colour, average lead time or energy per package

#### Scenario: Longest run
- **WHEN** a run of 365 days ends
- **THEN** it is stored with all its packages

#### Scenario: Database fails at the end
- **WHEN** the end cannot be written
- **THEN** nothing of the end is stored, the run stays flagged as running, and the backend tries again until it succeeds

### Requirement: Runs are kept
Run IDs SHALL be positive numbers that the database generates, increasing with creation (DAT-2). Stored runs SHALL survive restarts of the backend (DAT-1). FT-DT SHALL never delete a run: it SHALL offer no way to, and no statement of its code SHALL delete, drop or truncate (SIM-9). Every value SHALL reach the database as a bound parameter (SEC-2).

#### Scenario: After a restart
- **WHEN** the database is closed and opened again
- **THEN** every stored run is there with all its values, and a new run gets a higher ID

#### Scenario: No deletion
- **WHEN** the API is asked to delete a run or the simulation
- **THEN** nothing is deleted and the request is refused

### Requirement: Stopping the backend
When the backend stops in an orderly way, it SHALL end the active run like a stop by the user and store its results before the database closes. After a stop that was not orderly, such as a crash, the run SHALL keep what was stored at its start, without end time or results, and SHALL NOT be running (PLAN.md I-13).

#### Scenario: Orderly stop
- **WHEN** the backend is stopped while a run is active
- **THEN** after the next start the run is stored with end time and results

#### Scenario: Stopping the whole system
- **WHEN** the backend of the Compose system is stopped with `docker compose stop` during a run, also on a Docker installation with a short default stop timeout
- **THEN** the run is stored with end time and results

#### Scenario: Crash
- **WHEN** the backend ends without stopping in order during a run
- **THEN** after the next start no run is active, and the stored run has no end time and no results

### Requirement: Runs leave the live twins alone
A run SHALL never read or change a live twin, and ingestion SHALL go on during runs (ING-9).

#### Scenario: Messages during a run
- **WHEN** messages arrive while a run is active, and the run ends
- **THEN** every message is applied to the live twins, and nothing but messages has changed them

### Requirement: Results do not depend on the speed
The results of a run SHALL NOT depend on s beyond what PLAN.md PER-3 allows: for equal parameters with T of at least 120 minutes, generated packages and total energy at s = 10 and at s = 500 SHALL differ by at most 5 % (AC-8).

#### Scenario: AC-8
- **WHEN** the parameters of AC-5 are run once at s = 10 and once at s = 500
- **THEN** generated packages and total energy differ by at most 5 %

### Requirement: Simulated machines in the run progress
`machines` SHALL list the six simulated machines in process order, each with `machineName`, `state` (IDLE, RUNNING or OVERHEATED by MOD-9 and PLAN.md I-10), `stateName` (SRS Table 4.2), `heldPackage` (`{id, colour}`, or null), `heatLevel`, `overloadPercent` (the heat level as a percentage of HEAT_THRESHOLD, 20) and `overheatingCounter`. All values of one status SHALL be of the same simulated time.

#### Scenario: Start of a run
- **WHEN** a run has just started
- **THEN** the sorting line is RUNNING in state `Running` holding package 0, the other machines are IDLE and hold nothing, and every heat level, overload and counter is 0

#### Scenario: Heated machine
- **WHEN** a machine has a heat level of 7
- **THEN** its `overloadPercent` is 35

#### Scenario: Overheated machine
- **WHEN** a machine is overheated or restarting
- **THEN** its `state` is OVERHEATED, its `stateName` is the state the receipt put it in, and its counter includes this event

#### Scenario: Packages in the line
- **WHEN** a status is read during a run
- **THEN** the held packages are exactly the generated packages that are not completed, each at one machine
