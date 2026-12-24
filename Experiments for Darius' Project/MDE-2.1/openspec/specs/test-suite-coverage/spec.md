# test-suite-coverage Specification

## Purpose
What the automated test suite must cover (SRS MAI-2) and how a developer runs it with and without the broker.

## Requirements

### Requirement: Topic and payload parsing is covered
The tests SHALL cover every rule of ING-4 (topic split at "/", ignore island-level events, fewer than 5 segments, segment 5 neither events nor measurements, machine from segments 1 to 4, signal from the last segment, unregistered machines) and ING-5 (JSON object, field `value`, boolean, integer, `machine_feedback` with `jsonType`, `status` and `info`, payloads over 100 KiB dropped, the exact limit accepted).

#### Scenario: Every parsing rule has a test
- **WHEN** the parsing rules are listed
- **THEN** each one is checked by at least one test, including the boundaries (4 and 5 segments, 102,400 and 102,401 bytes)

### Requirement: Machine registry is covered
The tests SHALL cover the machine registry: registration in file order, names, topics and factors, initial values, line-order lookup, lookup by schedule key and the behaviour for unknown keys, unsupported types and invalid configurations.

#### Scenario: Lookups
- **WHEN** the registry is asked for the six schedule keys and for an unknown key
- **THEN** the tests check the machine found and that nothing is found for the unknown key

### Requirement: Simulation model is covered
The tests SHALL cover the cycle times of all six slots (Table 4.1), the error model (retries, non-recoverable errors, recovery time, failure reasons) and seeds (equal seeds give equal results, other seeds differ).

#### Scenario: Six cycle times
- **WHEN** each slot processes one workpiece without errors
- **THEN** its plant time equals its Table 4.1 cycle time

#### Scenario: Failure reasons
- **WHEN** a slot fails for good after its retries, or has a non-recoverable error
- **THEN** a test checks the failure reason that the run reports

### Requirement: How to run the tests
`README.md` SHALL state how to run all tests with the broker (including that the broker tests then execute) and without it (the broker tests are reported as skipped), and how to see the difference in the test report.

#### Scenario: Documented commands
- **WHEN** a developer reads the README
- **THEN** it names the commands for both cases and where the report shows skipped tests
