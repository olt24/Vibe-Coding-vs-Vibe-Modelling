# Tasks

## 1. Recording parser and configuration

- [x] 1.1 Add `ReplayMessage` and `ReplayFile` (six-field CSV with quoted JSON and doubled quotes) and switch the step-03 tests from `M1Csv` to `ReplayFile`; verify a `ReplayFileTest` (31,911 messages, first topic and payload, commas and doubled quotes in a payload, 118 retained, delay column sum about 226.3 s) and the existing `RecordingTest` pass via `gradle :backend:test`
- [x] 1.2 Add `ReplayConfig.from(Map)` with the defaults, the disable switch and repetition validation; verify `ReplayConfigTest` covers defaults, overrides, `REPLAY_ENABLED=false` in any case, and invalid or non-positive repetitions

## 2. Pacing and retry

- [x] 2.1 Add `ReplayClock`, `MessageSink` and `ReplayRunner` with absolute-time pacing, repetitions and per-pass logging; verify `ReplayRunnerTest` with a fake clock: order and content, the first message of every pass has no delay, total duration of one pass equals the delay sum, three passes, and a slow publish does not shift later targets
- [x] 2.2 Add retry with re-anchoring after an outage; verify the test where the sink fails for several attempts: no message skipped or duplicated, one sleep per failed attempt, and no burst after recovery

## 3. Broker client and program

- [x] 3.1 Add the Paho dependency to `backend/build.gradle` and implement `PahoSink` and `ReplayMain` (disabled exit 0, invalid configuration exit 2, initial connect retry, connection logging, shutdown disconnect); verify `gradle :backend:build -x test` passes
- [x] 3.2 Check that the boot jar launches the program: find the `PropertiesLauncher` class of the jar, run it with `REPLAY_ENABLED=false` and confirm the disabled log line and exit code 0, then with `REPLAY_REPETITIONS=abc` and confirm the non-zero exit; record the working command in the project context
- [x] 3.3 Manual end to end: start `eclipse-mosquitto:2`, run the replay, and with `mosquitto_sub -t "PLC/#" -v` verify the topics, payload text, order and spacing; verify one pass takes about 226 s and the log shows pass 1 and pass 2; stop and start the broker and verify the connection loss and reconnect log lines and that publishing continues

## 4. Integration checks

- [x] 4.1 Run `gradle build -x testApp` and the standing greps (no carrental, no jdbc, no `publish(` under `ftdt/service` and `ftdt/ingest`); verify the build passes and the greps print nothing

## Workflow follow-up

- Run `backend-reviewer`, `jsweet-reviewer`, `implementation-reviewer`, then `/openspec-verify-change` and `/openspec-archive-change`.
