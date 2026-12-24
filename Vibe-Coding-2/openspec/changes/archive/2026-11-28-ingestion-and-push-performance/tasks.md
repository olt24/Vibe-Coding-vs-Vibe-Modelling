# Tasks

## 1. Load generator

- [x] 1.1 Add the load generator to `replay` with the acknowledgement count; verify JUnit tests show rate × seconds messages due evenly from one start, M-1 lines in order and cyclically with none left out, the report and failure when the rate is not held or the connection is lost, and rejection of unusable settings
- [x] 1.2 Add the Gradle task `:replay:loadTest` with its properties and defaults; verify a short run against a real broker reports equal published and acknowledged counts, a run with no broker fails with a message, and `gradle build` does not run the task

## 2. Automated proof

- [x] 2.1 Add the JUnit test with 5 WebSocket clients at 500 messages per second; verify it asserts at least 95 % within 1 s and the final values for every client, prints the measured delays, and fails when the push is delayed beyond 1 s
- [x] 2.2 Add the JUnit test with real sockets in which one client stops reading; verify the other 4 stay within the limit, no `process` call is delayed, the stalled client is dropped and its connection ends
- [x] 2.3 Add the Karma test of many successive updates; verify the same cards, schematic and charts show the latest values and an update takes well under 200 ms

## 3. Measured run and documentation

- [x] 3.1 With `gradle composeUp`, replay off and the containers limited to 4 cores, run the default 10-minute load test with 5 browser tabs; verify 300,000 published and acknowledged, `mqtt.received` up by exactly 300,000, all five tabs updating throughout without errors, and fix whatever misses PER-1 or PER-2
- [x] 3.2 Record the measured results and how to repeat them in `README.md`; verify the documented commands are the ones that were run

## 4. Integration checks

- [x] 4.1 Run `gradle clean build`; verify it passes with all new tests executed and none skipped
- [x] 4.2 Run `gradle bootRun`; verify the application starts and serves the view, then stop it

## Workflow follow-up

- Verify the change with `/openspec-verify-change`, fix all CRITICAL and WARNING findings, then archive it with `/openspec-archive-change` and sync the delta specs.
