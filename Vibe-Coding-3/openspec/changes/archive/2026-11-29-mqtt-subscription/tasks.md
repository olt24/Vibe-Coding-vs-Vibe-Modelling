# Tasks

## 1. Settings and guards

- [x] 1.1 Add Paho 1.2.5, `MqttProperties`, the defaults in `application.properties` and the test and `testApp` property files that switch MQTT off. Tests: defaults, and overrides by the `FTDT_MQTT_*` environment variable names. Verify: `gradle test` passes
- [x] 1.2 Add the no-publish, no-will source test with samples that must and must not match. Verify: `gradle test` passes, and the test fails when a publish call is temporarily added to `src/main`

## 2. MQTT client

- [x] 2.1 Add the connect options and client ID with tests: version 3.1.1, clean session, automatic reconnect, delay cap, no will, user name and password rules, ID prefix, length and randomness. Verify: `gradle test` passes
- [x] 2.2 Add `MqttSubscriber` message delivery with tests that no `Throwable` from the processor leaves `messageArrived`, including `Error`s, and that the arrival time comes from the clock. Verify: `gradle test` passes
- [x] 2.3 Add `FakeBroker` and the subscriber lifecycle (first-connect retry, subscribe in `connectComplete`, stop). Tests: what CONNECT and SUBSCRIBE carry, with and without credentials; messages change twins in order; malformed bytes then a valid message on the same connection; no PUBLISH sent. Verify: `gradle test` passes
- [x] 2.4 Test broker problems: starting before the broker exists, restart with resubscribe and further messages, refused subscription, stop while the broker is gone with no later reconnect. Verify: `gradle test` passes
- [x] 2.5 Fail startup for an unusable URL and make `ftdt.mqtt.enabled=false` create no connection, with tests; also a test that the application context with MQTT enabled and a closed port starts and serves requests. Verify: `gradle test` passes

## 3. Status

- [x] 3.1 Extend `GET /api/status` with the `mqtt` object and update the existing status tests; add a test with the whole application and `FakeBroker` that publishes and reads status and twins. Verify: `gradle test` passes
- [x] 3.2 Update `README.md`: status body, MQTT settings and environment variables, and the Mosquitto check. Verify: the documented commands run as written

## 4. Integration

- [x] 4.1 Run `gradle clean build` and `gradle clean build -x testApp` with no broker. Verify: both pass, with the no-publish test and the callback test executed
- [x] 4.2 With Mosquitto 2.0.18 in Docker and `gradle bootRun`, run the PLAN.md check. Verify: the published message makes `SortingLine01` RUNNING; stopping and starting the broker shows `mqtt.connected` false then true; publishing works again without restarting the backend; a malformed message does not disconnect; the broker log shows no publish or will from FT-DT
- [x] 4.3 Check shutdown: start the application without a broker and after losing one, then end it gracefully. Verify: the JVM exits within a few seconds

## Workflow follow-up

- Verify the change with `openspec-verify-change`, then archive it with spec sync.
