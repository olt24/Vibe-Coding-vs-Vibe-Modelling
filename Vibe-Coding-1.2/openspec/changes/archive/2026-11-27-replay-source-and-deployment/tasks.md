# Tasks

## 1. Replay project

- [x] 1.1 Add the subproject `replay` (Java 21, Paho 1.2.5, SLF4J Simple 1.7.10, JUnit 5) to `settings.gradle` with `ReplaySettings`. Verify: `gradle test` runs the replay's settings tests (defaults, each variable, invalid repetitions) together with the backend tests
- [x] 1.2 Add `Recording`. Verify: tests read all 31,911 lines of M-1, check first and last message, quoting removal, offsets, pass gap and valid JSON in every payload, and report the line number of a bad line and a missing file
- [x] 1.3 Add `Replayer` with its clock and sink interfaces. Verify: tests with a fake clock show publish order, schedule offsets over several passes, the pass gap, no accumulation of delays and the shifted timetable after an outage

## 2. Publishing

- [x] 2.1 Add `MqttPublisher` and a test broker. Verify: tests send one full pass through real Paho and compare order, topics, payload bytes, QoS 1 and retain false, and show at most 1,000 unacknowledged messages with delayed acknowledgements
- [x] 2.2 Verify resilience: tests for a broker that appears late and a connection dropped during publishing (every message arrives, no stall, outage time reported) and for waiting until all deliveries are acknowledged
- [x] 2.3 Add `ReplayMain` with exit codes. Verify: tests show exit code 0 after the configured passes and non-zero for invalid settings and a missing file

## 3. Deployment

- [x] 3.1 Add Jib 3.4.2 to both projects and the task `composeUp`. Verify: `gradle tasks --all` lists the tasks, and `gradle build` passes without Docker running
- [x] 3.2 Add `mosquitto/mosquitto.conf`, `compose.yaml` and `.env`. Verify: `docker compose config` shows the services, ports and read-only mount with `.env` as shipped and with `COMPOSE_PROFILES` empty, and the replay's broker address stays the bundled one when `FTDT_MQTT_URL` is overridden
- [x] 3.3 Document both modes, the settings, the trusted-network assumption and the layout in `README.md`. Verify: the documented commands work as written in the checks of group 4

## 4. Integration check

- [x] 4.1 Check the replay-on mode: `gradle build` passes; `gradle composeUp` alone starts broker, backend and replay and `mqtt.received` rises; the replay stays local when the backend is pointed elsewhere
- [x] 4.2 Check AC-1: after `docker compose down -v`, start with replay off (no replay container runs), run the replay once with `REPLAY_REPETITIONS=1`, and after it exits with code 0 compare `mqtt.received` (31,911) and `GET /api/twins` with SRS Table 7.1
