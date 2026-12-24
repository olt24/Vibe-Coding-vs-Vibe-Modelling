# Design

## Context

Root project is the backend (Spring Boot 2.7.18) plus the `frontend` subproject. PLAN.md fixes broker image, replay layout, env vars and timing. M-1 facts observed: 31,911 records, all with six fields, QoS always 0, span 226.288 s, payloads up to 603 characters with doubled quotes. Docker 29.5 is available. See proposal.md for scope.

## Goals / Non-Goals

**Goals:** a faithful, timing-accurate replay and one-command start.
**Non-Goals:** any backend MQTT code (step 05), TLS, authentication.

## Decisions

- **Self-contained replay build**: `replay/build.gradle` (plugins `java`, `application`, Java 21 toolchain, Paho 1.2.5, slf4j-simple 1.7.10, JUnit Jupiter 5) plus `replay/settings.gradle` so the Dockerfile builds it standalone with `gradle installDist`. The root `settings.gradle` includes `replay`; Gradle ignores a nested settings file for included subprojects. Root `build` depends on `:replay:build`.
- **Classes** (package `replay`): `CsvRecordParser` (hand-written state machine for quoted fields, handles `""`), `Message` record (topic, payload, qos, retained, receiveTime, delta), `Schedule` (pure deadline function `deadlineNanos(passStart, receiveTime, firstReceiveTime)` and `passGapNanos`), `Replayer` (connect loop, pass loop), `Main` (env handling). Alternative: a CSV library - rejected, hand-written code only.
- **Timing**: deadline = passStartNanos + round((t - t0) * 1e9); wait with `LockSupport.parkNanos` until the deadline; publish immediately if late. Blocking `MqttClient`, `maxInflight` 1000, QoS from the file (all 0), retained from the file; payload bytes UTF-8.
- **Connect**: loop `connect()` every 1 s until success; client ID `dtps-replay`; clean session. Lost connections during a pass are retried the same way.
- **Passes**: `REPLAY_PASSES` 0 = endless; between passes wait the first record's sixth field. After the last pass log `Published N messages` (total) and exit with code 0.
- **Docker**: multi-stage `replay/Dockerfile` (`gradle:8.14-jdk21` -> `eclipse-temurin:21-jre`), build context repository root so `./material` is mounted read-only at `/data`. Compose: `broker` mounts `docker/mosquitto.conf`; `replay` `depends_on: broker` (but still retries).
- **Tests**: JUnit for the parser (example line from M-1 with doubled quotes, `True`/`False`, 6 fields, embedded commas) and for the schedule math (first message at 0, offsets, pass gap).

## Risks / Trade-offs

- [Docker verification takes about 8 minutes (two timed runs)] -> run in background.
- [Windows line endings in the CSV] -> parser accepts `\r\n` and `\n`.
- [Large file read] -> the file is small (about 6 MB); load once per pass start.
- [Port 1883 already used on host] -> report and stop; do not kill foreign processes.
