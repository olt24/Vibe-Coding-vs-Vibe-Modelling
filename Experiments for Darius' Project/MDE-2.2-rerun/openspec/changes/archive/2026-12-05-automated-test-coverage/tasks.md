# Tasks

## 1. Unit tests

- [x] 1.1 Parsing: every Table 3.1 signal with right and wrong types, remaining topic and payload rules
- [x] 1.2 Registry: the machine keys of Table 1.2 and any uncovered registry rule
- [x] 1.3 Simulation: single-slot cycle times, failure reasons of all six slots, retries, non-recoverable errors, recovery, seeds

## 2. Broker test

- [x] 2.1 End-to-end test of the started backend with an isolated topic filter and base topic: attributes, totals, ignored invalid message; skipped without broker

## 3. Documentation

- [x] 3.1 `README.md`: running all tests with and without the broker

## 4. Verification

- [x] 4.1 With only the broker running, `gradle :backend:test --rerun` and `gradle build -x testApp` pass; the report shows the broker tests executed, none skipped
- [x] 4.2 Without a broker, `gradle :backend:test --rerun` passes and reports the broker tests as skipped
- [x] 4.3 All tests pass, backend and UI start
- [x] 4.4 Run the implementation-reviewer and backend-reviewer checks over the changed files
