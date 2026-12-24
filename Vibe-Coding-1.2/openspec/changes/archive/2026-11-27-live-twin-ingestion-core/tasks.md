# Tasks

## 1. Twin model

- [x] 1.1 Add package `twin` with the six machines in process order, the five types with their Table 3.1 attribute names and initial values, the enumerations, the immutable twin snapshot and the `LiveTwins` store with change listeners. Verify: JUnit tests show the process order and all initial values, that snapshots cannot be modified, and that a throwing listener does not stop the others
- [x] 1.2 Add `GET /api/twins` with a JUnit HTTP test of the initial response and of a changed twin (ISO-8601 UTC timestamp, unset enumerations as null, process order). Verify: `gradle test` passes

## 2. Message processor

- [x] 2.1 Add `ingestion.MessageProcessor` with topic, payload, signal and type filtering, counters, type-error logging and the no-throw guarantee, with the `isExecuting` rules. Verify: `MessageProcessorTest` covers short topic, empty last segment, non-JSON, non-object, trailing content, null or nested `value`, unknown machine, unknown or foreign signal, wrong type (logged, others silent), deeply nested and non-text bytes, null arguments, each followed by a valid message that is applied, and the counters
- [x] 2.2 Add the `SortingLine01` and vacuum gripper rules. Verify: `MessageProcessorTest` covers motor conveyor, each colour, a command without colour, every ejector with each colour and without one, a false ejector, and rotation (including negative, whole-turn and non-finite counts), height and forward
- [x] 2.3 Add the `ConveyorBelt01`, `MultiProcessing01` and `HighBay01` rules. Verify: `MessageProcessorTest` covers each source signal, gripper positions with true and false, and raw counts
- [x] 2.4 Add change notification and timestamp behaviour. Verify: `MessageProcessorTest` shows one notification for a repeated message, a new timestamp for a message that changes nothing, and none for ignored messages

## 3. Recording acceptance

- [x] 3.1 Add the M-1 reader to the test sources, `M1RecordingTest` for SRS Table 7.1, the six state change counts, 31,911 lines read and no type errors, and declare the recording as a `test` input in `build.gradle`. Verify: `gradle test` passes `M1RecordingTest`

## 4. Documentation and integration check

- [x] 4.1 Update the project description in `README.md` (twins, `GET /api/twins`, tests need the recording). Verify: the documented request works against the running application
- [x] 4.2 Check the step's Done when: `gradle build` passes with `M1RecordingTest` and `MessageProcessorTest` executed, and with `gradle bootRun`, `curl http://localhost:8080/api/twins` shows six IDLE twins with initial values
