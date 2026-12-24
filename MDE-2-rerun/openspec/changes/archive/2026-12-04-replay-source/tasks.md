# Tasks

## 1. Reading and timing

- [x] 1.1 Add `RecordedMessage` and `RecordingReader` in `ftdt.replay`; tests for quoted payloads with doubled quotes, malformed lines and M-1 (31,911 lines, first topic and payload, 118 retained) pass, and `RecordingAcceptanceTest` uses the reader
- [x] 1.2 Add `Replayer` with the absolute schedule, repetitions and re-anchoring; tests with a fake clock for offsets, slow publishing, two passes, interruption and the 226 s duration of M-1 pass
- [x] 1.3 Add `ReplayConfig`; tests for defaults, overrides, disabled and invalid values pass

## 2. MQTT and program

- [x] 2.1 Add the Paho dependency and `MqttSink` and `ReplayMain`; verify `gradle :backend:bootJar` succeeds, the jar's start class is still `ftdt.FtdtServerApplication` and `REPLAY_ENABLED=false` exits with code 0 when started through `PropertiesLauncher`
- [x] 2.2 Document how to run the replay in the project context of `AGENTS.md` and `openspec/config.yaml`; verify `openspec context --json` succeeds

## 3. Integration checks

- [x] 3.1 Run `gradle build -x testApp`; verify success
- [x] 3.2 Against a Mosquitto container, replay at least one full pass; verify all topics and payloads of a pass arrive in file order, the spacing matches column 6, a pass takes about 226 s, the next pass follows at once, and retained messages are retained
- [x] 3.3 Restart the broker during a replay; verify connection loss and reconnect are logged, publishing resumes without a burst; and starting the replay before the broker works
- [x] 3.4 Verify no code outside `ftdt.replay` in `backend/src/main/java` publishes or uses Paho

## Workflow follow-up

- Run the MontiGem reviewers after apply, then `/openspec-verify-change` and `/openspec-archive-change`.
