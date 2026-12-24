# broker-tests Specification

## Purpose
Defines the tests that run against a real MQTT broker (the brokerTest task, its failure without a broker, the clean-broker guard, AC-3 and M-1 through the broker), the rule that the product never publishes, and the coverage of MAI-2.

## Requirements

### Requirement: Broker test task
The build SHALL have a Gradle task `brokerTest` that runs the JUnit tests tagged `broker` against a real MQTT broker. The tag SHALL be excluded from `test` and from `build`.

#### Scenario: Not part of the build
- **WHEN** `gradle build` or `gradle test` runs without a broker
- **THEN** no broker test is run and the build is not affected

#### Scenario: Broker running
- **WHEN** the broker is started with `docker compose up -d broker` and the replay source is stopped
- **THEN** `gradle brokerTest` runs the broker tests and passes

### Requirement: Missing broker
Without a reachable broker `brokerTest` SHALL fail with a message telling to run `docker compose up -d broker`.

#### Scenario: Broker stopped
- **WHEN** no broker listens on the test broker address
- **THEN** `brokerTest` fails with that message and `gradle build` still passes

### Requirement: Clean broker
The broker tests SHALL refuse to run, with advice, when the broker holds retained messages or carries live messages on `PLC/#`, because these would change the counts.

#### Scenario: Retained message
- **WHEN** a retained message exists under `PLC/`
- **THEN** the tests fail with advice to restart the broker

### Requirement: AC-3 through the broker
With the backend subscribed under a unique client ID, a test publisher SHALL send `not json` to ConveyorBelt #1's `isExecuting` topic, then `{"value": true}` to it, then `{"value": true}` to the PunchingMachine topic, with retain off. ConveyorBelt #1 SHALL become ERROR and then RUNNING, the last message SHALL change nothing and no other machine SHALL change.

#### Scenario: States
- **WHEN** the three messages have been processed
- **THEN** the only state changes recorded are those of ConveyorBelt #1: ERROR, then RUNNING

### Requirement: M-1 through the broker
On a fresh backend context a test publisher SHALL send all messages of M-1 in order without the recorded delays, with retain off and at most 2,000 messages per second, and the machines SHALL end as in Table 7.1, with state changes 4, 22, 4, 7, 4 and 8 in line order, RUNNING in 1, 7, 1, 2, 1 and 2 phases, CO2 total 41,000.00 g, energy total 109.21 kWh and health score N/A.

#### Scenario: One pass
- **WHEN** all 31,911 messages have been published and processed
- **THEN** the values above hold

### Requirement: No publishing in the product
The backend and its other product code SHALL contain no function that publishes MQTT messages; only test code publishes.

#### Scenario: Search
- **WHEN** the product source is searched for MQTT publish calls
- **THEN** there is none

### Requirement: MAI-2 coverage
Automated tests SHALL cover topic parsing, payload parsing, the machine registry, message processing against a real broker, and the simulation model: the cycle times of all six processes, the error model with recoverable, retry-limit and non-recoverable cases, and seeds. The README SHALL document the test commands and which tests cover which item.

#### Scenario: Cycle times
- **WHEN** each of the six processes handles one workpiece
- **THEN** its plant duration is its cycle time plus only its documented extra time
