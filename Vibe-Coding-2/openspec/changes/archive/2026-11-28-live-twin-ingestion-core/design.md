# Design

## Context

The backend has only the `web` package (status, JSON errors, UI hosting). Spring Boot 2.7.18 brings Jackson 2.13.5. See proposal.md for motivation.

PLAN.md I-3, I-4 and Decisions "Ingestion threading" and "Request API" are binding. M-1 (31,911 rows: topic, payload, QoS, retain, receive time, gap) was profiled: every payload is a JSON object, 17 rows have 5-segment topics, and it includes the unknown machine `PunchingMachine01`.

## Goals / Non-Goals

**Goals:**
- One entry point for all messages, usable without Spring, a broker or a clock.
- Twin values that other threads can read while messages are processed.

**Non-Goals:**
- MQTT, persistence, restoring twins and push (steps 03, 05, 06). Step 05 will add restoring to the twin store.
- Simulated twins (steps 09 to 13).

## Decisions

### Packages and types
`twin` holds the domain: enum `Machine` (the six names, declared in process order, to be reused by later steps), enum `TwinState`, the value enums, record `LiveTwin(machineName, state, timestamp, attributes)` and `LiveTwinStore`. `ingestion` holds `MessageProcessor` and the signal rules. `web` gets `TwinController`. `twin` does not depend on `ingestion` or `web`.

### Attributes as an ordered map
A twin's attributes are an unmodifiable ordered map from the Table 3.1 name to a value (`Boolean`, `Long`, `Double`, enum or null), in table order.
*Alternative:* one class per machine type. Rejected: the API shape, snapshot storage (JSON text, step 05) and the details view (step 07) all treat attributes as name-value pairs, so five classes would add conversion code at each. The signal rules and their tests guard names and types.

Numbers are kept in one form so that equal values compare equal: `rotation` is a `Double`; millimetre values are `Long`; HighBay counts are a `Long` when integral, else a `Double`. Without this, `5` after `5.0` would count as a change.

### Immutable twins, replaced under a lock
`LiveTwinStore.update` is synchronized: it copies the twin's attributes into a mutable draft, lets the rule change state and attributes, builds a new `LiveTwin` with the arrival time, publishes it, and notifies listeners if state or attributes differ. Readers get the current immutable records without seeing a half-applied message. Notifying inside the lock keeps notifications in change order; listeners must therefore return quickly and do no I/O (as "Ingestion threading" requires). Each listener call is guarded, and a failure is logged.
*Alternative:* mutable twins read under the same lock. Rejected: every reader would need to copy.

### Signal rules as a table
Per machine, a map from signal name to a rule: the expected value type and an action on the draft. Lookup failure means "unknown signal"; type mismatch means "type error". This mirrors Table 3.1 row by row and keeps matching per machine (I-4).

### Strict, contained parsing
The processor uses its own Jackson reader with `FAIL_ON_TRAILING_TOKENS`, independent of the web layer's JSON settings. Jackson otherwise ignores trailing content. Parse failures are logged at debug level only.
`process` catches `RuntimeException` and `StackOverflowError` (Jackson 2.13 reads nested JSON recursively) and counts the message as ignored. An `OutOfMemoryError` is caught around parsing only: a very large payload can cause it there, and nothing shared is half-changed at that point. Errors from elsewhere are not caught here; the MQTT callback catches every `Throwable` (step 03). No payload size limit is imposed, because ING-3 has none. The parse-time catch is checked by hand under a small heap, not by a JUnit test, which would need its own JVM settings.

### Numbers without a finite value
JSON allows numbers such as `1e400` that become infinity, and very large counts overflow the rotation formula, which would store `NaN`. The SRS and I-4 do not cover this. Such a message is treated like a wrong value type: ignored and logged.

### Log content
Type-error warnings name the machine and signal, both known names at that point, and the expected type. They never include the payload, which is untrusted and unbounded.

### Counters
`MessageProcessor.process` is synchronized, so arrival order and the three counts stay consistent even if called from several threads. Counts are read through a method; step 03 exposes them in `/api/status`.

### M-1 test helper
A small reader in the test sources parses the CSV (quoted fields with doubled quotes) and passes each row's receive time as the arrival time. `build.gradle` declares the CSV as an input of the `test` task so that a changed recording reruns the tests. The replay subproject of step 04 needs its own parser in main sources.

## Risks / Trade-offs

- [A listener that blocks would stall ingestion] → documented contract; later listeners only hand work to other threads.
- [Many bad messages produce many warnings] → ING-4 requires logging type errors; warnings are short and carry no payload.
- [Untyped attribute map allows a wrong name or type in a rule] → tests assert every name, initial value and rule, and AC-1 checks the whole path with real data.
