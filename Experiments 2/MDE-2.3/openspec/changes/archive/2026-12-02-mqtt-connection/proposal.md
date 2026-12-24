# Proposal

## Why

The replay publishes the recorded line data to the broker and the backend knows the machines, but the two are not connected. Build step 04 of `PLAN.md` connects the backend to the broker and turns raw messages into accepted, typed signal events, which monitoring builds on next.

## What Changes

- The backend connects to a configurable MQTT broker, subscribes to the configured topic filter, retries after failures within a configurable limit and subscribes again after reconnecting.
- Topics and payloads are checked; only messages of registered machines with a usable payload become signal events, which one consumer processes in arrival order.
- Invalid and foreign messages are ignored and logged without affecting later ones.
- The backend only reads: it publishes nothing and offers no command towards the line.
- Connection settings are added to `application.properties`; the UI shows none of them.
- Backend log lines carry a time.

## Capabilities

### New Capabilities

- `line-ingestion`: how DTPS receives the line's messages: connection and recovery, which messages are accepted, what they carry, in which order they are processed, and that DTPS never publishes.

### Modified Capabilities

None.

## Impact

- Covers SRS requirements ING-3, ING-4, ING-5, REL-1, REL-2, MAI-1 (connection settings), AS-1 and CON-3.
- Changed: `backend/build.gradle` (HiveMQ MQTT client 1.3.3), `backend/src/main/java/dtps/`, `application.properties`, `README.md`, backend tests.
- Accepted events are not yet applied to the monitored machines; that is step 05.
- The broker test needs the Compose broker and is skipped without it. The normal build needs no Docker.
