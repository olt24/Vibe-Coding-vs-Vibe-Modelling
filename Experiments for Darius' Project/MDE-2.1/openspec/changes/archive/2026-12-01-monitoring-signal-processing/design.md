# Design

## Context

See proposal.md for motivation. The "Ingestion processing", "Backend domain writes", "Constants" and "Date-time attributes" decisions of `PLAN.md` and Interpretation I-10 apply and are not repeated.

Observed:

- A simulation of the Table 3.1 rules over M-1 reproduces AC-1 (Table 7.1, state changes, RUNNING phases) and AC-2 (counts and totals) exactly. M-1 also holds many signals that resemble those of Table 3.1 (for example further multi-processing and high-bay sensors); they must change nothing.
- The real domain manager gives every machine a database observer and a command-sending observer: a setter called on the backend writes H2 and sends a set command to subscribed clients, outside any request. Each WebSocket send is synchronised on its session. Neither has been observed in the running application yet.
- MontiGem's managers are static and tests switch them between backend and client contexts.
- `DtpsServerApplication.consume` receives the events on the single ingestion thread.

## Goals / Non-Goals

**Goals:**

- All rules testable on the JVM without broker or database, with M-1 as a whole-system oracle.
- The same code path testable against the domain with `DtpsMockTestSetup`.

**Non-Goals:**

- Views (steps 06 to 08), maintenance dates from schedules (step 18), custom commands.

## Decisions

**Package `dtps.monitoring`, split at the domain boundary.**

Plain Java, tested in `backend/src/test/java`:
- `MachineSnapshot`: one machine's in-memory values: its type, state and the attributes of its type, keyed by the attribute names of the model, plus the belt's two latest actuator values.
- `SignalRules`: applies one event to a snapshot by (type, signal). A signal without a rule for that type does nothing.
- `LineMetrics`: counters and totals.
- `HealthScore`: the formula over (last, due, state) values and a given day.
- `MonitoringProcessor`: owns snapshots, metrics and the statistics for the status line. One monitor guards them. Processing an event reports the new state if it changed.

Domain side:
- `DomainWriter`: runs tasks one at a time while holding its lock, on a single thread `domain-writer`; later command `doAction`s take the same lock. It can be given another executor; tests run tasks on the calling thread, because MontiGem's managers are static. A failing task is logged and does not stop later ones.
- `MachineBindings`: for each machine type, the domain getter and setter of every attribute of Table 3.1. The only place that maps snapshot values to the model.
- `MonitoringService`: connects processor and writer. For a state change it submits one task that sets that state and recomputes the health score. Its flush writes differing attributes and totals; it offers `recomputeHealthScore()`, and starts the 200 ms and 10 s timers.

**Attributes as a keyed map instead of one snapshot class per type.** The rules and the bindings are tables over attribute names, so one snapshot class serves all five types. A test checks that every attribute of every type has a binding and an initial value equal to the registry's. Alternative: five snapshot classes mirroring the model; rejected as five times the copying code.

**State is written only by the state path, never by the flush.** Each change is a task of its own carrying that state, queued in order on the writer, so a brief ERROR is not overwritten before it is written, and the flush cannot restore an older state.

**Writing only differences.** The flush compares each snapshot value with the domain object's current value and calls the setter only if they differ. It copies the snapshots under the processor's monitor and writes outside it, so receiving is never held up by the database.

**Rules.** `rotation` is `c / 61.2 * 360` reduced with a floored modulo into [0, 360). `height` and `forward` are rounded half up and kept within the range of `int`. A `machine_feedback` status counts if it equals the name of a state. The totals are `double` sums; two decimals are what is shown and tested.

**Health score input.** A machine takes part when both maintenance values parse as `yyyy-MM-dd` and the due date is after the last. Days are calendar days; "today" comes from an injectable clock with the local zone (I-7). Scores and their mean are rounded half up.

**Status line.** The longest delay covers, for each event, arrival to the end of its processing, and for each state change also arrival to the end of its domain write. The second part makes a writer that falls behind visible, although the consumer thread would not wait for it. Counts are totals since the start. The maximum starts anew with each line.

**Constants** `STATS_UPDATE_INTERVAL` and `ERROR_STATE_SCORE_CAP` go into one backend class `DtpsConstants` under their SRS names.

**Logging** uses `java.util.logging`, like ingestion.

**Wiring.** `DtpsServerApplication` creates the service after registration, passes its `accept` as the consumer of `LineMqttService`, and closes it on shutdown. The status line reads the queue length from the ingestion service.

**Tests.** Rules, metrics, health score, processor and status line in the backend; all of M-1 through parser and processor there too. With `DtpsMockTestSetup` in the frontend: all of M-1 through parser, service and domain, asserting Table 7.1, totals and health score on the domain objects, and a client seeing changes.

## Risks / Trade-offs

- [Changes made outside a request may not reach a real browser, or sending from the writer thread may fail] → Checked in the running application with a temporary page, because step 06 relies on it.
- [Every written attribute is one H2 update and one message per subscribed client, and MontiGem prints a line for each sent command] → The 200 ms batching and the difference check limit it; the replay check measures the delay.
- [Writes on the writer thread run concurrently with MontiGem's own request handling, which does not take the lock] → The lock covers what DTPS controls (writer tasks and, later, its commands). H2 and the WebSocket sessions synchronise themselves; the running check watches for errors.
- [`DtpsMockTestSetup` runs writes synchronously and without a database] → The manual run with the replay covers threads, timers and H2.
