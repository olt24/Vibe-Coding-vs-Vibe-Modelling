# simulation-api Specification

## Purpose
Defines the REST interface for simulation runs: the JSON request format and its strict validation, full and partial run modes, seed handling, creating and reading runs (POST and GET under /api/simulations), and the summary and slot JSON shapes.

## Requirements

### Requirement: Run request format
`POST /api/simulations` SHALL take a JSON object with the keys of Table 3.3: `simulationName`, `simulationSpeed`, `allMachines`, `machineKeys`, `errorChancePercent`, `nonRecoverableErrorChancePercent`, `maxRetriesPerPackage`, `errorRecoveryTimeSec`, `redPackagesCount`, `bluePackagesCount`, `packageOrder`, `randomSeed` and `verboseLog`. Unknown keys SHALL be ignored. Missing keys SHALL default to 2 retries, 1 red and 1 blue workpiece and COLOR_SORTED, and all other keys to 0, false or empty.

#### Scenario: Defaults
- **WHEN** only `simulationName`, `simulationSpeed` and `allMachines` true are sent
- **THEN** the run has 2 retries, 1 red and 1 blue workpiece, COLOR_SORTED, no errors, recovery time 0 and a random seed

### Requirement: Validation
A request SHALL be refused with HTTP 400 and a message naming the problem, creating no run, if the body is not a JSON object, the name is blank, `simulationSpeed` is not an integer of at least 1, a chance is not an integer from 0 to 100, retries or recovery time are negative, a workpiece count is negative or both are 0, `packageOrder` is not COLOR_SORTED or RANDOM, `randomSeed` is not an integer from 0 to 2^31 - 1, or a value has the wrong JSON type or does not fit a 32-bit integer.

#### Scenario: Blank name
- **WHEN** the name is "   "
- **THEN** the response is 400 with a message naming `simulationName` and no run is created

#### Scenario: Any speed of at least 1
- **WHEN** the speed is 7
- **THEN** the run is accepted

### Requirement: Mode and machines
A run SHALL be a full run when `allMachines` is true, ignoring `machineKeys`. Otherwise `machineKeys` SHALL be a comma-separated list of at least one slot key from sortingLine, vacuumGripper-1, conveyorBelt, vacuumGripper-2, multiProcessing and highBay, none repeated, else the request SHALL be refused. `machineKeys` SHALL be stored exactly as sent.

#### Scenario: Unknown key
- **WHEN** a partial run names the slot `punching`
- **THEN** the response is 400 naming `machineKeys`

#### Scenario: Stored as sent
- **WHEN** a partial run sends " highBay, sortingLine "
- **THEN** the run's `machineKeys` is " highBay, sortingLine " and both slots run

### Requirement: Seed
A seed of 0 SHALL be replaced by a new random integer from 1 to 2^31 - 1; another seed SHALL be kept. The seed SHALL be stored in the run's configuration and in every slot's copy.

#### Scenario: Drawn seed
- **WHEN** a run is created with seed 0
- **THEN** its configuration holds a seed between 1 and 2147483647

### Requirement: Create and read runs
A valid `POST` SHALL return 201 with the run's details in state RUNNING. `GET /api/simulations` SHALL list all runs in order of their identifiers; `GET /api/simulations/{id}` SHALL return one run; an unknown identifier SHALL give 404 with a message.

#### Scenario: Unknown run
- **WHEN** `GET /api/simulations/99999` is requested
- **THEN** the response is 404 with a message

#### Scenario: Runs stay
- **WHEN** a run has ended
- **THEN** it is still listed and its details are unchanged

### Requirement: Run summary JSON
Run summaries SHALL have `simulationId`, `name`, `state`, `failureReason`, `fullSimulation`, `machineKeys`, `startTime`, `duration`, `totalConsumption`, `avgConsumption` and `countMachines`; details SHALL add `config` and `machines`.

#### Scenario: Summary names
- **WHEN** a run is listed
- **THEN** its JSON has exactly those summary keys

### Requirement: Slot JSON
Each machine of a run's details SHALL show `name`, `slotKey`, `currentState`, `running`, its internal attributes, its own configuration copy and, once started, its `result` with `processedPackagesCount`, `errorCount`, `downtimeMs`, `simulatedDurationMs`, `realDurationMs`, `consumption`, `throughput` and `duration`.

#### Scenario: Not started slot
- **WHEN** a slot has not started
- **THEN** its `currentState` is INIT and its `result` is null
