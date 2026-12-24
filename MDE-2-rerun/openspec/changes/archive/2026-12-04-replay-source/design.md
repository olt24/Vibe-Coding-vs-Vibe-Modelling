# Design

## Context

M-1 holds 31,911 LF-terminated ASCII lines with six fields; all have QoS 0, 118 are retained. The gaps after the first line sum to 226.29 s; the peak rate is 416 messages per second. The backend boot jar is built by the Spring Boot 2.7.18 plugin, so `org.springframework.boot.loader.PropertiesLauncher` can start another main class from it. The boot jar's main class stays `ftdt.FtdtServerApplication`.

## Goals / Non-Goals

**Goals:** a plain Java program with testable reading and timing; faithful spacing; robustness against broker restarts.

**Non-Goals:** subscribing, containers, replaying to the physical line's broker (the operator must point it at a test broker, since FT-DT sends nothing to the line, CON-3).

## Decisions

1. **Package `ftdt.replay`**, outside `scanBasePackages`, no Spring: `RecordedMessage`, `RecordingReader` (quoted CSV, strict six fields, errors name the line), `ReplayConfig` (from an environment map), `Replayer` (timing, behind a `ReplayClock` and a `MessageSink` interface), `MqttSink` (Paho) and `ReplayMain`.

2. **Absolute schedule:** the due time of a message is the pass start plus the sum of the gaps since then, accumulated in nanoseconds. The first line's gap is ignored and a new pass starts at the due time of the previous last message (interpretation 14). Sleeping per gap was rejected because delays add up.

3. **Resume after interruption:** if the sink had to wait for the broker, it reports so and the schedule is re-anchored at the current time. Keeping the old schedule was rejected: the backlog of a longer outage would be sent as a burst, losing the recorded spacing. Small scheduling delays are caught up.

4. **Asynchronous publishing** with `MqttAsyncClient` and up to 1000 messages in flight: waiting for every QoS 1 acknowledgement would make the spacing depend on network latency (416 messages per second at peak). A full window makes the sink wait briefly.

5. **Reconnection:** `cleanSession=false` with in-memory persistence, so unacknowledged messages are sent again; Paho's automatic reconnect with at most 5 s delay; the first connection is retried every 5 s. While disconnected the sink retries the same message. After a reconnect it first waits until earlier messages are acknowledged, so file order holds. QoS 1 allows duplicates.

6. **Settings:** `REPLAY_ENABLED` accepts `true` or `false` (any case); `REPLAY_REPETITIONS` must be a positive integer. The client id is `ftdt-replay`; two replay sources on one broker would displace each other.

7. **Recording in memory:** the whole file (about 5 MB) is read once, so file access cannot disturb the timing.

## Risks / Trade-offs

- [QoS 1 can deliver a message twice around a reconnect] → inherent in QoS 1; twin updates are idempotent apart from transition counts.
- [Sleep granularity of the operating system delays single messages by some milliseconds] → the absolute schedule prevents accumulation.
