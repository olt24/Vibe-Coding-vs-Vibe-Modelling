# Tasks

## 1. Parsing

- [x] 1.1 Add `SignalValue`, `SignalEvent` and `MessageParser` with tests for every topic rule, every payload rule of every value type, the `isExecuting` cases, the size limit at 102,400 and 102,401 bytes and the accepted, ignored or rejected result of each; verify `gradle :backend:test` passes
- [x] 1.2 Add a test that passes all of M-1 through the parser and asserts the accepted counts per machine, no rejected message and the ignored foreign traffic; verify it passes

## 2. Delivery and connection

- [x] 2.1 Add `EventDispatcher` with tests for order, one consumer thread, a blocked consumer losing nothing and a throwing consumer not stopping later events; verify `gradle :backend:test` passes
- [x] 2.2 Add `MqttSettings` with tests for the defaults and every invalid value, and a test that `application.properties` holds the five default values; verify `gradle :backend:test` passes
- [x] 2.3 Add the HiveMQ dependency and `LineMqttService` (asynchronous connect, listeners, subscription with its consumer, retry limit); verify with a test without broker that a server closing every connection sees exactly the first attempt plus the limit, spaced by at least the interval
- [x] 2.4 Add broker tests (own topic prefix, skipped without a broker): valid, invalid and oversized messages give the expected events in order; through a relay, a cut connection reconnects, subscribes again, delivers each message exactly once and renews the attempt count; verify they are skipped without a broker and pass with one
- [x] 2.5 Add a test that `backend/src/main` contains no MQTT publish call; verify it passes

## 3. Application

- [x] 3.1 Start the connection from `DtpsServerApplication` after the machines are registered, with the five properties in `application.properties`, and close it on shutdown; verify the existing tests still pass without a broker
- [x] 3.2 Check in the running backend whether MontiGem info messages and the new ingestion messages appear, and correct the step 03 start-up line and comment accordingly; verify in the backend log

## 4. Documentation

- [x] 4.1 Document the connection settings, their override by environment variable, the retry behaviour and the broker tests in `README.md`; verify an override as documented takes effect
- [x] 4.2 Record the ingestion layout and observed traps in the project notes of `AGENTS.md`; verify only the editable section changes

## 5. Integration checks

- [x] 5.1 Verify a clean `gradle build -x testApp` passes (through quiet-gradle) without a broker, and that with `docker compose up -d broker` the broker tests run and are not skipped
- [x] 5.2 Verify that the backend started without a broker logs 5 retries about 5 s apart, then an error, and stays up
- [x] 5.3 Verify with the broker and the replay that the backend connects as `digitaltwin-monitoring`, receives messages, reconnects and subscribes again after a broker restart, and publishes nothing
- [x] 5.4 Verify `gradle :frontend:runApp` still serves the UI against the running backend, and that searching `backend/src/main` for `publishWith` and `.publish(` finds nothing

## Workflow follow-up

- Verify the change with `/openspec-verify-change`, then archive it with `/openspec-archive-change`.
