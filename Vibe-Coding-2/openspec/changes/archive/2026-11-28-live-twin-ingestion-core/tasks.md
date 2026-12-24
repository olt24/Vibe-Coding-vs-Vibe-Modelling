# Tasks

## 1. Live twins

- [x] 1.1 Add the twin model in package `twin` (machines in process order, states, value enums, immutable `LiveTwin`, initial attributes of Table 3.1) and `LiveTwinStore` with atomic update and change notification; verify `LiveTwinStoreTest` covers the six initial twins, attribute names and order, immutability, notification only on change, notification order and a failing listener

## 2. Message processor

- [x] 2.1 Add `MessageProcessor` with topic splitting, strict payload parsing, counters and containment of failures; verify `MessageProcessorTest` covers short and empty-segment topics, every unusable payload kind, deeply nested JSON, arbitrary bytes and null input, each followed by a valid message that is applied, and the counts
- [x] 2.2 Add the signal rules for `isExecuting`, `SortingLine01` and `ConveyorBelt01` with unknown-machine, unknown-signal and type handling; verify `MessageProcessorTest` covers each rule, all colour and ejector cases, timestamps for messages that change nothing, and that only type errors are logged as warnings, without payload content
- [x] 2.3 Add the rules for the vacuum grippers, `MultiProcessing01` and `HighBay01`; verify `MessageProcessorTest` covers every signal of Table 3.1 for these machines, negative, fractional, equal-but-differently-written and non-finite counts

## 3. Acceptance with M-1

- [x] 3.1 Add the M-1 reader test helper and `M1RecordingTest`, and declare the CSV as a test input; verify the test reads 31,911 rows and passes for SRS Table 7.1 and the state change counts 2, 4, 2, 14, 2, 4

## 4. API and documentation

- [x] 4.1 Add `GET /api/twins`; verify a JUnit test on a real server checks order, JSON shape, null timestamp and enums, initial values and an ISO-8601 UTC timestamp after a processed message
- [x] 4.2 Describe the live twins and `GET /api/twins` in `README.md`; verify the documented command returns the documented shape

## 5. Integration checks

- [x] 5.1 Run `gradle clean build`; verify it passes and the reports show `M1RecordingTest` and `MessageProcessorTest` executed without failures or skips
- [x] 5.2 Run `gradle bootRun`; verify `curl http://localhost:8080/api/twins` shows six IDLE twins with initial values, then stop the application

## Workflow follow-up

- Verify the change with `/openspec-verify-change`, fix all CRITICAL and WARNING findings, then archive it with `/openspec-archive-change` and sync the delta specs.
