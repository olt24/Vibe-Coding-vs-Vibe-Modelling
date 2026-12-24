# Design

## Context

M-1 has 31,911 lines; the spacing column sums to 226.3 s (longest gap 14 s); 118 lines carry the retain flag and all were recorded at QoS 0 (the SRS asks for QoS 1 on publish). The backend module hosts plain-Java packages; the frontend transpiler also compiles hand-written backend sources, so new classes carry `@jsweet.lang.Erased`. The backend runs on Spring Boot 3.x at runtime although `gradle.properties` names 2.7.18, so the launcher class name of the plan (`org.springframework.boot.loader.PropertiesLauncher`) must be checked against the real jar. Docker is available; the broker image `eclipse-mosquitto:2` is not yet pulled.

## Goals / Non-Goals

**Goals:** a faithful, drift-free, restart-tolerant replay; testable without a broker; one command line to run it.

**Non-Goals:** subscriber (step 05), container packaging and Compose (deployment step), TLS or authentication (AS-3 trusted network).

## Decisions

- **Split into testable parts** (all in `ftdt.replay`, all `@Erased`): `ReplayMessage` (topic, payload, retain, delay in seconds), `ReplayFile` (CSV parser), `ReplayConfig` (environment to settings), `ReplayClock` (nanoTime and sleep, with a system and a fake implementation), `MessageSink` (publish one message, may throw), `ReplayRunner` (loop, pacing, retry), `PahoSink` (Paho `MqttClient`) and `ReplayMain` (wiring, exit codes).
- **Pacing:** a running target `start + sum of delays`, where the delay of the first message of a pass is 0 (the recorded gap before it belongs to the original capture, and the plan asks for 0 s between passes). Before each message the runner sleeps until the target if it is in the future; if it is already past, it publishes at once. Delays never accumulate because targets are absolute. Alternative (sleep the delay after each publish) rejected: drift.
- **Retry:** when `publish` throws, the runner logs once per outage, sleeps one second on the clock and retries the same message, so nothing is skipped or duplicated. After a successful publish that followed an outage the schedule is re-anchored so the next target is "now" instead of firing a burst to catch up.
- **Paho:** `MqttClient` (blocking) with `MqttConnectOptions` automatic reconnect, clean session true, client id `ftdt-replay`, MQTT 3.1.1; `MqttCallbackExtended` logs `connectionLost` and `connectComplete(reconnect)`. QoS 1 publish waits for the PUBACK; at M-1's peak of 416 messages per second against a local broker that is ample. A failed initial connect is retried every 5 s.
- **Configuration:** `ReplayConfig.from(Map<String,String>)` is pure; `REPLAY_REPETITIONS` must be a positive integer (else exit code 2), `REPLAY_ENABLED` is false only for the case-insensitive text `false`, `MQTT_BROKER_URL` and `REPLAY_FILE` have the defaults of the SRS plan. Constants for defaults live in `ReplayConfig`.
- **Parser reuse:** the step-03 test helper `M1Csv` is replaced by `ReplayFile`, so tests and the program read the recording with one parser.
- **Launch:** `gradle :backend:bootJar` then `java -Dloader.main=ftdt.replay.ReplayMain -cp <boot jar> <PropertiesLauncher class of the jar>`; the launcher class name is taken from the actual jar during implementation and recorded in the project context.
- **Logging:** `java.util.logging` only; one line at start, one per pass, and connection changes.

## Risks / Trade-offs

- [Timing tests slow or flaky] → The runner takes a clock, so tests use a fake clock and finish instantly; real timing is only checked manually against Mosquitto.
- [QoS 1 acknowledgement slows publishing] → Absolute scheduling catches up after slow publishes; measured manually (pass duration about 226 s).
- [Launcher class name differs between Boot versions] → Verified on the built jar before documenting the command.
- [Retained messages remain on the broker] → Expected: M-1 marks 118 messages retained and the replay reproduces that; a restarted subscriber gets the last retained values.
