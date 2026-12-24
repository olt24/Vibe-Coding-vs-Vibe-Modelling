# Design

## Context

The backend subscribes to `PLC/#` and needs no change. M-1 is 31,911 lines of plain ASCII with six fields; one pass spans 226.3 s, the busiest second has 416 messages, and field 6 equals the difference of consecutive field 5 values. PLAN.md I-1, I-2 and the Decisions "MQTT broker", "Replay source" and "Containers and deployment" are binding. This development host already has images tagged `ftdt-backend:latest` and `ftdt-replay:latest` built by another project, and Compose projects with `ftdt` volumes. See proposal.md for motivation.

## Goals / Non-Goals

**Goals:** a faithful replay that is testable without Docker or a real broker; a deployment that touches nothing outside this project.

**Non-Goals:** load generation, TLS, authentication on the bundled broker, multi-architecture images, health checks.

## Decisions

### Replay structure (package `com.SE.Vibe.Coding_Base.replay`)
- `Recording` reads the file as ISO-8859-1, so every byte survives unchanged: the payload is those bytes without CSV quoting, and the topic is its bytes decoded as UTF-8. It keeps each message's offset from the first line in nanoseconds (parsed with `BigDecimal`) and the pass gap. A malformed line is reported with its number.
- `Replayer` is the whole control logic, written against two small interfaces: `Link` (connect, publish with an acknowledgement callback, lost?, close) and `Ticker` (monotonic time, sleep). Message number `n` is line `n mod size` of pass `n / size`; its due time is `base + pass × (duration + gap) + offset`, so nothing accumulates.
- A window holds the numbers of unacknowledged messages, at most 1000. The replayer waits for room. When the link is lost, it takes the oldest unacknowledged number, opens a new connection, sets `base` so that this message is due now, and goes on from it. Acknowledgements of an old connection are ignored.
- `PahoLink` implements `Link`: a new `MqttAsyncClient` per connection (MQTT 3.1.1, clean session, memory persistence, `maxInflight` 1000, no automatic reconnect, client ID `ftdt-replay-` plus random digits shortened to 23 characters), QoS 1, retain false. Connecting retries every 2 s without limit. An unusable URL is a configuration error.
Alternative: Paho's automatic reconnect — rejected: with a clean session the unacknowledged messages are lost, and the replayer would not know which to resend.
Alternative: scheduling by the spacing between messages — rejected, delays would add up.

### Tests
`Replayer` is tested with a fake `Link` and a virtual `Ticker`, so order, due times, the window and recovery are exact and instant. Parsing is checked on all lines by rebuilding each original line from the parsed fields. `PahoLink` is tested against the backend's `FakeBroker` test class, shared into the replay test source set and extended to acknowledge and record client publishes. The backend gets a test that its sources and runtime classpath contain nothing of the replay.

### Images
Jib 3.4.2 in both projects, `jibDockerBuild`, base `eclipse-temurin:21-jre`, platform `linux/<host architecture>` (`amd64` or `arm64`), explicit main class. Names are `ftdt-backend` and `ftdt-replay` with the tag `vibe-coding-3`.
Jib dates files to 1970 by default. Spring answers conditional requests from that date, so a browser could keep an old `index.html` after an upgrade; therefore files get the build time.
Alternative: the default `latest` tag — rejected: it would silently re-point images that another project on the same host owns.

### Compose
`compose.yaml` sets no project name, so the project is named after the directory and its volumes cannot collide with a project called `ftdt`. The own images use `pull_policy: never`, so that a missing image is an error and is never fetched from a public registry. The backend's broker settings are `${FTDT_MQTT_URL:-tcp://mosquitto:1883}` and empty-default credentials; the replay's broker URL is a literal. `REPLAY_REPETITIONS` defaults to 1000000. The replay restarts only on failure, so it stays stopped after exit code 0. The broker image declares `/mosquitto/data` and `/mosquitto/log` as volumes, so each new broker container created two anonymous volumes, and `down` without `-v` left them behind (seen during integration); both are mounted as `tmpfs`, as the broker keeps nothing. `composeUp` is an `Exec` task for `docker compose up -d` that depends on both `jibDockerBuild` tasks.

## Risks / Trade-offs

- [At start-up the replay may publish before the backend has subscribed; those messages are lost] → harmless in continuous replay; the acceptance run starts the replay only after the backend is connected.
- [At-least-once delivery can repeat messages after a reconnect] → twins take the latest value; the counts then include the repeats.
- [Ports 1883 and 8080 are open on all host interfaces without authentication] → required for a trusted local network; documented.
- [Little free memory on the development host] → run builds and containers one after the other.

## Migration Plan

Not needed: first deployment. `docker compose down` removes the containers; `-v` also removes this project's volumes.
