# Spec Delta

## MODIFIED Requirements

### Requirement: Run progress
`GET /api/simulation` SHALL give `running`, `runId`, `parameters` as given at the start, `elapsedSimulatedSeconds`, `totalSimulatedSeconds`, `percentDone`, `expectedPackages`, `generatedPackages`, `completedPackages`, `overheatingEvents` and `machines`. After a run has ended, it SHALL give that run's last values with `running` false; before the first run since the start of the backend, every field but `running` SHALL be null.

#### Scenario: During a run
- **WHEN** a client asks during a run
- **THEN** the values are those of the simulation at most 200 ms before

#### Scenario: Before any run
- **WHEN** no run has been started since the backend started
- **THEN** the response is 200 with `running` false and null for every other field

## ADDED Requirements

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
