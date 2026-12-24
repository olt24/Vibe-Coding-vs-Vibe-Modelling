# Design

## Context

See proposal.md. The backend already ingests from any MQTT broker (step 03). A read-only profile of M-1 shows: 31,911 lines; receive times never decrease and agree with field 6; one pass spans 226.29 s with pauses of up to 14.1 s; at most 416 messages in a calendar second and 432 in any one-second window; every line has QoS 0, retain is mixed; payloads are ASCII of at most 625 characters. PLAN.md I-1, I-2 and the Decisions "MQTT broker", "Replay source" and "Containers and deployment" are binding. Step 05 adds the backend's `/data` volume; step 08 adds a load generator to `replay`.

## Goals / Non-Goals

**Goals:** a replay whose timing and delivery can be tested without a broker installation or real waiting, and a deployment that behaves the same on all three operating systems.

**Non-Goals:** speeding up or filtering the replay, TLS or login on the bundled broker, health checks, publishing images to a registry.

## Decisions

**Parts of the replay** (package `com.SE.Vibe.Coding_Base.replay`): `ReplaySettings` from the environment; `Recording`, which reads the whole file into memory before connecting, so that a bad line is reported before anything is published; `Replayer`, which owns the timetable and uses a clock interface and a sink interface; `MqttPublisher`, the sink on Paho; `ReplayMain`, which wires them and returns the exit code. Logging uses SLF4J Simple 1.7.10. The module shares no code with the backend, in either direction.

**Parsing.** One regular expression with possessive quantifiers matches the six fields; doubled quotes in the payload become single ones, and the payload is encoded as UTF-8. Receive times are read as decimal numbers and kept as whole nanoseconds since the first line, avoiding floating-point error in large Unix times. A general CSV library would be a new dependency for one fixed format.

**Timetable.** Message i of pass p is due at `start + p × (last offset + gap) + offset(i)`, computed from the monotonic clock. `start` is taken after the first connection. The sink's send call returns how long it had to wait for a lost connection, and the replayer moves `start` by exactly that amount. Ordinary delays are not added, so they do not accumulate; an outage does not end in a burst. This reads the plan's "absolute start time" as protection against drift, while keeping the recorded spacing that ING-6 requires. Alternative: never move the start; rejected, because an hour's outage would then release hundreds of thousands of messages at once.

**Delivery.** Paho `MqttAsyncClient` with `MemoryPersistence`, `maxInflight` 1000 and `cleanSession` false. When Paho reports that the limit is reached, the publisher waits and retries the same message; it relies on Paho's own accounting instead of a second counter that could drift from it. Reconnecting is the publisher's own loop with a 1 s pause, not Paho's automatic reconnect (which step 03 showed to leave a timer thread). With a persistent session, Paho sends unacknowledged messages again after reconnecting, so a broker interruption causes at-least-once delivery, not loss. Before disconnecting, the publisher waits until no delivery is pending. The client identifier is `ftdt-replay-` plus random hex digits.

**Tests of the publisher.** A small broker in the replay's test sources accepts one publisher, records topic, payload and flags, acknowledges, can delay acknowledgements and can drop the connection. It checks the real Paho behaviour, including redelivery, without Docker. The backend's stand-in broker serves subscribers and lives in another project's test sources, so it is not reused. Timing is tested with a fake clock, so no test waits 226 s.

**Images.** The Jib plugin is declared once in the root build and applied to both projects. Both use base `eclipse-temurin:21-jre`, platform `linux/amd64` or `linux/arm64` according to the host's `os.arch`, and tag `latest`. Jib builds into the local Docker daemon; no Dockerfile is needed. `composeUp` depends on `:jibDockerBuild` and `:replay:jibDockerBuild` and then runs `docker compose up -d` in the project directory.

**Compose file.** `ftdt-backend` and `ftdt-replay` have `pull_policy: never`: they exist only locally, and Compose would otherwise look for those names on Docker Hub. The backend's `FTDT_MQTT_URL`, user name and password come from the host environment or `.env`, with the bundled broker as default. The replay's broker address is written literally into the file, so no setting can aim it at the line (I-1). `REPLAY_REPETITIONS` can be set for a single run. The recording is mounted read-only. The broker and backend restart unless stopped; the replay does not restart, so that it stays ended after its passes.

**Project name.** `compose.yaml` sets no `name`, so Compose derives it from the folder. A fixed name such as `ftdt` could coincide with another project on the same host, and `down` would then act on that project's containers. Found during implementation: the development host already holds volumes of a project named `ftdt`.

**Broker configuration.** As fixed in the PLAN.md Decision, plus nothing else: one listener on 1883, anonymous access, the two queue limits.

## Risks / Trade-offs

- [Ports 1883 and 8080 are reachable from the local network without login] → accepted by AS-3 and stated in `README.md`.
- [The replay can publish before the backend has subscribed, and those messages are lost to it] → it repeats continuously; the one-pass check starts the backend first.
- [Confirmed during implementation: with `COMPOSE_PROFILES` emptied while the system runs, `docker compose down` leaves the replay running and cannot remove the network, because Compose ignores services of inactive profiles] → inherent in the profile switch the plan fixes. `README.md` says to stop the system before changing the setting and names `docker compose --profile replay down`, verified to remove everything; the deployment spec states the condition.
- [Jib 3.4.2 predates the current Docker release] → the live check exercises it; a failure there would show at once.
- [After a broker restart without persistence, redelivered messages can arrive twice] → harmless for the twins, which take the latest value.
