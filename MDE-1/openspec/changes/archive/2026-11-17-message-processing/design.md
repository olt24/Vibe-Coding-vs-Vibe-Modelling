# Design

## Context

Step 02 provides `ftdt.ingest.MachineCatalog` (names, types, signal lists) and the generated enums `MachineState`, `Colour`, `Branch` and `GripperPosition`. Backend sources are scanned by the JSweet transpiler, so plain backend classes carry `@jsweet.lang.Erased`. See proposal.md for motivation. Exploration of recording M-1 showed: 31,911 rows, all with six fields and valid JSON; 27 rows must be ignored (17 with five topic segments, 10 for `PunchingMachine01`); most remaining signals are sensors that Table 3.1 does not use. A throwaway prototype of the rules reproduced Table 7.1 and the AC-1 transition counts 2, 4, 2, 14, 2, 4. Jackson (`jackson-databind`) is on the backend classpath.

## Goals / Non-Goals

**Goals:**
- Pure Java in `ftdt.ingest`: no MQTT, no database, no Spring; one entry point `MessageProcessor.process(topic, payload, arrival)` that never throws.
- A `TwinState` that step 05 can feed from one thread and step 06 can drain from another.

**Non-Goals:**
- Subscribing to the broker (step 05), copying state into twin objects, snapshots and activity samples (step 06), any UI.

## Decisions

1. **Table 3.1 follows the SRS, not the plan text.** `cantileverUp` and `cantileverDown` come from `highbayActUp` and `highbayActDown` (Table 3.1 and M-1). `MachineCatalog` is corrected and its test extended. Alternative: keep the plan wording; rejected, the SRS is the declared source of truth and M-1 contains no `highbayActCantileverUp/Down`.
2. **`TwinState` uses the generated enums and plain per-machine record classes.** One `MachineRecord` class holds the common fields (`machineName`, `type`, `state`, `timestamp`) plus the attributes of all five types in typed fields grouped by type, so `TwinState` stays one simple map in process order. Alternative: five record classes; rejected as more code for the same information (the type decides which fields are used). Using the generated enums avoids a second set of enums and a mapping layer in step 06.
3. **Concurrency by one lock per machine.** The MQTT callback is the only writer; step 06 reads copies. `TwinState.update(machine, change)` and `drainChanged()` are `synchronized` per machine record; readers get immutable copies. Throughput (500 messages/s) makes contention irrelevant. Alternative: lock-free structures; rejected as complexity without need.
4. **Change marker is set on every accepted message** (even if only the timestamp changes). Whether an attribute other than the timestamp changed is decided by the consumer through a value comparison that excludes `timestamp` (provided by the record copy), matching ING-8 as read in the plan (interpretation 10).
5. **Validation order in `process`:** topic segments, machine in catalog, signal listed for the machine type, payload JSON object with a scalar `value`, value type for the signal, then the rule. Cheap checks come first so the ~60 % of messages that carry unused sensor signals are rejected before any JSON parsing. Alternative: parse JSON first; rejected for speed and because unused signals need no payload inspection.
6. **Logging and counters.** `java.util.logging`; wrong value types are logged at WARNING; malformed payloads at FINE; unknown machines and signals only counted. Three counters (processed, ignored, errors) are exposed as `long` getters for step 05's count line. Alternative: log every ignored message; rejected, it would flood the log at M-1 rates.
7. **Never throws:** `process` wraps the whole method body in `catch (RuntimeException)` that logs and counts an error; `Error`s are not caught.
8. **Numeric handling.** A JSON number (integer or decimal) is a valid counter; `rotation` is computed as a `double` and normalised to `[0, 360)`; `height` and `forward` use `Math.round(c * 5 / 75)`; HighBay counts use `Math.round` to `long`. Non-finite results are impossible from JSON but are guarded.
9. **Tests read M-1 through a test-only reader** that handles quoted JSON with doubled quotes. The production CSV parser belongs to step 04 (`ftdt.replay`); sharing code is deferred. The M-1 path is resolved by walking up from the working directory until `material/simple_process.csv` is found, so the test works from `backend/` and from the project root.

## Risks / Trade-offs

- [Rule misreading shows only in rarely used attributes] → one unit test per rule, including `cantileverUp/Down`, which the M-1 check cannot catch because those booleans end false.
- [Per-machine locks held while copying] → copies are small; step 06 drains at 200 ms.
- [One large `MachineRecord` has unused fields per type] → accepted; the catalog already guards which signals reach which type.
- [Test depends on `material/` being present] → the test fails with a clear message if the file is missing instead of passing silently.
