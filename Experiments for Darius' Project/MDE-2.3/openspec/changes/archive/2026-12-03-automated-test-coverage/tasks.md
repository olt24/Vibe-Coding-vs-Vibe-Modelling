# Tasks

## 1. Tests

- [x] 1.1 Parsing and registry: every listed signal with its type, the three feedback fields, topic edges, all configured topics and factors registered; verify the tests pass
- [x] 1.2 End-to-end broker test with isolated base topic and filter; verify it runs with a broker and is skipped without one
- [x] 1.3 Simulation model: process tables of all six slots, error model with retries, non-recoverable errors, recovery, failure reasons and seeds; verify the tests pass

## 2. Documentation and verification

- [x] 2.1 README describes running all tests with and without the broker; verify the commands as written
- [x] 2.2 With only the broker: `gradle :backend:test --rerun` then `gradle build -x testApp` pass, broker tests executed and none skipped
- [x] 2.3 Without a broker: `gradle :backend:test --rerun` passes with the broker tests reported as skipped
- [x] 2.4 Backend and UI start; README states build step 21; implementation and backend reviews done
