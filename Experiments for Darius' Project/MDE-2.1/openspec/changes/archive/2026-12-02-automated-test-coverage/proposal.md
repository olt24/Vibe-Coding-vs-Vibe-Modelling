# Proposal

## Why

SRS MAI-2 requires automated tests for topic and payload parsing, the machine registry, message processing against a real broker, and the simulation model (cycle times, error model, seeds). Steps 4 to 19 each added tests for what they built, but nothing yet runs messages through a real broker into the monitoring logic, and nobody has checked every rule of ING-4, ING-5 and the model against the tests. This step closes those gaps without changing behaviour.

## What Changes

- A rule-by-rule audit of the existing tests against ING-4, ING-5, the machine registry (MON-1, MON-2 lookups), Table 4.1 cycle times, the error model (retries, non-recoverable errors, recovery, failure reasons) and seeds; each rule without a test gets one.
- A new end-to-end test: it publishes messages to the Compose broker under a topic prefix of its own, receives them through `LineMqttService`, parses them with `MessageParser`, applies them with `MonitoringProcessor`, and asserts the monitored attributes, the totals (counts, CO2, energy) and that an invalid message is ignored. Its topic filter and base topic come from the test, so a running replay does not disturb it.
- The test follows the "Broker tests" decision: it is skipped by a JUnit assumption when no broker answers at `127.0.0.1:1883`.
- `README.md` explains how to run all tests with and without the broker and how to see that the broker tests ran or were skipped.

Out of scope: any change to production behaviour, the model, or the GUI; new tests for the frontend pages.

## Capabilities

### New Capabilities

- `ingestion-end-to-end-test`: the end-to-end test through a real broker: isolation, what it asserts, skipping without a broker.
- `test-suite-coverage`: which rules the automated tests must cover (parsing, registry, simulation model) and how the suite is run with and without the broker.

### Modified Capabilities

None.

## Impact

- Tests and documentation only: new test classes in `backend/src/test/java` (and `frontend/src/test/java` where a domain manager is needed), possibly a small test helper, `README.md`. No change to main sources unless a test needs a package-visible seam, which is checked against "without changing behaviour".
