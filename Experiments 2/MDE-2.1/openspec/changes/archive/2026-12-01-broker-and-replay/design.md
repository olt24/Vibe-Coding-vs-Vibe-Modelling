# Design

## Context

See proposal.md for motivation. The "Broker", "Replay source", "Replay timing" and "Broker tests" decisions of `PLAN.md` and Interpretation I-13 apply and are not repeated.

Measured on `material/simple_process.csv`: 31,911 lines, ASCII, `\n` line ends with a final newline, no header, no field spanning lines. Every line has six fields; only the payload is quoted. All QoS values are 0. 118 messages have the retain flag, one per distinct topic. Receive times never decrease; one pass spans 226.288 s with a longest gap of 14.08 s. The sixth field of line 1 is 0.041 s.

The root `build.gradle` applies Maven repositories to all subprojects and makes the root `build` depend on every subproject's `build`.

## Goals / Non-Goals

**Goals:**

- A replay whose fidelity (content, order, spacing) is verified against the recording, not assumed.
- Timing and retry logic that is testable without a broker or real waiting.

**Non-Goals:**

- Any backend subscription or ingestion (step 04 onwards).
- Pausing, seeking, speed control or a configurable recording format.
- Broker authentication or TLS (AS-3: trusted network).

## Decisions

**Four small classes in package `dtps.replay`.** A parser that turns lines into messages; a replayer that owns timing, looping and retry; two narrow interfaces for what the replayer touches, a publisher and a clock; and a main class that reads the environment and plugs in the HiveMQ publisher and the system clock. With a fake publisher and clock, tests run a whole pass instantly. Alternative: one class using the client and `Thread.sleep` directly; rejected as untestable.

**Own parser, no CSV library.** One line is one message. Fields are separated by commas; a quoted field may contain commas and doubled quotes. Anything else (wrong field count, unterminated quote, text after a closing quote, retain other than `True`/`False`, QoS other than 0–2, non-numeric or decreasing times) is an error naming the line. The whole file is parsed before connecting, so a bad line publishes nothing. The payload is kept as the UTF-8 bytes of the unquoted field; the file is decoded strictly, so no byte can be silently replaced. Offsets from line 1 are computed from the decimal text with `BigDecimal`, in nanoseconds.

**Absolute deadlines on a monotonic clock.** Message i is due at pass start + offset i. An overdue message is published at once. The next pass starts at the previous pass start + the last offset + the sixth field of line 1, so passes do not accumulate drift either. Wall-clock time is not used.

**HiveMQ blocking MQTT 3.1.1 client.** Publishing blocks until the client has handed the message over, so order is kept and no unbounded queue builds up. Alternative: the async client; rejected because it needs its own ordering and back-pressure handling.

**Explicit reconnect, not the client's automatic one.** Connecting is retried every second, indefinitely, with one log line per failure reason change and a periodic reminder rather than one line per attempt. When a publish fails, the replayer reconnects, shifts the pass start by the time lost, and publishes the same message again. Only successful publishes are counted. Alternative: automatic reconnect with client-side queueing; rejected because queued messages would arrive as a burst and the count would no longer mean "published". REL-2's limit of 5 attempts is a backend requirement and does not apply here.

**End of a single pass.** The client disconnects cleanly before the program exits, then the count is logged and the exit code is 0.

**Settings.** `REPLAY_FILE` defaults to `/data/simple_process.csv`, where Compose mounts the recording, matching the container-oriented default of `MQTT_URL`. `MQTT_URL` accepts `tcp://host:port`; the port defaults to 1883. Log lines go to standard output so `docker compose logs` shows them.

**Docker.** `replay/Dockerfile` builds with `gradle installDist` in a first stage and runs the installed distribution in a second; both stages use `gradle:8.14-jdk21`. The build context is `replay/`, so `replay/settings.gradle` and the repository declaration in `replay/build.gradle` make it self-contained. The image build runs no tests; `gradle build` does, where the recording is available. Compose mounts the recording read-only and gives the replay service no restart policy, so a single pass stays ended. Environment values are not fixed in the Compose file except `REPLAY_FILE`, so `docker compose run -e REPLAY_LOOP=false` overrides the default.

**Broker tests.** One JUnit test publishes a few recorded lines through the real publisher to `127.0.0.1:1883` under a topic prefix of its own, so a running replay cannot disturb it, and checks content, order and retain flags. It is skipped by assumption when no broker is reachable, and removes its retained messages afterwards.

**End-to-end fidelity check.** A live MQTT 3.1.1 subscriber always sees retain flag 0, so the check subscribes with MQTT 5 "retain as published" and compares one full pass with the recording: count, order, topic, payload bytes, QoS, retain flag and timing. It is a one-off verification, not part of the build.

## Risks / Trade-offs

- [With QoS 0, a message handed to the client just before the connection drops can be lost without an error] → Inherent in the recorded QoS, which must be kept; a normal single pass is verified to deliver all messages.
- [Scheduling jitter on Windows or in a container makes very short gaps (down to well below 1 ms) inexact] → Deadlines are absolute, so errors do not add up; the end-to-end check reports the observed deviation.
- [`gradle:8.14-jdk21` is a large run-time image] → Accepted: `PLAN.md` names this image and no second image is introduced.
- [Docker is needed for the "Done when" check but not for the build] → The broker test skips without it.
