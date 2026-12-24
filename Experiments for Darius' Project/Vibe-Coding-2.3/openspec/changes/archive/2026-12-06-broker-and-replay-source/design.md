# Design

## Context

Root project is the Spring Boot backend; `frontend` is a subproject (steps 01, 02). `material/simple_process.csv` has 31,911 records, no header; its first record has sixth field ~0.041 s; the whole pass covers ~226 s. PLAN.md Decisions fix broker image, replay structure, env vars, timing and Paho 1.2.5. Docker 29 and Compose v5 are available locally.

## Goals / Non-Goals

**Goals:** a faithful, timing-accurate replay and a one-command start; unit-tested parsing and deadline logic.
**Non-Goals:** MQTT ingestion in the backend (step 05); replay of `islands2_demo.csv`; TLS or auth.

## Decisions

- **Replay layout**: `replay/build.gradle` (plugins `java`, `application`; toolchain 21; Paho 1.2.5; JUnit Jupiter; slf4j-simple 1.7.10 is not needed, Paho uses `java.util.logging`), `replay/settings.gradle` (`rootProject.name = 'replay'`) so `gradle installDist` works when only `replay/` is copied into the image; `replay/src/main/java/replay/{Main,ReplayConfig,CsvParser,ReplayMessage,Schedule,Publisher}.java`; tests under `replay/src/test/java`. Root `settings.gradle` adds `include 'replay'`.
- **CSV parser**: hand-written state machine over characters (quote toggling, `""` as escaped quote, commas inside quotes), producing `String[]` per record; records do not span lines in M-1 but the parser handles newlines inside quotes anyway. `ReplayMessage` holds topic, payload bytes (UTF-8), qos, retain (`True`/`False` case-insensitive, else error), receiveTime (double), gap.
- **Timing**: `Schedule.deadlineNanos(passStart, msg, first) = passStart + round((msg.receive - first.receive) * 1e9)`. The publisher computes it from `System.nanoTime()` at pass start, sleeps with `LockSupport.parkNanos` only when at least 1 ms ahead and publishes late messages immediately, so errors do not accumulate. Between passes it waits the first record's gap (I-23).
- **Publishing**: blocking `MqttClient` (`MemoryPersistence`), `maxInflight` 1000, client ID `dtps-replay`, clean session, no auto reconnect; `publish(topic, payload, qos, retain)`. QoS 0 in M-1, but QoS and retain are taken from the file. Initial connect retried every 1 s. The published count is logged at the end of every pass (`Published 31911 messages`).
- **Env**: `BROKER_URL` (default `tcp://broker:1883`), `REPLAY_FILE` (`/data/simple_process.csv`), `REPLAY_PASSES` (`0` endless; positive N passes then exit 0). Invalid values stop with a clear message.
- **Docker**: `replay/Dockerfile` is multi-stage (`gradle:8.14-jdk21` runs `gradle installDist --no-daemon`; runtime `eclipse-temurin:21-jre` runs `bin/replay`); build context is `./replay`. Compose: `broker` (`eclipse-mosquitto:2.0.20`, `1883:1883`, mounts `docker/mosquitto.conf`), `replay` (build `./replay`, mounts `./material:/data:ro`, `depends_on` broker, `restart: unless-stopped` so that endless mode survives; `docker compose run` for single passes is unaffected).
- **Mosquitto conf**: `listener 1883`, `allow_anonymous true`, `persistence false`.
- **Tests**: CSV example line from the SRS (topic, payload with doubled quotes, `True`), `False` retain, quoted comma; deadline calculation (offsets, rounding, first message at 0); full-file parse count of 31,911 against the real `material/simple_process.csv` (path relative to repo root).
- **Backend isolation**: nothing in `src/main` publishes; a verification grep is part of the tasks.

## Risks / Trade-offs

- Timing accuracy on Windows Docker (coarse timers) → absolute deadlines and busy-free late publishing keep drift out.
- `docker compose up` in a path with an apostrophe/space → Compose handles it; verify on this machine.
- Mosquitto default max inflight/queue limits could drop messages at bursts → anonymous local use with `max_queued_messages` default 1000 is enough for one publisher; verified by counting 31,911 with `REPLAY_PASSES=1` and a subscriber.
