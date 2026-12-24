# Tasks

## 1. Toolchain fixes

- [x] 1.1 Fix `quiet-gradle.py` (`.claude/skills` is a link to `.agents/skills`) so it finds the Windows Gradle launcher and cleans up; verify `python .agents/skills/quiet-gradle/scripts/quiet-gradle.py help` exits with 0 without a wrapper
- [x] 1.2 Replace the backend SLF4J binding with `slf4j-simple` 2.0.17 and add a backend test that SLF4J is bound to a real provider; verify `gradle :backend:test` passes it
- [x] 1.3 Remove `spring-boot-devtools`; verify `gradle :backend:run` logs the application start and prints no `NoSuchFieldError` and no SLF4J provider warning

## 2. Replay source

- [x] 2.1 Create subproject `replay/` (build, own settings, include in root settings) with `RecordedMessage` and `RecordingReader`; verify tests parse M-1 into 31,911 messages with 118 retained and cover quoting and malformed lines
- [x] 2.2 Add `Replayer` with recorded spacing, loop gap, single pass and retry; verify fake-clock tests for planned times, late messages, loop gap, publish count and outage handling
- [x] 2.3 Add `MqttPublisher`, `ReplayMain` and the broker test; verify the module tests pass and the broker test is reported as skipped without a broker

## 3. Broker and containers

- [x] 3.1 Add `broker/mosquitto.conf`, `replay/Dockerfile` and `docker-compose.yml`; verify `docker compose up -d broker` accepts an anonymous client and the broker test then runs and passes
- [x] 3.2 Document starting, single pass and clearing retained messages in `README.md`; verify each documented command runs as written

## 4. Integration checks

- [x] 4.1 Verify `python .agents/skills/quiet-gradle/scripts/quiet-gradle.py build -x testApp` passes
- [x] 4.2 Verify `docker compose up --build` starts broker and replay and `docker compose exec broker mosquitto_sub -t "PLC/#" -v` shows messages repeating beyond one pass
- [x] 4.3 Verify `docker compose run --rm -e REPLAY_LOOP=false replay` ends after about 226 s reporting 31,911 published messages
- [x] 4.4 Verify backend and UI each start with their one Gradle command on JDK 21 and Gradle 8.14

## Workflow follow-up

- Verify the change with `openspec-verify-change`.
- Archive the change with `openspec-archive-change`.
