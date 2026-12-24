# Design

## Context

`MachineCatalog` (step 02) provides machine types and Table 3.1 signal names. The generated enums `MachineState`, `Colour`, `Branch` and `GripperPosition` exist in package `ftdt`. Jackson is on the backend classpath. M-1 (`material/simple_process.csv`) has 31,911 lines of six CSV fields (quoted JSON payload with doubled quotes); 17 of its topics have fewer than 7 segments. A trial in Python with the rules below reproduced Table 7.1 and the transition counts 2, 4, 2, 14, 2, 4 exactly.

## Goals / Non-Goals

**Goals:** pure, thread-safe, never-throwing message core; exact Table 3.1 semantics; evidence against M-1.

**Non-Goals:** MQTT, flushing to twins, snapshots, counting processed/ignored messages for logs (step 05 uses the returned outcome).

## Decisions

- **Classes (all `@jsweet.lang.Erased`, package `ftdt.ingest`):** `MessageProcessor` (stateless rules plus a `TwinState`), `TwinState` (the six machines, all public methods `synchronized`: the MQTT callback thread writes while a scheduler thread later reads), `TwinValues` (values of one machine with the union of all Table 3.1 attributes; only the attributes of its type are meaningful) and the result enum `Outcome` (`APPLIED`, `IGNORED`, `FAILED`).
- **One values class for all types:** a single `TwinValues` with all attributes avoids five parallel classes; the type decides which fields are used. Step 06 copies only the fields of the machine's type. Alternative (class per type) rejected: five copies of the same bookkeeping.
- **Generated enums reused:** `state`, `colorPresent`, `ejectedToBranch`, `gripperPosition` use the generated enums, so step 06 needs no mapping.
- **Rule table:** a `switch` on the signal inside a per-type method; each branch checks the value kind first (boolean, number, string) and reports a wrong type as ignored plus a `java.util.logging` line. Jackson `readTree`; `isBoolean`, `isNumber` (any JSON number incl. decimals), `isTextual`.
- **Ignore vs log:** short topics and non-JSON payloads are ignored with a FINE log line (they are expected at volume); unknown machine, unknown signal, wrong type and exceptions are logged at WARNING (ING-4 asks for logging of type errors; logging the other two is harmless). Ejector while `colorPresent` is NONE is `IGNORED` with a FINE log line.
- **Value false for "value true of" signals** (`gripperPosition` signals, ejectors): accepted but leave the attribute unchanged; the message still counts as accepted, so `timestamp` is set and the machine is marked changed.
- **Accepted message** (`APPLIED`): the machine's `timestamp` is set to the arrival time and the machine is marked changed, even when no attribute value differs (step 06 decides what to write).
- **Numbers:** `rotation` stored as a `double`, `((c / 61.2 * 360) % 360 + 360) % 360`; `height` and `forward` of grippers `(int) Math.round(c * 5 / 75)`; high-bay `horizontal` and `height` `Math.round(c)` as `long`.
- **Transition count:** incremented only when `state` actually changes value.
- **Never throws:** `process` wraps everything in `try/catch (Exception)` and logs; null topic, payload or arrival are handled before parsing and return `IGNORED`. JVM `Error`s (for example out of memory) are deliberately not caught.
- **Reads:** `TwinState.get(name)` and `takeChanged()` return copies (`TwinValues.copy()`), and `clearChanged(name)`/`isChanged(name)` give the marker. Alternative (exposing live objects) rejected: cross-thread mutation.
- **Test helper:** a small `M1Csv` reader in `src/test` (quote-aware, doubled quotes) feeds the recording. Step 04 builds the production CSV parser and may reuse it.

## Risks / Trade-offs

- [AC-1 counts depend on counting only real transitions] → Verified by the M-1 test; any deviation fails the build.
- [Different JSON number types] → Use `isNumber` and `doubleValue`; tests cover integer and decimal counters.
- [Log volume at 500 msg/s] → Frequent ignore cases log at FINE only.
- [`synchronized` contention] → Operations are tiny; PER-1 is verified end-to-end in step 05.
