# Proposal

## Why

The backend now receives and interprets the line's MQTT messages into an in-memory twin state, but nothing reaches the live-twin domain objects, so no UI sees a change and nothing survives a restart. This step connects the in-memory state to the live twins quickly enough for the UI (PER-2), stores timestamped snapshots (ING-8) and the recent-activity samples the monitoring page needs, and restores the twins after a restart, without ever letting a simulation run touch them (ING-9).

## What Changes

- **Flush every 200 ms:** for each machine whose in-memory state changed since the last flush, only the differing attributes (including `timestamp`) are set on the machine's live twin through the generated setters, which also pushes them to the UI.
- **Snapshots every second:** at most one snapshot per machine and tick, written only if an attribute value other than `timestamp` differs from the machine's last snapshot (or from the initial values if there is none); `timestamp` is the write time.
- **Activity samples every second:** one sample per machine (`running` = state is RUNNING); only the newest 60 samples per machine are kept.
- **Resume at start:** before the subscriber starts, each machine's in-memory state and live twin are restored from the machine's latest snapshot, if one exists. The periodic jobs stay idle until this has finished.
- Live twins are never touched by simulation runs; all scheduled bodies catch and log every exception.
- Tests with the generated mock setup for flush latency, snapshot rate, resume and the sample limit.

## Capabilities

### New Capabilities
- `live-twin-sync`: how the in-memory twin state reaches the live twins, snapshots and activity samples, and how twins are restored after a restart.

### Modified Capabilities

(none)

## Impact

- Backend: new plain-Java class `LiveTwinSync` in `ftdt.ingest` (flush, snapshot tick, activity tick, resume), a Spring bean `LiveTwinSyncService` in `ftdt.service` with the schedules and the start-up listener, an equality helper and restore method on the state classes, new tests; a protective test configuration so database-backed tests cannot wipe the development database.
- No model or schema change.
- Covers ING-8, ING-9, DAT-1, PER-2. Prepares the monitoring pages of steps 07 and 08.
- Out of scope: the UI, simulated twins, snapshot retention or deletion policies.
