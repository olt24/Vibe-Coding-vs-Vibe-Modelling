# Tasks

## 1. Replay subproject and recording parser

- [x] 1.1 Create `replay/` (`build.gradle` with the application plugin, Java 21, HiveMQ client 1.3.3, JUnit 5; its own `settings.gradle`) and include it in the root `settings.gradle`; verify `gradle :replay:build` succeeds
- [x] 1.2 Implement the recording parser with tests for quoting, commas and doubled quotes, unchanged payload bytes, offsets and every rejected form, and a test that parses M-1 into 31,911 messages with 118 retained, all QoS 0 and a span of about 226.288 s; verify `gradle :replay:test` passes

## 2. Replay behaviour

- [x] 2.1 Implement the replayer with publisher and clock interfaces, with tests for order and content, absolute deadlines after a late message, the wait between passes, the single pass and its count, and retry of a failed publish with shifted timing; verify `gradle :replay:test` passes
- [x] 2.2 Implement the HiveMQ publisher with connect retry and the main class with the three settings, with tests for defaults and invalid settings; verify that, started without a broker, it keeps retrying without ending
- [x] 2.3 Add the broker test (content, order, retain flags, own topic prefix, skipped without a broker); verify it is skipped without a broker and runs and passes with one

## 3. Docker

- [x] 3.1 Add `broker/mosquitto.conf`, `docker-compose.yml`, `replay/Dockerfile` and `replay/.dockerignore`; verify `docker compose up --build` starts both and `mosquitto_sub -t "PLC/#"` in the broker container shows messages
- [x] 3.2 Document in `README.md` how to start both, start only the broker, run one pass, clear retained messages and run the broker test; verify each documented command runs as written
- [x] 3.3 Add the replay layout and observed traps to the project notes in `AGENTS.md`; verify only the editable section changes

## 4. Integration checks

- [x] 4.1 Verify `gradle build -x testApp` passes (through quiet-gradle) including the replay tests
- [x] 4.2 Verify with `docker compose run --rm -e REPLAY_LOOP=false replay` that it ends after about 226 s reporting 31,911 published messages, and that a subscriber using retain-as-published receives all of them with the recorded content, order, QoS, retain flags and spacing
- [x] 4.3 Verify after that pass that a new subscriber receives 118 retained messages and none after a broker restart
- [x] 4.4 Verify with `docker compose up --build` that messages repeat beyond one pass, and that a broker restart during the replay is survived
- [x] 4.5 Verify `gradle :backend:run` and `gradle :frontend:runApp` still start with JDK 21 and Gradle 8.14

## Workflow follow-up

- Verify the change with `/openspec-verify-change`, then archive it with `/openspec-archive-change`.
