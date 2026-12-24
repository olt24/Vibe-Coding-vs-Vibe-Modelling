# Proposal

## Why

FT-DT mirrors the six machines of the line from their MQTT messages, but it has no twins and no message handling yet. Ingestion (step 03), persistence, monitoring and replay all build on one processor with exactly the SRS rules, so it comes next (PLAN.md step 02).

## What Changes

- Add six live twins with `machineName`, `state`, `timestamp` and the attributes, initial values and rules of SRS Table 3.1.
- Add one message processor, `process(topic, payloadBytes, arrivalTime)`, that every MQTT message will go through (ING-2 to ING-5, I-3, I-4). It never fails on any input (REL-1), counts received, applied and ignored messages, and notifies listeners when a state or attribute value changes.
- Add `GET /api/twins`.
- Add tests, including a helper that feeds the recording M-1 (`material/simple_process.csv`) to the processor and checks AC-1.

Out of scope: the MQTT client and exposing the counters (step 03), replay (step 04), snapshots (step 05), push and UI (step 06 onwards).

## Capabilities

### New Capabilities

- `live-twins`: the six live twins, their attributes, how each signal changes them, and how they are read.
- `message-ingestion`: how a received message is parsed, filtered, applied, counted and announced, and what happens with invalid input.

### Modified Capabilities

None.

## Impact

- Code: new backend packages `twin/` and `ingestion/`, a controller in `web/`, new JUnit tests.
- API: new `GET /api/twins`.
- Dependencies: none added; JSON parsing uses the Jackson library that Spring Web already brings.
- Covers: ING-2, ING-3, ING-4, ING-5, REL-1, AS-1, and AC-1 for the processor (the replay part of AC-1 follows in step 04).
