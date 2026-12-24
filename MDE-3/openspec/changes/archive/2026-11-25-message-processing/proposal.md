# Proposal

## Why

The digital twin must turn MQTT messages into live-twin values. The rules (topic split, JSON payload, Table 3.1 mappings, error handling) are independent of the broker and the database, so they can be built and proven first as pure Java against the recording M-1. Later steps (MQTT subscriber, live-twin sync) then only wire this core to the outside. Reliability (REL-1) and arrival-order semantics (ING-5) are decided here.

## What Changes

- New pure-Java message processing in `ftdt.ingest`: `MessageProcessor.process(topic, payload, arrival)` applies one message to an in-memory `TwinState` of the six machines and never throws.
- Topic and payload validation per ING-2, ING-3, ING-4: topics with fewer than 7 segments, non-JSON payloads, payloads without a usable `value`, unknown machines, signals not in Table 3.1 for the machine type, and values of the wrong type are ignored (and logged where the SRS asks for it).
- Table 3.1 attribute rules for all five machine types, including `state` from `isExecuting`, colour from `command`, branch from the ejector signals, encoder conversions and the gripper-position rules.
- `TwinState` keeps per machine the Table 3.1 values, `timestamp`, a counter of `state` transitions and a "changed since last read" marker, readable as immutable copies for later flushing.
- Tests: all 31,911 lines of M-1 in file order give the final twins of Table 7.1 and the transition counts of AC-1; edge-case tests for every ignore rule.
- No MQTT, no database access and no UI in this change.

## Capabilities

### New Capabilities
- `message-processing`: how one MQTT message (topic and payload) updates the in-memory live-twin state, which messages are ignored, and the guarantee that processing never fails.

### Modified Capabilities

(none; `live-twin-registry` supplies the machine catalog and is used unchanged)

## Impact

- Backend: new classes in `ftdt.ingest` (`MessageProcessor`, `TwinState`, `TwinValues`, outcome type), marked `@jsweet.lang.Erased`; new tests under `backend/src/test/java/ftdt/ingest` including a small M-1 CSV reader for tests.
- No model change, no schema change, no frontend change.
- Uses Jackson (already on the classpath) and the generated enums `MachineState`, `Colour`, `Branch`, `GripperPosition`.
- Covers ING-2, ING-3, ING-4, ING-5, REL-1, AS-1, AC-1.
