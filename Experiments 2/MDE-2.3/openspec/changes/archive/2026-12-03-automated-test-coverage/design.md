# Design

## Context

There are broker tests for the connection and the replay source; the one of the backend ends at the signal events. The backend module has the generated test setups, so its tests can use the domain model without Spring.

## Goals / Non-Goals

**Goals:** close the gaps of MAI-2; tests that fail when a rule is broken, independent of a running replay.

**Non-Goals:** changing production code; tests of the UI in a browser; a start of the whole Spring application in a test.

## Decisions

- **The end-to-end test wires the backend's own classes as `DtpsServerApplication` does:** configuration file, registry, monitoring service on a real `DomainWriter`, pipeline and MQTT service, on the in-memory domain setup. Starting Spring was rejected: it adds a web server and ports for no further rule.
- **Isolation through configuration:** the test writes a machine configuration with a base topic of its own and sets the topic filter through the same properties a user would.
- **An ignored invalid message is shown by the totals:** after 99 valid messages and some invalid ones the totals are still 0, and the next valid one makes them grow.
- **The broker test skips itself with a JUnit assumption** when nothing listens on `127.0.0.1:1883`.
- **The error model is checked against a second, small implementation** in the test, using the random order stated in `PLAN.md`, which covers restarts, recovery time, consumption, messages and seeds at once.

## Risks / Trade-offs

- [Broker tests depend on timing] -> they wait for a condition with a generous limit and do not assert durations.
- [Gradle treats tests as up to date although a broker appeared or vanished] -> the README says to use `--rerun`.
