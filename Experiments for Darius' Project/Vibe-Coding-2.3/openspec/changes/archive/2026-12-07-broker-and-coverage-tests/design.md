# Design

## Context

See proposal.md - Why. `RecordedPassTest` and `MetricsAcceptanceTest` already check AC-1 and AC-2 on the processing code. `MqttIngestionClient` connects in the background and subscribes with QoS 0, so messages published before the subscription are lost. The publisher may exist only in test code (I-7).

## Decisions

- **Task**: `brokerTest` is a `Test` task over the test source set with `includeTags 'broker'`; `test` gets `excludeTags 'broker'`. It is never up to date and prints failures in full.
- **Fail early**: a `@BeforeAll` connects once to the broker and fails with the start instruction before any application context is built.
- **Readiness**: `MqttIngestionClient.isSubscribed()` is set after `subscribe` returns and cleared when the connection is lost.
- **Completion**: a spy on `MessageProcessor` counts processed messages, so the tests wait for exactly the number published instead of sleeping.
- **Fresh context**: the two test classes share a base and are marked `@DirtiesContext`, so the recording is processed by a backend that has not seen the AC-3 messages.
- **State changes** (AC-1) are counted with a test `StateChangeListener`; the Table 7.1 assertions are shared with `RecordedPassTest`.
- **Pacing**: each publish waits for an absolute deadline 0.5 ms after the previous one.

## Risks / Trade-offs

- [QoS 0 may drop messages under load] → the pacing keeps the load far below what broker and backend handle; a loss shows as a count timeout with the number received.
- [A running replay or retained messages would disturb the counts] → documented precondition.
