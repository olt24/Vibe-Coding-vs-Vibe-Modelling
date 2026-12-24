# Tasks

## 1. Replay project

- [x] 1.1 Create `replay/build.gradle`, `replay/settings.gradle`, add `include 'replay'` to the root `settings.gradle`; verify `gradle :replay:build` runs
- [x] 1.2 Implement `CsvParser` and `ReplayMessage` with tests (SRS 1.4 example line, `True`/`False`, quoted comma, malformed line); verify the tests pass
- [x] 1.3 Implement `Schedule` deadline calculation with tests (first message at 0, offsets, no accumulation); verify the tests pass
- [x] 1.4 Add a test that parses the real `material/simple_process.csv` to exactly 31,911 messages; verify it passes
- [x] 1.5 Implement `ReplayConfig` (env vars, defaults, validation) with tests; verify the tests pass
- [x] 1.6 Implement `Publisher` and `Main` (connect retry every 1 s, maxInflight 1000, absolute deadlines, passes, wait between passes, count log); verify `gradle :replay:build` passes and a quick run against a broker publishes

## 2. Broker and compose

- [x] 2.1 Write `docker/mosquitto.conf`, `replay/Dockerfile` and `docker-compose.yml`; verify `docker compose config` is valid and `docker compose build` succeeds
- [x] 2.2 Verify `docker compose up --build` shows recorded topics through `docker compose exec broker mosquitto_sub -t "PLC/#" -v` and messages still arrive after 230 s

## 3. Single pass, docs, integration

- [x] 3.1 Verify `docker compose restart broker` (replay stopped) then `docker compose run --rm --build -e REPLAY_PASSES=1 replay` runs about 226 s and logs 31911 published messages; check no backend source publishes MQTT
- [x] 3.2 Update `README.md` (commands, env vars) and `.gitignore`; verify the full `gradle build` passes

## Workflow follow-up

- Verify with `/openspec-verify-change`, then archive with `/openspec-archive-change` (sync specs).
