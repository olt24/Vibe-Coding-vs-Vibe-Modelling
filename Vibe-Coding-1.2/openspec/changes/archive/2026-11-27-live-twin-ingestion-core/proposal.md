# Proposal

## Why

FT-DT mirrors the line from its MQTT data, but the backend has no model of the machines yet. PLAN.md step 02 (`live-twin-ingestion-core`) builds the six live twins and the one path that every MQTT message will take into them, before a broker is connected.

Covers: ING-2, ING-3, ING-4, ING-5, REL-1, AS-1, AC-1. Depends on: step 01.

## What Changes

- Six live twins, one per machine, each with `machineName`, `state`, `timestamp` and the type-specific attributes of SRS Table 3.1 with their initial values.
- One message processor, `process(topic, payload, arrivalTime)`, that filters messages (ING-2 to ING-4), applies the Table 3.1 rules (ING-5, PLAN.md I-3 and I-4), counts received, applied and ignored messages and never throws (REL-1).
- A notification to registered listeners when a twin's state or an attribute value changes.
- `GET /api/twins` returns the six twins in process order.
- JUnit tests, including a reader for recording M-1 and the AC-1 check against SRS Table 7.1 and the state change counts.

Out of scope: the MQTT connection and the counters in `GET /api/status` (step 03), the replay source (step 04), storing and restoring twins (step 05), WebSocket push and UI (step 06).

## Capabilities

### New Capabilities

- `message-ingestion`: which incoming messages FT-DT accepts, ignores or logs, how they are counted, and that no message can disturb the processing of later ones.
- `live-twins`: the six live twins, their attributes and update rules, change notification, reading them over the API, and their expected values after recording M-1.

### Modified Capabilities

None. `backend-api` keeps its requirements; the twin endpoint belongs to `live-twins`.

## Impact

- New packages `twin/` and `ingestion/`; a new controller in `web/`.
- New API: `GET /api/twins`.
- No new dependencies. JSON parsing uses the Jackson library that the web starter already brings.
- The tests read `material/simple_process.csv`, which must be present in the checkout, also in CI. `material/` is not changed.
- `build.gradle`: the recording is declared as an input of the `test` task.
