# ingestion-end-to-end-test Specification

## Purpose
An automated test that sends messages through a real broker into the ingestion and monitoring logic and checks what the monitoring would show, without disturbing or being disturbed by other traffic on the broker.

## Requirements

### Requirement: Messages travel through a real broker
The end-to-end test SHALL publish its messages to the broker of `docker compose up -d broker`, receive them through the ingestion service, and process them with the parser and the monitoring logic, so that the broker, the subscription, the parsing and the processing are all exercised together.

#### Scenario: Accepted messages are processed
- **WHEN** the test publishes measurement and event messages for registered machines
- **THEN** the monitored attributes of those machines are those the messages describe

### Requirement: Asserted results
The test SHALL assert the monitored attributes (the state and signal values of the machines), the totals (accepted counts per machine, CO2 and energy) and that an invalid message is ignored without changing any of them.

#### Scenario: Attributes and totals
- **WHEN** a known sequence of messages has been published and received
- **THEN** the machine states, the signal values and the totals equal the values computed from that sequence

#### Scenario: Invalid message
- **WHEN** a message with an unreadable payload for a registered signal, or for an unregistered machine, is published between valid ones
- **THEN** it changes no attribute and no total

### Requirement: Isolation from other traffic
The test SHALL use a topic filter and a base topic that its own configuration sets, unique to each run, so that neither a running replay nor another test run changes its results, and its messages do not reach machines of the application.

#### Scenario: Replay running
- **WHEN** the replay publishes on `PLC/#` while the test runs
- **THEN** the test's results are unchanged

### Requirement: Skipped without a broker
Without a broker reachable at `127.0.0.1:1883` the test SHALL be reported as skipped, not failed, and the normal build SHALL not need Docker.

#### Scenario: No broker
- **WHEN** the backend tests run with no broker listening
- **THEN** the broker tests are reported as skipped and the run passes

#### Scenario: Broker running
- **WHEN** the backend tests run with the broker started
- **THEN** the broker tests are executed and none is skipped
