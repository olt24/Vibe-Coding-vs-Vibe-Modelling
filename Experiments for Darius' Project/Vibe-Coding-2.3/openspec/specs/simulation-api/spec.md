# simulation-api Specification

## Purpose
Defines the REST contract for starting simulation runs and reading them, including how requests are validated and what the responses contain.

## Requirements

### Requirement: Start request
`POST /api/simulations` SHALL accept a JSON object with the keys `simulationName`, `simulationSpeed`, `allMachines`, `machineKeys`, `errorChancePercent`, `nonRecoverableErrorChancePercent`, `maxRetriesPerPackage`, `errorRecoveryTimeSec`, `redPackagesCount`, `bluePackagesCount`, `packageOrder`, `randomSeed` and `verboseLog`, create the run, start it, and answer 201 with the run in state RUNNING. Unknown keys SHALL be ignored.

#### Scenario: Acceptance configuration
- **WHEN** a client posts a full run with 1 red, 1 blue, COLOR_SORTED and speed 100
- **THEN** the answer is 201 with state RUNNING, six slots, and the posted configuration

### Requirement: Request defaults
Keys missing from a start request SHALL take the defaults: speed 1, 2 retries, 1 red and 1 blue workpiece, COLOR_SORTED, and 0, false or empty for all other keys.

#### Scenario: Defaults
- **WHEN** a client posts only `simulationName` and `allMachines` true
- **THEN** the run has speed 1, 2 retries, 1 red and 1 blue workpiece, COLOR_SORTED, error chances 0 and recovery 0

### Requirement: Name, speed and machine validation
The backend SHALL refuse a request, answer HTTP 400 with `{"message": ...}` naming the problem, and create no run, if the name is blank or not text; if the speed is not an integer of at least 1; or if `allMachines` is false and `machineKeys` names no machine, an unknown slot key or a key twice. Any integer speed of at least 1 SHALL be accepted.

#### Scenario: Blank name
- **WHEN** a request has an empty or blank `simulationName`
- **THEN** the answer is 400 with a message about the name and the number of runs is unchanged

#### Scenario: Partial without machines
- **WHEN** `allMachines` is false and `machineKeys` is empty
- **THEN** the answer is 400 with a message that names the missing machines

#### Scenario: Unknown or repeated slot key
- **WHEN** `machineKeys` is "sortingLine,sortingLine" or "robotArm"
- **THEN** the answer is 400 naming the key

#### Scenario: Any integer speed
- **WHEN** the speed is 7, which is not one of the presets
- **THEN** the run is accepted

#### Scenario: Speed below 1
- **WHEN** the speed is 0
- **THEN** the answer is 400

### Requirement: Parameter validation
The backend SHALL refuse with HTTP 400 and a message, and create no run, if an error or non-recoverable chance is not an integer from 0 to 100; if retries, recovery, red or blue count is not a non-negative integer; if red plus blue is 0; if `packageOrder` is neither COLOR_SORTED nor RANDOM; or if the seed is not an integer from 0 to 2^31 − 1. Fractional numbers, wrong types and integers beyond 32 bits SHALL be refused.

#### Scenario: Chance and counts
- **WHEN** an error chance is 101, a count is -1, or red and blue are both 0
- **THEN** the answer is 400 and no run is created

#### Scenario: Types
- **WHEN** a number is given as text or with a fractional part
- **THEN** the answer is 400

### Requirement: Machine keys as sent
`machineKeys` SHALL be stored and returned exactly as sent. A full run SHALL ignore its value.

#### Scenario: Stored as sent
- **WHEN** a partial run is posted with `machineKeys` "highBay,sortingLine"
- **THEN** the run reports "highBay,sortingLine" while its slots are in line order

### Requirement: List runs
`GET /api/simulations` SHALL return every run, whatever its state, as a summary with simulationId, name, state, failureReason, fullSimulation, machineKeys, startTime, duration, totalConsumption, avgConsumption, countMachines and its simConfig, without its slots.

#### Scenario: All runs listed
- **WHEN** a running, a finished and a failed run exist
- **THEN** the list shows all three with their states

### Requirement: Read a run
`GET /api/simulations/{id}` SHALL return the run with its summary fields and its simMachines, each with simMachineId, slotKey, name (the slot machine name), currentState, running, its own simConfig with processName, its internal attributes and its result (or null if the slot has not started). Configuration chances SHALL be shown as 0 to 1 and the recovery time in ms. An unknown id SHALL give 404.

#### Scenario: Run details
- **WHEN** the finished acceptance run is read
- **THEN** it has state FINISHED, six slots with results using the names processedPackagesCount, errorCount, downtimeMs, simulatedDurationMs, realDurationMs, consumption, throughput and duration

#### Scenario: Unknown id
- **WHEN** a run id that does not exist is requested
- **THEN** the answer is 404

#### Scenario: Chances shown as fractions
- **WHEN** a run was posted with an error chance of 30 and recovery of 10 s
- **THEN** its simConfig has errorChance 0.3 and errorRecoveryTimeMs 10000

### Requirement: Live reads
Reading a run while it executes SHALL show its current progress, within 250 ms of real time, such as processed workpieces and the current state of each slot.

#### Scenario: Running run
- **WHEN** a long run is read twice a second apart
- **THEN** the second read shows more progress or a later slot state than the first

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
