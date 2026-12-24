# Spec Delta

## ADDED Requirements

### Requirement: Tracking message
A message of type `tracking` SHALL carry null without a run, and otherwise `runId`, `packages` (the latest 100 at most, newest first, each with `id`, `colour`, `machine` and `progressPercent`), `packagesPerColour`, `averageLeadTimeSeconds` (null before the first completion) and `realThroughput`. A client SHALL receive it on connect and every 500 ms while a run is active; a slow one SHALL get the latest.

#### Scenario: Connecting without a run
- **WHEN** a client connects while no run is active
- **THEN** it receives a `tracking` message with null, and no further one until a run starts

#### Scenario: During a run
- **WHEN** a run is active
- **THEN** every connected client receives its figures about twice a second

#### Scenario: Size of a long run
- **WHEN** a run has created many thousands of packages
- **THEN** a `tracking` message still lists 100

#### Scenario: After the end
- **WHEN** a run has ended
- **THEN** no further `tracking` message is sent until the next run

### Requirement: Run status comes first
On connect, the `run` message SHALL be the first one a client receives, so that it knows whether a run is active before it gets any data to show.

#### Scenario: Connecting during a run
- **WHEN** a client connects while a run is active
- **THEN** it receives the `run` message before the `liveTwins`, `activity` and `tracking` messages
