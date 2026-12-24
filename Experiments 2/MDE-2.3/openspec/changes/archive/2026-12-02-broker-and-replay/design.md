# Design

## Context

The Gradle build has the modules `backend` and `frontend`; there is no Docker setup. M-1 has 31,911 single-line CSV records (all QoS 0, 118 retained, 226.29 s). The decisions "Broker", "Replay source", "Replay timing" and "Broker tests" of `PLAN.md` fix images, environment variables and timing; this document does not repeat them. See proposal.md for motivation.

On the backend, `slf4j-api` resolves to 2.0.17 while the declared binding is `slf4j-simple` 1.7.10, and `spring-boot-devtools` is pinned to 2.7.18 while Spring Boot resolves to 3.5.14.

## Goals / Non-Goals

**Goals:**

- A replay source whose parsing and timing are testable without a broker or Docker.
- A `replay/` folder that builds on its own inside its image and as part of the root build.

**Non-Goals:**

- No backend subscription or message handling (step 04).
- No change to `mc_version` or to Spring versions resolved through MontiGem.
- Dark mode of the theme is left to the step that needs it.

## Decisions

### Replay source in four parts
`RecordingReader` (CSV to `RecordedMessage`), `Replayer` (order, timing, looping, retry; talks to a `Publisher` and a `Ticker` interface), `MqttPublisher` (HiveMQ MQTT 3 blocking client) and `ReplayMain` (environment, wiring). Tests drive `Replayer` with a fake clock and a recording publisher.

- The CSV is parsed by hand: six fields, one record per line, quoted fields with doubled quotes. A CSV library would add a dependency for one fixed format. Any other shape fails with the line number.
- Offsets are computed from the receive times with `BigDecimal` and kept as nanoseconds; the clock is the monotonic one.
- A blocking publish keeps the recorded order on the single connection. At about 140 messages per second it is far from limiting.
- When a publish fails, the replayer reconnects (one attempt per second, without limit), retries that message and moves the time base so the message counts as on time. Without this, all messages that fell due during an outage would be sent in one burst.
- A single pass disconnects cleanly after the last message, logs the count and exits with status 0.

### Standalone and included build
`replay/build.gradle` declares its own repository (Maven Central) and versions and reads no root property, and `replay/settings.gradle` names the project. The image builds with `gradle installDist` and starts the generated launcher, so no Gradle runs at replay time and stop signals reach the JVM.

### Compose
`replay` depends on `broker`, mounts `material/simple_process.csv` read-only and restarts only after a failure, so a single pass stays finished.

### Broker test
One test publishes a few messages through `MqttPublisher` to `127.0.0.1:1883` and checks topic, payload and retain flag at a subscriber, using a unique topic prefix and removing its retained message afterwards. It is skipped by assumption without a broker.

### Toolchain fixes
- Backend binding: `slf4j-simple` 2.0.17, matching the resolved API. Alternative: re-enable Logback; rejected because the MontiGem template deliberately excludes it.
- Devtools: removed. Alternative: raise its version to 3.5.14; rejected because the documented workflow restarts the backend after model changes and nothing uses live restart.
- `quiet-gradle.py`: resolve `gradle` with `shutil.which` (finds `.cmd`/`.bat` launchers) and close the descriptor returned by `mkstemp`. Both changes are harmless on Linux and macOS.

## Risks / Trade-offs

- [Messages of QoS 0 written just before a connection loss can be lost without an error] -> accepted; M-1 is recorded with QoS 0 and the loop repeats it.
- [A Git checkout with CRLF conversion changes the line ends of M-1] -> the reader accepts both; payloads are unaffected.
- [A toolbox sync may restore the old skill script] -> reported to the user; plain `gradle` remains usable.
