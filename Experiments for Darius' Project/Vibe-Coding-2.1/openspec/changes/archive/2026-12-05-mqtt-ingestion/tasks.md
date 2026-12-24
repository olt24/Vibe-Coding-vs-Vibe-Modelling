# Tasks

## 1. Message processing

- [x] 1.1 Add `SignalTopic` and `PayloadReader` with tests for the topic rules and payloads (size limit, empty, not an object, no value, trailing text, deep nesting); verify `gradle test` passes
- [x] 1.2 Add `SignalRules` with the latest backward value of the belt, and tests for every row of Table 3.1 and each value type; verify `gradle test` passes
- [x] 1.3 Add `MessageProcessor` and the listener hook with tests for `isExecuting`, `machine_feedback`, acceptance, storing and the AC-3 sequence; verify `gradle test` passes
- [x] 1.4 Add the test that processes all of M-1 and checks Table 7.1, the state changes and the RUNNING phases; verify it passes

## 2. Queue and connection

- [x] 2.1 Add `IngestService` with tests for arrival order and survival of a failing message; verify `gradle test` passes
- [x] 2.2 Add `ReconnectLoop` with tests for the retry count, interval, reset after success, giving up and zero retries; verify `gradle test` passes
- [x] 2.3 Add the Paho dependency, `MqttSettings`, `PahoBrokerConnection`, `MqttIngestion`, the properties and the test override; verify `gradle build` passes and the tests make no connection

## 3. Documentation

- [x] 3.1 Update `README.md` with ingestion, the properties and how to publish a test message; verify the documented commands run as written

## 4. Integration check

- [x] 4.1 Without a broker: verify the backend logs 5 retries 5 s apart and the API still answers
- [x] 4.2 With the broker: verify AC-3 by hand with `mosquitto_pub`, and that stopping and restarting the broker within 20 s leads to a reconnect that receives again
- [x] 4.3 After clearing retained messages, publish one replay pass into a freshly started backend and verify `GET /api/machines` matches Table 7.1 and nothing was published by the backend
- [x] 4.4 Verify `gradle build` passes
