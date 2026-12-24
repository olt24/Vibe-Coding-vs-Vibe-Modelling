# Spec Delta

## ADDED Requirements

### Requirement: Tests against a real broker
`gradle brokerTest` SHALL run the backend against a real MQTT broker (`DTPS_TEST_BROKER_URL`, default `tcp://127.0.0.1:1883`) with its own client ID, publish the AC-3 messages and, on a fresh backend, the whole recording M-1 at no more than 2,000 messages per second with retain off, and check the AC-3, AC-1 and AC-2 values.

#### Scenario: Broker running
- **WHEN** the broker runs, the replay is stopped and `gradle brokerTest` is executed
- **THEN** it passes

### Requirement: Broker tests are separate
Broker tests SHALL not run as part of `test` or `build`. Without a reachable broker `brokerTest` SHALL fail with a message telling to run `docker compose up -d broker`.

#### Scenario: Broker stopped
- **WHEN** no broker answers
- **THEN** `brokerTest` fails with that message and `gradle build` still passes
