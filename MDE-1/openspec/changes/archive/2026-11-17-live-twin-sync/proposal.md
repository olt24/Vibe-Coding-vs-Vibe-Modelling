# Proposal

## Why

Since step 05 the backend keeps the current values of the six machines in memory, but nothing outside that memory can see them: the live twins that step 02 created still hold their initial values, nothing is stored, and a restart forgets everything. SRS ING-8 asks for timestamped snapshots after each change and for resuming every twin from its latest snapshot after a restart, DAT-1 asks for persistence, PER-2 asks for live changes to reach every open UI within one second, and MON-1 needs recent activity per machine. Steps 07 and 08 (monitoring) read exactly these records.

## What Changes

- Add a Spring component `LiveTwinSync` in `ftdt.service` with three scheduled tasks:
  - every 200 ms it copies the machines that changed in memory into their live twins, setting only attributes whose value differs, plus `state` and `timestamp`;
  - every second it writes at most one snapshot per machine, only if an attribute other than `timestamp` differs from the machine's last snapshot;
  - every second it adds one activity sample per machine and keeps the newest 60 per machine.
- At start-up, after the live twins exist and before the MQTT subscriber starts, resume the in-memory state and each live twin from the machine's latest snapshot, if one exists. Nothing is written before the resume has finished.
- Live twins are changed only by incoming messages, never by simulation runs (ING-9).
- Every scheduled body catches and logs all exceptions; a statistics line is logged every 10 seconds.
- Add `TwinState.restore(...)`, which loads values from a snapshot without counting a state change and without marking the machine as changed.
- Order the two start-up listeners: the resume runs first, `MqttSubscriber.start()` after it.

## Capabilities

### New Capabilities
- `live-twin-sync`: keeping the live twins current, storing snapshots and activity samples, and resuming after a restart.

### Modified Capabilities

None.

## Impact

- `backend/src/main/java/ftdt/service`: new `LiveTwinSync` and per-type mapping code; `MqttSubscriber.start()` gains an `@Order`.
- `backend/src/main/java/ftdt/ingest/TwinState.java`: new public `restore` method.
- `backend/src/test/java/ftdt`: Docker-free tests on the in-memory test setup, a restart test on a real H2 file, and a test-only database redirect.
- No model change (the twin, snapshot and sample classes exist since step 01), so no schema change.
- The question why objects built in the backend did not reach a client context in the step 02 page test is not part of this step; it is a known open risk for step 07.
