# simulation-runs Specification

## Purpose

Defines how a user starts, watches and stops a run of the simulation through the API, and how a run's simulated time follows real time.

## Requirements

### Requirement: Starting a run
`POST /api/simulation/start` with the run parameters as JSON SHALL start a run and answer 201 with `{"runId": n}` once the run is stored (SIM-3). The body SHALL have `simulationDays`, `simulationHours`, `simulationMinutes`, `speedMultiplier`, `packageGenerationInterval` and `machinePowerMultipliers` with one entry for each of the six machines.

#### Scenario: Valid parameters
- **WHEN** a client posts the defaults of SRS Table 3.2
- **THEN** the answer is 201 with the new run's ID, and the run is active

#### Scenario: Body that is not JSON
- **WHEN** a client posts a body that is not a JSON object, or without the content type `application/json`
- **THEN** the answer is 400 or 415 with `{"message": "..."}`, and no run starts or is stored

### Requirement: Parameter ranges
A start SHALL be refused with 400 and a message naming the parameter unless: the three duration parts are whole numbers of at least 0 that together are 1 min to 365 days; s is a whole number from 1 to 500; g is from 1.0 to 5.0 and every m from 0.5 to 2.0, each with at most one decimal (SRS Table 3.2, PLAN.md I-12). Missing and unknown fields SHALL be refused too.

#### Scenario: Out of range
- **WHEN** a value is outside its range, has too many decimals, is not a number, or a field is missing or unknown
- **THEN** the answer is 400 with a message naming it, and no run starts or is stored

#### Scenario: Limits
- **WHEN** each value is at its smallest or largest allowed value, such as T = 525,600 min given as minutes alone
- **THEN** the run starts

### Requirement: One run at a time
At most one run SHALL be active. A start while a run is active, also one that arrives at the same moment as another start or while an ended run is being stored, SHALL be refused with 409 and a message, and SHALL store nothing (SIM-3).

#### Scenario: Second start
- **WHEN** a run is active and a client starts another
- **THEN** the answer is 409 with `{"message": "..."}` and the active run goes on

#### Scenario: Simultaneous starts
- **WHEN** several starts arrive at once while no run is active
- **THEN** exactly one is answered 201 and the others 409, and one run is stored

### Requirement: Simulated time
A run's simulated time SHALL start at 0 and advance at s times the real time since its start, measured by a clock that does not jump with the wall clock, and SHALL not fall behind over the run (SIM-5).

#### Scenario: Pace
- **WHEN** a run with s = 20 has been active for 15 s
- **THEN** its simulated time is 300 s, within a fraction of a second times s

### Requirement: End of a run
A run SHALL end when its simulated time reaches T, by itself, or when it is stopped (SIM-6). From the end on, no package is created or moved (MOD-10).

#### Scenario: Reaching T
- **WHEN** simulated time reaches T
- **THEN** the run ends without any request, with its simulated time at T

### Requirement: Stopping a run
`POST /api/simulation/stop` SHALL end the active run at the simulated time reached at that moment and answer 200 with `{"runId": n}` once the run is stored; what would happen exactly then does not (SIM-4). Without an active run it SHALL answer 409 with a message.

#### Scenario: Stopped after five simulated minutes
- **WHEN** a run with T = 10 min, g = 3, s = 20 and every m = 1 is stopped at exactly 5.00 min of simulated time
- **THEN** it is no longer running, 2 packages were generated, 1 completed, and the total energy is 20.26 Wh within 5 %

#### Scenario: Nothing to stop
- **WHEN** no run is active
- **THEN** the answer is 409 with `{"message": "..."}`

### Requirement: Progress of the active run
`GET /api/simulation` SHALL answer with `running`, `runId`, `parameters` as given at the start, `elapsedSimulatedSeconds`, `totalSimulatedSeconds`, `percentage`, `expectedPackages`, `generatedPackages`, `completedPackages` and `overheatingEvents`, at most 1 s old. `running` SHALL stay true until the ended run is stored. Without an active run, `running` is false and the rest null. It SHALL answer promptly also while a large run is being stored.

#### Scenario: While running
- **WHEN** a run is active
- **THEN** `running` is true and the figures describe it

#### Scenario: After the end
- **WHEN** the run has ended and been stored
- **THEN** `running` is false

### Requirement: Runs leave the line alone
A run SHALL neither read nor change a live twin, and ingestion SHALL go on during a run (ING-9).

#### Scenario: Messages during a run
- **WHEN** line messages arrive while a run is active, and the run ends
- **THEN** the live twins hold what the messages say, as they would without a run, and nothing else changed them

### Requirement: Results independent of speed
For equal parameters other than s with T of at least 120 min, generated packages and total energy at s = 10 and at s = 500 SHALL differ by at most 5 % (PER-3, AC-8).

#### Scenario: AC-8
- **WHEN** a run with T = 150 min, g = 1.0 and every m = 1 is made at s = 10 and at s = 500
- **THEN** their generated packages and total energy differ by at most 5 %

### Requirement: Shutdown during a run
An orderly shutdown of the backend SHALL end the active run as a stop would and store it before the database closes. After a crash the run keeps what was stored at its start, with no end time and no results, and no run is active after the restart (PLAN.md I-13).

#### Scenario: Orderly shutdown
- **WHEN** the backend is shut down while a run is active
- **THEN** after the next start the run is stored with its end time and results, and `running` is false

#### Scenario: Crash
- **WHEN** the backend dies while a run is active
- **THEN** after the next start the run has its parameters but no end time or results, and a new run can be started
