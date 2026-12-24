# Design

## Context

The backend is a single Gradle project; the UI is built into its resources. The step 03 subscriber connects to `ftdt.mqtt.url`. M-1 was profiled: 31,911 lines ending in LF, ASCII only, six fields, payloads up to 603 bytes without line breaks, receive times never decreasing, field 6 equal to the difference of consecutive receive times (0.041 s on the first line), 226 s long, at most 432 messages in any one-second window. Some lines record retain `True`.

PLAN.md I-1, I-2 and the Decisions "MQTT broker", "Replay source" and "Containers and deployment" are binding and not repeated.

## Goals / Non-Goals

**Goals:**
- A replay whose parsing, timing and window are testable without a broker or real time.
- A deployment that behaves the same on the three host systems.

**Non-Goals:**
- Resuming a pass after a lost connection.
- Persistence and its volume (step 05), the load generator (step 08), TLS or authentication for the bundled broker.

## Decisions

### Replay structure
Package `com.SE.Vibe.Coding_Base.replay`:
- `Recording` reads the CSV into messages of topic, payload bytes and offset. It reads the file as ISO-8859-1, which maps bytes one to one, so payload bytes come out exactly; topics are then decoded as UTF-8. Offsets use `BigDecimal`, as a `double` cannot hold the receive times to the microsecond. It fails on a line without six fields, with an unterminated quote or a bad number, naming the line. A trailing CR is removed, so a checkout with CRLF replays the same bytes.
- `Replayer` walks the messages and passes. It takes a `Ticker` (monotonic time and sleep) and a `Publisher`, so tests use a simulated clock.
- `AckWindow` allows 1000 unacknowledged messages, using a semaphore; it records the first failure and wakes a waiting publisher.
- `MqttPublisher` wraps Paho's `MqttAsyncClient` with in-flight limit 1000, `MemoryPersistence`, MQTT 3.1.1, a clean session and no will.
- `ReplayMain` reads the environment, waits for the broker and sets the exit code.
It logs to standard output: the stack fixes no logging for a plain Java program, and Compose collects the output.
*Alternative:* put the parser in a shared module for the backend's test helper. Rejected: it would couple the backend's tests to the replay project for a few lines of code.

### Timing
All due times are nanoseconds from one start: message i of pass p is due at `start + p * (lastOffset + firstGap) + offset(i)`. Waiting parks until the due time; a due time already passed publishes at once.

### A lost connection ends the program
With a clean session, Paho forgets unacknowledged messages when the connection drops. Continuing would silently leave a gap, so any failed publication or lost connection ends the program with exit code 1. In Compose, `restart: on-failure` starts it again: it waits for the broker and begins a new pass. After the requested repetitions it exits with 0, which `on-failure` does not restart. A single pass run by hand fails visibly instead of completing incompletely.
*Alternative:* automatic reconnect with a persistent session. Rejected: it needs the publisher to prove what the broker already received, for a test tool whose data repeats anyway.

### Waiting for the broker
Each attempt uses a new client and waits at most 10 s for the connect to complete; an attempt that fails or stays unanswered is closed forcibly, and the next follows after 2 s. This also covers a broker that accepts the socket without answering, which Paho alone waits on for ever (found in step 03). The wait is logged once.

### Images
Each project configures Jib itself: base `eclipse-temurin:21-jre`, an explicit main class (so Jib does not scan classes), and the platform `linux` with the architecture of the JVM that runs Gradle (`amd64` or `arm64`). An x86 JVM on an ARM host would build an x86 image; the README says to use a JDK for the host. `composeUp` runs both `jibDockerBuild` tasks and then `docker compose up -d`. Nothing of this is part of `gradle build`.

### Compose file
The project name is fixed to `ftdt-island1`, so names do not depend on the folder name. Plain `ftdt` was rejected during the work: the development host already had volumes of an unrelated Compose project of that name, and two such projects would share containers, networks and volume names. The two FT-DT images have `pull_policy: never`: they exist only locally. `restart: unless-stopped` for broker and backend, `on-failure` for replay. The backend's URL is `${FTDT_MQTT_URL:-tcp://mosquitto:1883}`; the replay's URL is written literally, so no setting can point it elsewhere. `REPLAY_REPETITIONS` defaults through Compose and can be overridden with `docker compose run -e`.
The Mosquitto image declares `/mosquitto/data` and `/mosquitto/log` as volumes. Left alone, Docker creates two anonymous volumes for each new broker container and `down` keeps them; the checks of this change showed them piling up. Both are mounted as `tmpfs`, as the broker persists nothing and logs to its output.
Switching replay off is documented as editing `.env`, because PowerShell cannot set an environment variable to an empty value.

### Correction to the subscriber of step 03
The full build of this change's verification failed in `MqttSubscriberTest`: stopping the subscriber at the moment its connection was lost left Paho's reconnect thread behind, against the existing requirement "Ingestion runs with the backend". Paho calls the lost-connection callback and starts the timer afterwards on the same thread, so the timer could be started after the stop had cancelled it. Discarding a client now waits, at most 5 s, for the client's other Paho threads to end before cancelling the timer. A test holds Paho's thread in that gap so that the race happens every time. No requirement changes.

## Risks / Trade-offs

- [Replay starts publishing before the backend has subscribed] → harmless for the continuous replay; the AC-1 procedure starts the backend first and checks `connected`.
- [Anonymous broker on port 1883] → accepted: AS-3, trusted local network.
- [Pointing the backend at the line's broker while replay is on would leave replay publishing to the bundled broker only, not mixed into the line] → the replay URL is fixed; the README still says to switch replay off.
- [Cross-platform claim] → only a Windows host with Docker Desktop is available for the check; nothing in the setup is specific to it.
