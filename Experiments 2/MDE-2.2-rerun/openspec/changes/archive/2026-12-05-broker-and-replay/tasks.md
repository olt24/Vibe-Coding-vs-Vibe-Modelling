# Tasks

## 1. Replay source

- [x] 1.1 Create the `replay/` subproject (`build.gradle`, `settings.gradle`) and include it in the root `settings.gradle`; verify `gradle :replay:build` succeeds
- [x] 1.2 Implement `Recording` parsing with tests for quoting, topic with space, retain flag, malformed lines and M-1 (31,911 messages, 118 retained); verify the tests pass
- [x] 1.3 Implement `Replayer` timing, looping, single pass and retry with fake-clock tests; verify the tests pass
- [x] 1.4 Implement `HiveMqSink` and `ReplayMain` (environment, connect retry, log of published count) with a broker test that is skipped without a broker; verify it passes with a broker and is skipped without

## 2. Broker and Compose

- [x] 2.1 Add `broker/mosquitto.conf`, `docker-compose.yml`, `replay/Dockerfile` and `replay/.dockerignore`; verify `docker compose up --build` starts both and `mosquitto_sub -t "PLC/#"` shows messages repeating beyond one pass
- [x] 2.2 Verify `docker compose run --rm -e REPLAY_LOOP=false replay` ends after about 226 s and reports 31,911 published messages, and a subscriber receives them unchanged and in order
- [x] 2.3 Verify that the replay source waits for a missing broker, resumes after a broker restart, and that restarting the broker with the replay stopped leaves no retained message

## 3. Documentation and integration

- [x] 3.1 Document in `README.md` starting both, starting only the broker, one pass, clearing retained messages and the tests; verify the documented commands run as written
- [x] 3.2 Verify `gradle build -x testApp` passes, including the replay tests
- [x] 3.3 Verify backend and UI still start with `gradle :backend:run` and `gradle :frontend:runApp`

## Workflow follow-up

- Verify the change with `/openspec-verify-change`, then archive it with `/openspec-archive-change`.
