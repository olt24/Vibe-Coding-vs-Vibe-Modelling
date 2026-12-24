# Design

## Context

The backend has only the status endpoint and web infrastructure. PLAN.md I-3, I-4 and the Decisions "Ingestion threading", "Request API", "Parameter format" and "Snapshot storage" are binding. Later steps will write to the twins from the MQTT callback thread and read them from HTTP, push and persistence threads, and step 05 will restore them at startup. See proposal.md for motivation.

In M-1 every payload is a JSON object with `value` and `timestamp`, all counters are integers, `command` values contain quote characters, 17 topics have five segments and `PunchingMachine01` appears.

## Goals / Non-Goals

**Goals:** a core without Spring web, MQTT or database types, which later steps extend through listeners and the registry.

**Non-Goals:** MQTT, counters in `/api/status`, persistence and restore, push, UI, simulated twins.

## Decisions

### Immutable twin values in a registry (`twin/`)
`Twin` is a record: `machine`, `state`, `timestamp`, and `attributes`, an unmodifiable insertion-ordered map. A `Machine` enum, declared in process order, gives each machine its name and type; a `MachineType` enum (five values) gives the attribute names and initial values. Attribute values are `Boolean`, `Long`, `Double`, an enum (`ColorPresent`, `Branch`, `GripperPosition`) or null. `TwinRegistry` holds the current `Twin` per machine and replaces it as a whole, so readers on any thread see a consistent twin without locking.
Alternative: five mutable twin classes — rejected: every reader would need locking and copying, and change detection would be written five times. With a map, "changed" is state or map inequality, and the map is already the JSON shape of the API and of step 05.

### One rule table, one processor (`ingestion/`)
`SignalRules` maps (machine type, signal) to a rule: the expected value kind (boolean, number, string) and a function from the current twin and the value to the new twin. `isExecuting` is registered for every type. This makes "listed for this machine" and "right type" a single lookup, per I-4.

`MessageProcessor.process(String topic, byte[] payload, Instant arrivalTime)` is `synchronized`, which fixes one processing order and makes read-modify-write on the registry safe. Steps: topic (`split("/", -1)`, so empty segments count) → payload → rule lookup → type check → apply, stamp, store → count → notify. Listeners (`TwinListener`, given the previous and the new twin) run inside the same call so that they see changes in order; they must return quickly and never do I/O (Decision "Ingestion threading"). Each listener call is guarded.

The whole method body is guarded by catching `Exception` and `StackOverflowError`; such a message counts as ignored. Other JVM errors are not caused by one message's content and are left to the MQTT callback, which step 03 makes catch every `Throwable`.

### Payload parsing
Jackson `readTree` with a private reader that rejects trailing tokens. A parse failure, a non-object and a missing, null or nested `value` are ignored silently. A wrong type is logged at WARN with machine, signal and expected and actual type, never the payload itself.

### Numbers
A numeric value is converted to `double`; a non-finite result is a wrong type, so no attribute can become NaN or infinite. `rotation` is `(c / 61.2 * 360) % 360`, plus 360 if negative, with a result of 360 or -0.0 normalised to 0. `height` and `forward` of the grippers are `Math.round(c * 5 / 75)` as `Long`. High bay counts are kept raw: a whole number in the `long` range as `Long`, anything else as `Double`. Attribute values therefore have one representation, so equal values compare equal.

### Counters
`MessageCounts(received, applied, ignored)` is returned as one consistent value by the processor; step 03 publishes it.

### API
`TwinController` in `web/` returns the registry's twins mapped to `{machineName, state, timestamp, attributes}`. Spring Boot's Jackson settings already write `Instant` as ISO-8601 and keep null values.

### M-1 test helper
A test-only reader parses the six CSV fields, with `""` as an escaped quote, and feeds topic, the UTF-8 bytes of the unquoted payload and the recorded receive time (field 5) to the processor in file order. It reads `material/simple_process.csv` without changing it.

## Risks / Trade-offs

- [A new map per applied message allocates at up to 500 messages/s] → at most 8 entries per map; step 08 measures throughput.
- [A slow listener would delay ingestion] → documented contract; later listeners only hand work over.
- [Many wrong-typed messages flood the log] → accepted; ING-4 requires logging type errors.
