# Tasks

## 1. Configuration and callback

- [x] 1.1 Add the Paho 1.2.5 dependency, `config.MqttProperties` with the `ftdt.mqtt.*` defaults in `application.properties`, and the test configuration that disables MQTT. Verify: JUnit tests show the defaults, the `FTDT_MQTT_URL` style override and a `toString` without the password or URL user info
- [x] 1.2 Add `ingestion.MqttMessageCallback`, passing topic, payload and arrival time on and catching every `Throwable`. Verify: tests show the arrival time is passed and that a runtime exception, an `Error` and a checked exception do not leave the callback

## 2. Connection

- [x] 2.1 Add the stand-in broker to the test sources. Verify: it is exercised by the tests of 2.2
- [x] 2.2 Add `ingestion.MqttIngestion` with the client settings, first-connect retry, subscription on every connection and shutdown. Verify: tests against the stand-in broker show protocol level, clean session, no will, client identifier, credentials present and absent, subscription `PLC/#` at QoS 1, delivery to the twins with acknowledgement, a malformed message and a failing processor without disconnect, and no publication
- [x] 2.3 Verify resilience with tests: broker absent at start and appearing later, broker restart with resubscription, prompt shutdown without remaining client threads while connected and while retrying, no connection when disabled, and failure on a malformed URL

## 3. Status, guard and application

- [x] 3.1 Extend `GET /api/status` with `mqtt` and update the tests that expect the old body. Verify: `gradle test` passes, including a test of the whole application against a closed port (starts, serves, not connected) and one against the stand-in broker (connected, counts and `GET /api/twins` change without any prior client request)
- [x] 3.2 Add the no-publish test over `src/main`. Verify: it passes on the sources and its patterns detect each forbidden API in a sample

## 4. Documentation and integration check

- [x] 4.1 Update `README.md` with the MQTT settings and how to try the connection with a Mosquitto container. Verify: the documented commands work as written
- [x] 4.2 Check the step's Done when: `gradle build` passes; with the Mosquitto 2.0.18 container and `gradle bootRun`, the documented publish command makes `SortingLine01` RUNNING; stopping and restarting the broker turns `mqtt.connected` false then true, and publishing works again without restarting the backend
