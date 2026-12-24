# Proposal

## Why

Received messages only change an in-memory state: users see nothing and everything is lost on restart. The live twins must follow that state, and snapshots must preserve it (PLAN.md step 06).

## What Changes

- Every 200 ms the live twins take over the attributes that changed, which the runtime pushes to open UIs.
- Snapshots of changed machines are stored, at most one per machine per second.
- One activity sample per machine is recorded every second; the newest 60 per machine are kept.
- After a restart, memory and live twins resume from each machine's latest snapshot before messages are received again.
- The MQTT subscriber is now started by this resume step instead of on its own.

Not included: monitoring views (step 07).

## Capabilities

### New Capabilities

- `twin-persistence`: how received values reach the live twins, how snapshots and activity samples are stored, and how values are resumed after a restart.

### Modified Capabilities

None. The requirements of `live-twins` and `mqtt-ingestion` stay as they are.

## Impact

- Backend: new service classes in `ftdt.service`, small additions to `ftdt.ingest` (comparing and resuming values), `MqttSubscriber` start trigger, tests.
- Database: snapshot rows grow with line activity (up to six per second).
- No model, UI or dependency change.
- SRS coverage: ING-8, ING-9, DAT-1, PER-2.
