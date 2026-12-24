# Tasks

## 1. Replay project

- [x] 1.1 Add `replay/build.gradle` and include it in `settings.gradle`; verify `gradle :replay:build` succeeds
- [x] 1.2 Add the CSV reader and the recording model with tests for the SRS 1.4 example line, `True`/`False`, broken records and the full M-1 file (31,911 records, 118 retained); verify `gradle :replay:test` passes
- [x] 1.3 Add the schedule with tests for the deadline calculation; verify `gradle :replay:test` passes
- [x] 1.4 Add the replayer with tests using a fake broker and clock (order, pass limit, wait between passes, no accumulated delay, retry before the first pass, resume after a lost connection); verify `gradle :replay:test` passes
- [x] 1.5 Add configuration from environment variables with tests, the Paho broker and the main class; verify `gradle build` passes

## 2. Containers

- [x] 2.1 Add `docker/mosquitto.conf` and the `broker` service; verify `docker compose up -d broker` starts only the broker and an anonymous client can publish and subscribe on port 1883
- [x] 2.2 Add `replay/Dockerfile`, `.dockerignore` and the `replay` service; verify `docker compose up --build` starts both and messages arrive on `PLC/#`

## 3. Documentation

- [x] 3.1 Update `README.md` with the broker and replay commands and settings; verify each documented command runs as written

## 4. Integration check

- [x] 4.1 With the replay stopped and the broker restarted, verify no retained message is left, then run `docker compose run --rm --build -e REPLAY_PASSES=1 replay`: it takes about 226 s, logs 31911 published messages and exits, and a capture matches M-1 in topic, payload, QoS, retain flag, order and spacing
- [x] 4.2 With `docker compose up --build`, verify messages still arrive after more than 230 s and that the replay survives a broker restart; verify `gradle build` passes
