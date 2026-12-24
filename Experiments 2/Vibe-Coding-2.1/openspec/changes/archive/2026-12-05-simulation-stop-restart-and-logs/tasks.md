# Tasks

## 1. Logs in the model

- [x] 1.1 Add `ActionLog` with its window and format, with tests including the skipped count; verify `gradle test` passes
- [x] 1.2 Let `SlotProcessor` and the machines log errors, retries, fatal errors, extra time, slot end and verbose lines, with model tests for each; verify they pass

## 2. Storage

- [x] 2.1 Store the log with each slot and serve it only for a single run; extend the repository and HTTP tests; verify they pass

## 3. Control and push

- [x] 3.1 Add stop (slot choice, one stop line, between-slots case, 409) with service tests for AC-10, a stop during recovery, a partial run with a failed slot and a stop between slots; verify they pass
- [x] 3.2 Add restart with service tests for AC-9, a running and an unknown run; verify they pass
- [x] 3.3 Keep a run active until its final state is stored, with a test using a failing write; verify it passes
- [x] 3.4 Push `simulation` and `simulationLog` messages, with a WebSocket test for order, content and the final window; verify it passes
- [x] 3.5 Add tests for the AC-6 tool-swap lines, a more-than-400-line log of a real run and PER-4 with verbose logging; verify they pass

## 4. API and documentation

- [x] 4.1 Add the stop and restart endpoints with HTTP tests for 200, 201, 404 and 409; verify they pass
- [x] 4.2 Update `README.md` with the endpoints, logs and messages; verify its examples run as written

## 5. Integration check

- [x] 5.1 With `gradle bootRun`, verify by `curl` that a long run is stopped within 1 s with its stop line and can be restarted, and that a WebSocket client receives both message types
- [x] 5.2 Verify `gradle build` passes
