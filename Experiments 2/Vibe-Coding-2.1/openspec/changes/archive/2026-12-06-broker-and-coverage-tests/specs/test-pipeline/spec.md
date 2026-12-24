# Spec Delta

## ADDED Requirements

### Requirement: Broker tests
`gradle brokerTest` SHALL run the JUnit tests tagged `broker` against a real broker on `127.0.0.1:1883`. They SHALL start the backend's ingestion with a unique client ID, publish the AC-3 messages and assert the AC-3 states, then, on a fresh backend context, publish all of M-1 in recorded order without its delays, with retain off and at most 2,000 messages a second, and assert the AC-1 and AC-2 values (MAI-2, I-7).

#### Scenario: AC-3 through the broker
- **WHEN** `not json` and then `{"value": true}` are published to the conveyor belt's `isExecuting` topic, followed by a message of a machine that is not registered
- **THEN** ConveyorBelt #1 becomes ERROR, then RUNNING, and the last message changes nothing

#### Scenario: AC-1 and AC-2 through the broker
- **WHEN** all of M-1 has been published to a fresh backend
- **THEN** the machines end as in Table 7.1, with the state changes, counts, CO2 and energy totals of AC-1

#### Scenario: Paced publishing
- **WHEN** the test publishes M-1
- **THEN** it sends no more than 2,000 messages in any second

### Requirement: Broker tests are separate
The tag `broker` SHALL be excluded from `gradle test` and `gradle build`, which need no broker. Without a reachable broker `brokerTest` SHALL fail at once with a message telling to run `docker compose up -d broker`.

#### Scenario: No broker
- **WHEN** `gradle brokerTest` is run while nothing listens on port 1883
- **THEN** it fails with that message and runs no test

#### Scenario: Build without a broker
- **WHEN** `gradle build` is run while no broker runs
- **THEN** it passes

### Requirement: Tests of what MAI-2 lists
Automated tests SHALL cover topic parsing, payload parsing, the machine registry, message processing, and the simulation model: the cycle time of each of the six processes, the error model with recoverable, retry-limit and non-recoverable cases, and seeds (MAI-2).

#### Scenario: Cycle times
- **WHEN** the tests run
- **THEN** one asserts the cycle times 4,000, 7,000, 4,000, 7,000, 12,000 and 10,000 ms of the six processes
