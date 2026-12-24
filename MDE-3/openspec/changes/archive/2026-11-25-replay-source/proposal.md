# Proposal

## Why

Without the physical line, FT-DT needs a source of MQTT data: the recording M-1 must be published to the broker with its recorded topics, payloads, order and spacing, so that the live-twin pipeline (steps 05 and later) can be developed, demonstrated and accepted (AC-1). The replay source is also the only publisher in the system, because the backend itself must never publish (CON-3).

## What Changes

- New standalone Java program `ftdt.replay.ReplayMain` in the backend module, outside the Spring scan and not started by the backend, run in its own process or container.
- It reads M-1 (six CSV fields per line, payload as quoted JSON with doubled quotes) and publishes every message unchanged, in file order, to an MQTT 3.1.1 broker with QoS 1 and the recorded retain flag.
- Messages are spaced by the recorded "seconds since previous message", scheduled against absolute time so that no delay accumulates.
- The file is repeated `REPLAY_REPETITIONS` times (default 1,000,000) without a gap between passes.
- Configuration from the environment: `MQTT_BROKER_URL` (default `tcp://localhost:1883`), `REPLAY_FILE` (default `material/simple_process.csv`), `REPLAY_ENABLED` (default true), `REPLAY_REPETITIONS`.
- `REPLAY_ENABLED=false` logs that the replay is disabled and exits with code 0.
- It survives broker restarts: it reconnects and continues with the message it could not publish.
- Logging via `java.util.logging`: start, pass number per pass, connection loss and reconnect.
- The Paho MQTT v3 client is added as a backend dependency.

## Capabilities

### New Capabilities
- `replay-source`: publishing the recording M-1 to an MQTT broker as a stand-in for the physical line, with recorded content, order, spacing and repetition.

### Modified Capabilities

(none)

## Impact

- Backend: `backend/build.gradle` (dependency `org.eclipse.paho:org.eclipse.paho.client.mqttv3:1.2.5`), new package `ftdt.replay` (`@jsweet.lang.Erased` classes), new tests; the test-only `M1Csv` reader of step 03 is replaced by the production parser.
- No model, schema or frontend change.
- Covers ING-6. Prepares ING-7 (same path as live messages) and the Docker Compose `replay` service later.
- Out of scope: the subscriber in the backend (step 05) and container packaging (deployment step).
