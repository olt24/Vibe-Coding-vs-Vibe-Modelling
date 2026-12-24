# Tasks

## 1. Configuration

- [x] 1.1 Add the Paho dependency, `MqttProperties`, the `ftdt.mqtt.*` defaults in `application.properties` and the test override that disables MQTT; verify the existing tests pass and a test shows the defaults and that `FTDT_MQTT_URL` overrides the URL

## 2. Subscriber

- [x] 2.1 Add `MqttSubscriber` (session settings, subscription, containment in the callback, URL and credential handling, lifecycle, `connected`) and wire it to the processor; verify tests show that no error from the handler leaves the callback, the next message is handled, user-info is removed from logged URLs and an unusable URL fails without repeating credentials
- [x] 2.2 Add the fake broker test helper and connection tests; verify they show the CONNECT fields and credentials, the QoS 1 subscription to `PLC/#`, ordered delivery with unchanged bytes, acknowledgement after malformed and failing messages, connecting to a broker that appears later, resubscribing after a restart, a rejected subscription, one log entry per outage, no PUBLISH or will, and a clean stop while connected, never connected and reconnecting
- [x] 2.3 Add the test that scans `src/main` for publish and will APIs; verify it passes, matches its positive samples, and fails when a publish call is temporarily added to a main source

## 3. Status and documentation

- [x] 3.1 Add the `mqtt` object to `GET /api/status`; verify tests on a real server cover the body with MQTT disabled, startup with a closed broker port, and `connected` and counts with the fake broker
- [x] 3.2 Document the broker configuration, the status fields and the manual broker commands in `README.md`; verify the commands run as written in 4.2

## 4. Integration checks

- [x] 4.1 Run `gradle clean build` with no broker running and without using Docker; verify it passes with the no-publish and callback tests executed and none skipped
- [x] 4.2 With Mosquitto 2.0.18 in Docker and `gradle bootRun`, run the commands of the step's "Done when"; verify `SortingLine01` turns RUNNING, a broker stop and restart shows `mqtt.connected` false then true, and publishing works again without restarting the backend

## Workflow follow-up

- Verify the change with `/openspec-verify-change`, fix all CRITICAL and WARNING findings, then archive it with `/openspec-archive-change` and sync the delta specs.
