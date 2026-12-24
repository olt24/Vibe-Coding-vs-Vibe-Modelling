# Proposal

## Why

The broker receives the replay of the line and the backend knows its machines, but the two are not connected. Before signals can change a monitored machine (step 05), the backend has to subscribe to the broker, survive its absence, and turn raw messages into events it can trust.

## What Changes

- Connect the backend to a configurable MQTT broker and subscribe to a configurable topic filter, again after every reconnect.
- Retry a failed or lost connection with a configurable interval and a limited number of consecutive attempts, then keep running without a broker. The backend starts without one.
- Turn each message into an accepted, typed signal event of a registered machine, ignore expected foreign traffic, and reject oversized or invalid payloads without affecting later messages.
- Hand the events in arrival order to a single consumer through an unbounded queue. This step only receives them; applying them to machines is step 05.
- Never publish: the backend has no way to command the line. No setting appears in the UI.
- Document the connection settings and how to override them.

## Capabilities

### New Capabilities

- `line-ingestion`: How the backend receives the line's messages: the broker connection and its recovery, which messages and payloads are accepted as signal events, their delivery in order, and the read-only stance towards the line.

### Modified Capabilities

None. `line-replay` (broker and replay) and `machine-registry` (which machines exist) are used unchanged.

## Impact

- `backend/`: new ingestion code, five new properties `dtps.mqtt.*`, new dependency HiveMQ MQTT client 1.3.3; the server application starts the connection after registering the machines.
- Running DTPS with live data now needs the broker; starting, building and testing do not.
- The broker test needs `docker compose up -d broker` and is skipped without it.
- No model or UI changes.
- Requirements covered: ING-3, ING-4, ING-5, REL-1, REL-2, MAI-1 (connection settings), AS-1, CON-3.
