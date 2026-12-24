# Tasks

## 1. Twin model

- [x] 1.1 Add `Machine`, `MachineType`, the state and attribute enums, the `Twin` record and `TwinRegistry` in `twin/`, with tests for process order, the exact attribute names and initial values per type, and that a twin cannot be modified. Verify: `gradle test` passes
- [x] 1.2 Add `TwinController` for `GET /api/twins` and a real-port test comparing the whole initial response, plus ISO-8601 formatting of a set timestamp and enum. Verify: `gradle test` passes

## 2. Message processing

- [x] 2.1 Add `MessageProcessor` with topic and payload parsing, counters and guarded failure handling, driven by a `SignalRules` table that holds `isExecuting` (including the belt's `conveyorRunning`). Tests: short topic, trailing slash, non-JSON, trailing text, empty, non-object, missing, null or nested `value`, deeply nested input, null arguments, unknown machine and signal, each followed by a valid message that is applied; counts. Verify: `gradle test` passes
- [x] 2.2 Add type checking and type-error logging, the arrival timestamp and listener notification, with tests for wrong types (including `1e400`), a logged versus a silent ignore, timestamp without change, no notification without change, and a failing listener. Verify: `gradle test` passes
- [x] 2.3 Add the `SortingLine01` and `ConveyorBelt01` rules with tests for each rule, including the recorded quoted command, every ejector and colour combination, no colour, and `false` ejectors. Verify: `gradle test` passes
- [x] 2.4 Add the vacuum gripper rules with tests for both machines: conversion, rounding, unrounded rotation, negative, fractional and huge counts. Verify: `gradle test` passes
- [x] 2.5 Add the `MultiProcessing01` and `HighBay01` rules with a test for every signal, the gripper position on `true` and `false`, raw counts, and that signals of one machine are ignored for another. Verify: `gradle test` passes

## 3. Acceptance with the recording

- [x] 3.1 Add the M-1 CSV test helper with a test for quoted fields and the 31,911 rows of six fields. Verify: `gradle test` passes
- [x] 3.2 Add `M1RecordingTest` for SRS Table 7.1 (every attribute; rotations to one decimal), the state change counts 2, 4, 2, 14, 2, 4, and received = applied + ignored = 31,911. Verify: `gradle test` passes

## 4. Integration

- [x] 4.1 Document `GET /api/twins` and the current stage in `README.md`. Verify: the documented command runs as written
- [x] 4.2 Run `gradle clean build`, then `gradle bootRun`. Verify: the build passes with `M1RecordingTest` and `MessageProcessorTest` executed, and `curl http://localhost:8080/api/twins` shows six IDLE twins with initial values

## Workflow follow-up

- Verify the change with `openspec-verify-change`, then archive it with spec sync.
