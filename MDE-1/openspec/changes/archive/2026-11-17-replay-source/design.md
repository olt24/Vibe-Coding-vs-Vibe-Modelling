# Design

## Context

Step 03 delivered `ftdt.ingest`. The replay source is its counterpart on the sending side and shares nothing with it at run time: it is its own JVM, started from the same Spring Boot jar through `PropertiesLauncher` (`-Dloader.main=ftdt.replay.ReplayMain`). The jar already contains `PropertiesLauncher` and `BOOT-INF/lib`. `FtdtServerApplication` scans only `ftdt.service` (plus the RTE packages), so `ftdt.replay` is never scanned. Backend sources are scanned by the JSweet transpiler, hence `@jsweet.lang.Erased` on every class. See proposal.md for motivation.

Facts from exploring M-1: 31,911 rows, six fields each, no topic contains a comma; every recorded QoS is 0 (not used), 118 rows carry retain True (one per distinct topic, used); gaps sum to 226.29 s without the first row, the largest is 14.1 s, 23,503 messages are less than 1 ms apart, peak rate is 416 messages per second. Paho 1.2.5 is in the local Gradle cache and on Maven Central. The Docker daemon is stopped on the development machine and no native Mosquitto exists.

## Goals / Non-Goals

**Goals:**
- A replay whose pacing arithmetic, parsing, configuration and retry logic are unit-testable without a broker or real time.
- Faithful messages: topic, payload bytes, retain flag, order and spacing as recorded.

**Non-Goals:**
- Subscribing, the backend side (step 05), Docker Compose service and image (step 23), authentication or TLS (AS-3, trusted network).

## Decisions

1. **Package and classes** (all `@jsweet.lang.Erased`, plain Java): `RecordedMessage` (topic, payload, retained, gap in nanoseconds), `RecordingReader` (parse a file or lines), `ReplayConfig` (environment to settings, reading through a `Function<String,String>` so tests need no real environment), `Clock` (`nanoTime()`, `sleepNanos(long)`), `MessageSink` (`publish(RecordedMessage)`, `awaitConnected()`), `ReplayPlayer` (passes, spacing, retry) and `PahoMessageSink` plus `ReplayMain` (wiring, exit codes). Alternative: one class; rejected because the spec's scenarios (spacing, no drift, retry) need a fake clock and a fake sink.
2. **Pacing in integer nanoseconds.** Each gap is converted once with `Math.round(seconds * 1e9)`. The target time of message n is `anchor + sum of gaps up to n`, held as a `long` running offset, so there is no floating-point drift. Before publishing, `remaining = target - clock.nanoTime()`; if it is above 1 ms the player sleeps for `remaining`, otherwise it publishes at once. This keeps the 23,503 near-zero gaps free of per-message sleeps and lets a late message catch up on its own. Alternative: sleep the gap after each publish; rejected, it accumulates drift (spec: no drift).
3. **Pass boundaries.** The first message of a pass has offset 0 and is published immediately; the next pass starts with a fresh anchor at the moment it begins, which realises the zero gap between the last and the first message. The gap column of the first row is ignored (it describes the time before the recording).
4. **Synchronous Paho `MqttClient`, QoS 1.** `publish` blocks until the broker acknowledges, which gives natural back-pressure and avoids the "too many publishes in progress" error of the asynchronous client under bursts. The mean rate is about 141 messages per second and the peak 416, far within what a local broker acknowledges per second. Alternative: `MqttAsyncClient` without waiting; rejected for the in-flight limit and for loss of ordering guarantees on errors.
5. **Reconnect and retry.** The client is created with automatic reconnect and `cleanSession=true` (the replay has no subscription state to keep). A failed publish (`MqttException`) is logged, the player calls `sink.awaitConnected()`, which waits in short steps until the connection is back, then re-anchors (`anchor = now - offsetOfThisMessage`) and publishes the same message again. No message is skipped and no burst follows a long outage. Connection loss and reconnect are logged from the client's callback. The initial connect is also retried every 5 s until it succeeds, so the replay can start before the broker.
6. **Configuration and exit codes.** `REPLAY_ENABLED=false` (case-insensitive) logs and exits 0 before any file or network access. An unreadable recording is reported with file and line and exits 1 before connecting. Passes complete with exit 0. `MQTT_BROKER_URL`, `REPLAY_FILE`, `REPLAY_REPETITIONS` are read once at start; an invalid number for the repetitions falls back to the error path (exit 1) rather than a silent default.
7. **Recording is parsed completely at start** into memory (31,911 small messages) so format errors surface before the first publish and each pass needs no I/O. The parser is a small hand-written state machine for quoted fields with doubled quotes; no CSV library is added.
8. **Client id** is `ftdt-replay` plus a random suffix so a second replay does not evict the first.

## Risks / Trade-offs

- [Retained messages] 118 rows carry the retain flag, so the broker keeps those values after the replay stops. They are stale snapshots but harmless; documented in the run notes.
- [Sleep granularity on Windows is about 1 to 15 ms] The 1 ms threshold plus catch-up scheduling keeps the long-run timing exact even if single sleeps overshoot; short-term jitter is accepted.
- [No broker for the manual check] The Docker daemon is stopped. The manual task starts Docker Desktop; if that is impossible, the pacing, retry and parsing are still fully covered by unit tests with fakes and only the broker round trip is reported as not verified.
- [Replay and live data mixed on one broker] Intended by the SRS; deployment decides whether the replay runs (`REPLAY_ENABLED`).
- [Large `REPLAY_REPETITIONS`] The default 1,000,000 passes is effectively endless; the program ends only when stopped.
