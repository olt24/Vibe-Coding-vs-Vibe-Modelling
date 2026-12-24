# Proposal

## Why

The system must be demonstrable and testable without the physical line. SRS ING-6 asks for a replay source that publishes the recording M-1 to the broker with the recorded topics, payloads, order and spacing, and repeats it. Steps 05 to 07 (subscriber, twin synchronisation, monitoring) all need live-looking data, and the replay must travel the same broker path as real messages (ING-7). Building it as an independent program keeps the backend read-only towards the line (CON-3) and lets the deployment decide whether it runs (ING-6).

## What Changes

- Add a standalone Java program `ftdt.replay.ReplayMain` in the backend module. It is not a Spring bean, is not started by the backend and lives outside the scanned package.
- It reads `material/simple_process.csv` (six comma-separated fields, no header, quoted JSON payload with doubled quotes) and publishes every message to the MQTT broker with the recorded topic, the unchanged payload, QoS 1 and the recorded retain flag, in file order.
- It waits the recorded gap between messages, scheduled against an absolute time so that waiting and publishing time does not accumulate as drift; the first message of a pass goes out immediately and the next pass starts without a gap.
- It repeats the file `REPLAY_REPETITIONS` times (default 1,000,000).
- Configuration through `MQTT_BROKER_URL` (default `tcp://localhost:1883`), `REPLAY_FILE` (default `material/simple_process.csv`), `REPLAY_ENABLED` (default true; false logs and exits with code 0) and `REPLAY_REPETITIONS`.
- It survives broker restarts: it reconnects automatically, retries the message that failed (never dropping it) and restarts its schedule from that message.
- It logs start, every pass, connection loss and reconnect through `java.util.logging`.
- Add the Eclipse Paho MQTT v3 client (`org.eclipse.paho:org.eclipse.paho.client.mqttv3:1.2.5`) to the backend build.

## Capabilities

### New Capabilities
- `replay-source`: replay of the recorded M-1 messages to the broker, with recorded order, spacing and retain flags, repetition, configuration, and reconnect behaviour.

### Modified Capabilities

None.

## Impact

- `backend/build.gradle`: new dependency on Paho (already in the local Gradle cache, available on Maven Central); it is included in the Spring Boot jar, from which the program is started via `PropertiesLauncher`.
- `backend/src/main/java/ftdt/replay`: new classes, all `@jsweet.lang.Erased`.
- `backend/src/test/java/ftdt/replay`: unit tests (CSV reading, scheduling arithmetic with a fake clock, configuration, retry behaviour).
- No model, schema, GUI or backend-startup change. The backend does not publish anything.
