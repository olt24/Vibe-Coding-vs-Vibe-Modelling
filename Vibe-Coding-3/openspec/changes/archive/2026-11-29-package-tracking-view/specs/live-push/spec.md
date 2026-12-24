# Spec Delta

## ADDED Requirements

### Requirement: Tracking messages
While a run is active, the backend SHALL send every client a `tracking` message on connect and every 500 ms, with `data` `{runId, packages, packagesPerColour, averageLeadTimeSeconds, realThroughput}`. `packages` lists at most the 100 packages created last, in order of creation, each as `{id, colour, machine, progressPercent}`. The other values cover all packages of the run. (SIM-8, I-19)

#### Scenario: During a run
- **WHEN** a run is active
- **THEN** each client receives its tracking about twice a second

#### Scenario: Connecting during a run
- **WHEN** a client connects while a run is active
- **THEN** it receives a `tracking` message without waiting for the next one

#### Scenario: No run
- **WHEN** no run is active
- **THEN** no `tracking` message is sent

#### Scenario: More than 100 packages
- **WHEN** a run has created more than 100 packages
- **THEN** `packages` holds the 100 created last, and the colour counts, lead time and throughput cover all of them

#### Scenario: Path progress
- **WHEN** a package passes along the line
- **THEN** its `machine` and `progressPercent` are those of path positions 0 to 6 (position ÷ 7), with `VacuumGripper01` at 3 and again at 5, and a completed package has `completed` and 100

#### Scenario: Before the first completion
- **WHEN** no package is completed yet
- **THEN** `averageLeadTimeSeconds` is null
