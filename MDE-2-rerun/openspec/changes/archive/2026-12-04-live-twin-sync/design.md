# Design

## Context

`TwinState` holds the received values and marks changed machines. `MqttSubscriber` starts itself on `ApplicationReadyEvent`. Live twins and snapshots are domain objects written through the generated manager; scheduled methods share Spring's single scheduler thread. The generated manager keeps loaded objects in soft-reference maps. Its `loadAll…WithIDs` methods load the whole table, and lists cannot be ordered or limited without hand-built filters. The runtime reads `database.properties` through the thread's context class loader.

## Goals / Non-Goals

**Goals:** prompt twin updates, bounded write rates, correct resume, tests against real timing and a real restart.

**Non-Goals:** deleting old snapshots, UI changes, anything for simulated twins.

## Decisions

1. **One bean, `ftdt.service.LiveTwinSync`**, with the plain methods `resume`, `flush`, `writeSnapshots` and `sampleActivity`, and thin `@Scheduled` wrappers that catch and log everything. The mapping between in-memory values, twins and snapshots is in `TwinMapping`. Tests call the plain methods without timing.

2. **Start order:** on `ApplicationReadyEvent` the bean resumes and then starts the subscriber, which no longer listens for the event itself. The ticks do nothing before this has finished. A failed resume is logged and ingestion still starts, since losing live data would be worse.

3. **Flush** every 200 ms at a fixed rate takes the changed machines from `TwinState` and calls a setter only where the twin differs.

4. **Snapshots** are checked by a 1 s fixed-rate tick against a cached copy of each machine's last snapshot; without a snapshot, against the initial values, so nothing is written until an attribute really differs. A fixed rate keeps the 1 s bound of ING-8; the wrapper skips a run that follows the previous one by less than 900 ms, so catching up after a stall cannot store two at once. A fixed delay was rejected because it drifts beyond 1 s.

5. **Finding the latest snapshot:** the IDs come from the generated DAO; objects are loaded from the highest ID downwards until every machine of the type is found. IDs rise with creation. Loading the whole snapshot list was rejected because it grows without bound. In the worst case, a gripper without any snapshot beside a long history of the other, this reads the whole table once at start-up.

6. **Activity samples:** the bean keeps the IDs of each machine's samples in memory, filled at start-up, and deletes the oldest beyond 60.

7. **Value classes:** `ftdt.ingest.MachineValues` gains public factories and a comparison that ignores `timestamp`; `TwinState.resume` replaces a machine's values without counting a transition or marking a change. Timestamps are cut to microseconds, the database precision.

8. **Restart test:** a test boots the whole application twice on a temporary H2 file, supplying `database.properties` through its own context class loader. It also measures the 300 ms bound and the snapshot spacing with the real scheduler.

## Risks / Trade-offs

- [Snapshots grow by up to about 500,000 rows a day under continuous operation] → the SRS asks for no deletion; the size matters for the scale check (step 24).
- [A change that reverts within one second leaves no snapshot] → follows from at most one snapshot per second.
- [Retained broker messages received after the resume may set older values] → the same values the line last published.
- [A slow database delays all ticks, which share one thread] → keeps writes ordered; visible in the log counts.
