# Design

## Context

See proposal.md. The backend has only the `web` package from step 01. Later steps call the processor from the MQTT callback thread (03), read twins from HTTP, push and database threads (05, 06), restore twins from stored attributes (05) and keep simulated twins separate (11, 13). PLAN.md I-3, I-4 and the Decision "Ingestion threading" are binding.

A read-only profile of M-1 shows: 31,911 six-field lines, 17 of them with 5-segment topics; no listed signal ever has a wrong type; `PunchingMachine01` appears; `command` values are strings that contain quote characters.

## Goals / Non-Goals

**Goals:** a twin model that is safe to read from any thread, and Table 3.1 rules that can be read and tested one by one.

**Non-Goals:** MQTT, persistence, restore, push, UI, exposing counters over HTTP. No rate limit on type-error log entries.

## Decisions

**Immutable twin snapshots.** `TwinSnapshot(machineName, state, timestamp, attributes)` is an immutable record whose attribute map is unmodifiable and keeps a fixed order. `LiveTwins` (package `twin`) holds the current snapshot of each machine and replaces it as a whole. A reader therefore always gets a consistent twin without locks of its own. Alternative: mutable twin objects with synchronized accessors; rejected, because every later reader would have to copy them consistently.

**One attribute schema per type, not five classes.** `MachineType` lists its attribute names and initial values; `Machine` lists the six machines in process order with their type. Attributes are a name-to-value map with values `Boolean`, `Long`, `Double`, an enum constant or null. This gives the exact Table 3.1 names in JSON, and step 05 can store and restore them generically. Alternative: five typed records; rejected, as they add parallel code for serialization, comparison and storage. The cost is weaker typing, contained by creating values only from the schema and the rules.

**A rule table.** `MessageProcessor` (package `ingestion`) looks up `(machine type, signal)` in a table. Each rule names the expected JSON type (boolean, number or string) and how it changes a draft of the twin. Per-type lookup implements the per-machine signal matching of I-4. Alternative: a switch per machine; rejected, because type checking and logging would repeat in every branch.

**Order and notification.** `process` is `synchronized`: filter, apply, replace the snapshot, count, notify. Notification therefore follows arrival order even with several callers. A change means the new state or attributes differ from the old ones; the timestamp does not count. Listeners receive the new snapshot, are called on the processing thread and must not block or do I/O (later steps only record or enqueue). Each call is guarded, so a throwing listener is logged and skipped.

**Strict JSON.** A private `ObjectMapper` reads one tree with `FAIL_ON_TRAILING_TOKENS`, so application JSON settings cannot change ingestion and trailing content is rejected. Topics are split with `split("/", -1)`, which keeps empty trailing segments.

**Never throwing.** `process` catches `RuntimeException`, `IOException` and `StackOverflowError`, which a deeply nested payload can cause in the recursive JSON reader, and counts the message as ignored. Other errors such as `OutOfMemoryError` are not hidden here; step 03 stops them at the MQTT callback as the plan requires. The counters rise once per call whatever happens.

**Numbers.** Rotation is computed as `(((c mod 612) × 3600) mod 22032) / 612`, then shifted into [0, 360) and `-0.0` normalized. This equals (c / 61.2 × 360) mod 360, because 612 counts are exactly ten turns. It is exact for integer counts that make whole turns, where dividing by 61.2 first can give 359.999…, and reducing by 612 first keeps very large counts from overflowing. Height and forward are `Math.round(c × 5 / 75)` as `Long`. Raw HighBay counts are stored as `Long` when integral and in range, otherwise `Double`, so `5` and `5.0` are not a change. A non-finite number is a type error, because it would produce invalid JSON.

**Test input.** A test-source reader parses M-1's six fields with doubled-quote unescaping and fails on any line it cannot parse. It passes field 5 as arrival time. `build.gradle` declares the recording as a `test` input so that a changed file reruns the tests. Step 04 writes its own parser in `replay`, which cannot use test sources.

## Risks / Trade-offs

- [A source sending wrong types at high rate floods the log] → accepted; ING-4 requires logging, and M-1 has no such messages.
- [A slow listener would delay ingestion] → the listener contract forbids blocking; step 08 measures throughput.
- [The tests need `material/simple_process.csv` in every checkout] → the plan places M-1 there; the reader's failure names the missing path.
