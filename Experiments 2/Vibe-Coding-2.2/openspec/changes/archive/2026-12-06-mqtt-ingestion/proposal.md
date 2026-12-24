# Proposal

## Why

The monitored machines (step 04) only change when MQTT messages from the line, or from the replay source (step 03), are applied to them. This step connects the backend to the broker and applies every rule of Table 3.1, so the digital twin mirrors the line (ING-3 to ING-7, REL-1, REL-2).

## What Changes

- Add Eclipse Paho 1.2.5 to the backend; connect to a configurable broker URL, client ID and topic filter (properties `dtps.mqtt.*`, overridable by `config/application.properties`); startup succeeds without a broker.
- Supervise the connection: after a failed or lost connection retry every configured interval up to a configured number of consecutive retries, and subscribe again after reconnecting.
- Queue incoming messages (unbounded FIFO) and process them on one ingest thread in arrival order.
- Parse topics (ING-4) and payloads (ING-5), apply every Table 3.1 rule to the matching machine type, persist each changed machine, and call an accepted-message hook per accepted message (for step 06).
- Invalid or unexpected messages are logged and never affect later ones.
- Gradle `test` sets `dtps.mqtt.enabled=false`.

## Capabilities

### New Capabilities
- `mqtt-ingestion`: broker connection with reconnect, message queue, topic and payload parsing, and the Table 3.1 update rules.

### Modified Capabilities

## Impact

- New package `ingestion` and dependency Paho in `build.gradle`; `application.properties` gets the `dtps.mqtt.*` defaults; tests (including all of M-1 for AC-1 and the AC-3 sequence).
- `GET /api/machines` now shows changing values; no other API change. No publishing code (CON-3). No counters or health score (step 06).
- Covers SRS: ING-3, ING-4, ING-5, ING-6, ING-7, REL-1, REL-2, MAI-1, CON-3, AS-1, AC-1, AC-3.
