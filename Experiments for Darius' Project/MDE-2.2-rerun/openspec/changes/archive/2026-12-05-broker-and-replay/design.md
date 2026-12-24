# Design

## Context

The project has the Gradle subprojects `backend` and `frontend`; the root `build.gradle` adds the framework Nexus and Maven Central to every subproject. `material/simple_process.csv` has 31,911 lines (118 retained, all QoS 0, receive times ascending over 226.29 s, ASCII). `PLAN.md` fixes the Decisions Broker, Replay source, Replay timing, Broker tests and I-13.

## Goals / Non-Goals

**Goals:** a broker and replay source usable by all later steps, testable without Docker.

**Non-Goals:** any subscription or parsing in the backend (steps 04 and 05); interpreting payloads; a configurable broker.

## Decisions

- **Layout.** `replay/` has its own `build.gradle` and `settings.gradle` and declares `mavenCentral()` itself, using nothing from the root `gradle.properties`, so the Docker image can build it from that folder alone. The root `settings.gradle` includes it, so `gradle build -x testApp` tests it.
- **Three parts in `replay/`.** `Recording` (pure parsing of the CSV into messages), `Replayer` (pure timing loop over a `MessageSink` and a `Clock`, both interfaces) and `HiveMqSink` plus `ReplayMain` (environment, MQTT). Timing, looping and retry are tested with a fake clock.
- **Parsing.** A small quote-aware field splitter; no CSV library for one fixed six-field format. The whole file is read and validated before connecting.
- **MQTT 3.1.1 blocking client** of HiveMQ 1.3.3. One publish at a time keeps file order and makes the published count exact. Alternative: the asynchronous client; rejected, it needs in-flight bookkeeping for no gain at this rate (busiest second 416 messages).
- **Timing.** Due time = pass start + (receive time i − receive time 1) on the monotonic clock; next pass start = due time of the last message + gap of line 1. A late message is sent at once.
- **Failures.** The client does not reconnect by itself. When a publish fails the sink reconnects, retrying every second, and the replayer shifts the pass start by the time lost, so spacing resumes without a burst. This avoids the client's internal buffering of publishes while offline.
- **Image.** Single stage on `gradle:8.14-jdk21`: `gradle installDist`, entry point is the generated start script. `.dockerignore` keeps local build output out.
- **Compose.** Services `broker` (publishes 1883, mounts `broker/mosquitto.conf` read-only) and `replay` (M-1 mounted read-only at `/data/simple_process.csv`, `depends_on: broker`). `REPLAY_LOOP` can be overridden with `docker compose run -e`.
- **Tests.** Parser and replayer tests, one test over the real M-1, and one broker test of the sink against `127.0.0.1:1883` that is skipped by assumption without a broker. It publishes under its own `test/` topic prefix and clears what it retains.

## Risks / Trade-offs

- [With a looping replay running, a broker restart does not leave the broker without retained messages for long] → the documented way to clear them stops the replay first.
- [With QoS 0, a message already handed to a connection that is dropping may be lost, and one whose publish failed after delivery may arrive twice; "first unpublished" means the first one the client did not accept] → acceptable for stand-in data; accepted runs start from a running broker.
- [Timing depends on the host's sleep precision] → absolute deadlines keep the error from accumulating.
- [DEP-1 names Linux, macOS and Windows] → only Windows is available for verification.
