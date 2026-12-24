# Design

## Context

There is no broker and nothing publishes. M-1 (`material/simple_process.csv`) has 31,911 records of six fields, LF line ends, all QoS 0, 118 of them retained, spanning 226.29 s with non-decreasing receive times and at most 416 messages in one second. `PLAN.md` fixes the broker image, replay project, settings and timing (Decisions, I-7, I-23). See proposal.md for motivation.

## Goals / Non-Goals

**Goals:**
- A replay whose parsing, timing and pass logic are testable without a broker or real time.

**Non-Goals:**
- Any MQTT code in the backend (step 05).
- Tests against a real broker in the Gradle build (step 22).
- Other inputs than M-1.

## Decisions

**Project.** `replay/build.gradle` applies `java` and `application`, declares its own repositories, Java 21 toolchain, Paho 1.2.5, `slf4j-simple` 1.7.10 and JUnit 5, so it builds both as a subproject of the root and alone in Docker. Package `com.SE.Vibe.replay`. No settings file of its own.

**Parts.**
- `CsvReader`: hand-written reader for quoted fields with doubled quotes. A library was rejected; the format is small.
- `RecordedMessage` and `Recording`: typed records, validated while loading; the whole file is held in memory (6.6 MB).
- `Schedule`: pure deadline arithmetic in nanoseconds from the first receive time. Receive times are parsed as `BigDecimal` so offsets are exact.
- `Replayer`: pass loop and reconnect, written against two small interfaces, `Broker` (connect, publish, disconnect) and `Clock` (nanoTime, sleepUntil), so tests use fakes.
- `MqttBroker`: Paho blocking `MqttClient`, client ID `dtps-replay`, `MemoryPersistence`, clean session, `maxInflight` 1000.
- `ReplayConfig`: `BROKER_URL`, `REPLAY_FILE`, `REPLAY_PASSES` with the defaults of Decisions; invalid values stop the start.

**Timing.** Message i is due at passStart + (t_i - t_0). The clock is `System.nanoTime`. A late message does not move later deadlines. After a pass the replay waits the first record's sixth field and takes a new pass start.

**Lost connection.** The plan fixes only the initial retry. On a failed publish the replay reconnects every second, then moves the pass start forward by the outage and publishes the failed message. Restarting the pass was rejected because it would publish more than the requested number of passes; keeping the old deadlines was rejected because it would burst the backlog and lose the spacing.

**Payload.** Published as the UTF-8 bytes of the decoded field, never re-serialised.

**Container.** `replay/Dockerfile`: stage `gradle:8.14-jdk21` runs `gradle installDist` (tests run in the root build, not here); stage `eclipse-temurin:21-jre` runs the start script. `.dockerignore` keeps local build output out.

**Compose.** `broker` mounts `docker/mosquitto.conf` read-only and publishes port 1883. `replay` is built from `./replay`, mounts `./material` read-only at `/data` and depends on `broker`. `REPLAY_PASSES` is not set in the file, so the default is endless and `docker compose run -e` overrides it.

## Risks / Trade-offs

- [QoS 0 messages in flight when the connection drops can be lost] -> Accepted; the recording is QoS 0 and only a restarted broker causes it.
- [Port 1883 is open on all host interfaces without authentication] -> Required (anonymous broker) and acceptable in the trusted network of AS-3.
- [Timer jitter inside a container] -> Absolute deadlines; verify by measuring a full pass against M-1.
- [The bind mount of a path with spaces and an apostrophe may fail] -> Verify with the real project directory.
