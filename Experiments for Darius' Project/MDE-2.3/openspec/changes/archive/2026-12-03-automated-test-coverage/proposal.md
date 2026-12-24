# Proposal

## Why

MAI-2 of the SRS asks for automated tests of topic and payload parsing, the machine registry, message processing against a real broker and the simulation model. The tests of the earlier steps leave gaps, the largest being that no test follows a message from the broker to the monitored machines.

## What Changes

- A new end-to-end test publishes to the Compose broker and asserts monitored attributes, totals and an ignored invalid message, isolated by its own base topic and topic filter set through the configuration.
- Further tests for every listed signal type and feedback field (ING-4, ING-5), the registration of all configured topics, the process tables, and the error model with retries, recovery, failure reasons and seeds against a second implementation.
- The README describes how to run all tests with and without the broker.

No behaviour changes.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

None. Only tests and documentation change, so the change skips specs.

## Impact

Test sources of `backend` and `frontend`, and `README.md`. No production code.
