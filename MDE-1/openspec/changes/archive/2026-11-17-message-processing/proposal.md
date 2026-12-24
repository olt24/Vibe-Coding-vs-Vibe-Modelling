# Proposal

## Why

The backend must turn MQTT messages into live-twin values. Before any broker, database or UI is involved, the rules of SRS Table 3.1 and requirements ING-2 to ING-5 and REL-1 need to exist as pure, testable logic, so that the subscriber (step 05) and the twin synchronisation (step 06) only have to move data. The recording M-1 already contains everything needed to check the rules against SRS Table 7.1 and AC-1.

## What Changes

- Add pure Java message processing in `ftdt.ingest`: a `MessageProcessor` that applies one message (topic, payload, arrival time) to an in-memory `TwinState` and never throws.
- Topic and payload handling: topics with fewer than 7 segments are ignored; machine name is segment 4, signal name is segment 7; the payload must be a JSON object with a `value` that is boolean, number or string; unknown machines, signals not listed for the machine type, and values of the wrong type are ignored (type errors are logged, unknown signals only counted); accepted messages update the twin in arrival order and set its `timestamp` to the arrival time.
- Apply the Table 3.1 rules for all five machine types (state from `isExecuting`, colour from `command`, branch from the ejector signals, encoder conversions, gripper position and booleans).
- `TwinState` holds the six machines, counts `state` transitions per machine and marks machines as changed since the last read, so later steps can flush and snapshot.
- The processor counts processed, ignored and error messages for later logging.
- Correct `MachineCatalog` (step 02): `cantileverUp` and `cantileverDown` of `HighBay01` come from the signals `highbayActUp` and `highbayActDown` (SRS Table 3.1 and M-1), not from `highbayActCantileverUp/Down` as first written.

## Capabilities

### New Capabilities
- `message-processing`: how one MQTT message is validated and applied to the in-memory machine state according to Table 3.1, including ignoring and error handling, state-transition counting and the change marker.

### Modified Capabilities
- `live-twins`: the machine catalog requirement gains a scenario that fixes the HighBay signal names to those of Table 3.1.

## Impact

- `backend/src/main/java/ftdt/ingest`: new `MessageProcessor`, `TwinState` (and small per-machine state classes); `MachineCatalog` corrected.
- `backend/src/test/java/ftdt/ingest`: tests, including a test-only reader for `material/simple_process.csv`.
- No model, schema, GUI or dependency change (Jackson is already on the classpath).
