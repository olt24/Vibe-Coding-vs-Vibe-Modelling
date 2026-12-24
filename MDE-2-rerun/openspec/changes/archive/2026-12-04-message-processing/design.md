# Design

## Context

`ftdt.ingest.MachineCatalog` lists machines and signals. The domain enums (`ftdt.MachineState`, `Colour`, `Branch`, `GripperPosition`) are plain generated Java enums. Jackson is on the backend runtime classpath. In M-1, 17 lines have fewer than seven segments and most signals are not in Table 3.1; peak rate is 416 messages per second.

## Goals / Non-Goals

**Goals:** framework-free, thread-safe processing that step 05 can call from the MQTT thread and step 06 can read.

**Non-Goals:** subscribing, persisting, restoring values from snapshots (step 06 adds what it needs).

## Decisions

1. **Classes in `ftdt.ingest`:** `MachineValues` (abstract: name, state, timestamp) with one nested subclass per machine type holding the Table 3.1 attributes; `TwinState` holds the six instances, the transition counters and the changed markers; `MessageProcessor` parses and applies. The domain enums are reused so that step 06 copies values without mapping. Mirroring the domain objects directly was rejected: they need a manager and database, and PLAN.md keeps database access off the MQTT thread.

2. **Concurrency:** `TwinState` guards all access with its monitor. Readers only ever receive copies: `values(name)` returns one, `takeChanged(name)` returns one if the machine changed since the last call and clears the marker. Immutable records were rejected because every attribute would need its own copy method.

3. **Outcome:** `process` returns `ACCEPTED` or `IGNORED`, so step 05 can count processed and ignored messages.

4. **Accepted versus ignored:** a `value` false on the "value true of" signals (`gripperPosition`, `ejectedToBranch`) and a `command` string without a colour are accepted: attributes stay, `timestamp` updates (they are well-formed messages of listed signals). An ejector true while `colorPresent` is `NONE` is ignored, as Table 3.1 words it.

5. **Numbers:** any finite JSON number is a counter. Gripper `height` and `forward` use `Math.round`; high bay `horizontal` and `height` round to `long`. A count outside the target range is treated as a wrong value. `rotation` is unrounded and normalised into [0, 360).

6. **Parsing:** Jackson with trailing tokens rejected, so `{"value":1} x` is not accepted.

7. **Logging (`java.util.logging`):** wrong value types are logged as warnings every time (ING-4). An unknown machine or machine/signal pair is logged at INFO the first time and at FINE afterwards; the set of remembered names is capped at 1,000 so hostile topics cannot grow memory without limit. Short topics, unusable payloads and early ejectors log at FINE. Unexpected exceptions log as warnings with the topic.

## Risks / Trade-offs

- [Operators see an unknown signal only once per process] → the count of ignored messages is logged from step 05 on.
- [A flood of mistyped values floods the log] → required by ING-4; the PT and M-1 send correct types.
