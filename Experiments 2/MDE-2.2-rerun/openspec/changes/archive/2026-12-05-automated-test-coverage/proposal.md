# Proposal

## Why

The tests written with the earlier steps leave gaps against MAI-2: no test takes a message from a real broker through to the monitored machines and totals, and several parsing, registry and simulation rules are only covered in part.

## What Changes

- Parsing tests for every signal of Table 3.1 and every topic and payload rule of ING-4 and ING-5.
- A test of the machine keys of Table 1.2, and of any registry rule no test covers.
- An end-to-end broker test: the started backend, isolated by a test configuration that sets topic filter and base topic, receives messages from the Compose broker; monitored attributes, totals and an ignored invalid message are asserted. It is skipped without a broker.
- Simulation tests for the single-slot cycle times, failure reasons of all six slots, retries, non-recoverable errors, recovery and seeds.
- `README.md` says how to run all tests with and without the broker.
- No change of behaviour.

## Capabilities

### New Capabilities

### Modified Capabilities

## Impact

- Tests in `backend` and, if the registry needs it, `frontend`; `README.md`. No production code, model or configuration of the application changes.
