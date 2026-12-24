# Design

## Context

No `simulation` code exists. The SRS tables fix the processes; I checked the numbers of Table 7.2 and AC-6 by hand against the rules (for example multiProcessing: 2 × 12,000 + 9 × 500 = 28,500 ms; highBay: 2 × 10,000 + 8 × 400 = 23,200 ms; sorting line: 2 × 4,000 + 2 swaps × 500 = 9,000 ms). PLAN.md I-1 settles that extra time applies only to successful transitions. See proposal.md for scope.

## Goals / Non-Goals

**Goals:** an exact, deterministic, thread-free model with a reference runner.
**Non-Goals:** threads, real-time pacing (step 10), persistence, REST, timestamps and the 400-line log window (step 11).

## Decisions

- **Plain Java, no Spring**: package `simulation`, records and small classes; nothing is a bean, so the application is unchanged.
- **Table-driven slots**: `Slots` holds the six `SlotDefinition`s with `Transition(state, durationMs, effect)`; effects are `Consumer<SlotAttributes>` lambdas. One mutable `SlotAttributes` class holds all internal attributes (a slot uses its own subset); the later persistence step maps it to the subtypes of Table 5.1. Alternative: one subclass per slot - rejected, more code for no behaviour.
- **SlotProcessor**: per transition it checks `pacer.stopped()`, rolls the error first (to know the transition's length, I-1), executes, then calls `pacer.advanceTo(plant + downtime)`. The generator is `java.util.Random(runSeed ^ (0x9E3779B97F4A7C15L * (lineIndex + 1)))`; draws in a fixed order (`nextInt(100)` for the error always, then, only on an error, `nextInt(100)` for the kind and `nextInt(2)` for the message), so thread timing cannot change results.
- **Extra time** is computed from the workpiece and the slot, applied on success, with per-workpiece flags for the swap and the surcharge log line.
- **Results**: `SlotResult` is immutable; `snapshot()` is synchronised so step 10's tick can read it from another thread. Throughput is a `double`; consumption is `Math.round(2 × executed + 0.2 × downtime seconds)`.
- **`Pacer`**: `advanceTo(modelTimeMs)` returns false to stop; `stopped()` is checked before each transition. `InstantPacer` never waits. A test pacer can stop after n calls. The real pacer (absolute deadlines, stop latch) is step 10.
- **`ModelRunner`**: sequential and deterministic. Full: slots in line order, stop at the first failure. Partial: selected slots independently; failure = smallest model time at failure, ties to the earlier slot (I-12). It is the oracle for step 10.
- **Tests**: JUnit only; the SRS numbers (Table 7.2, AC-6, AC-7, AC-8) are the main assertions, plus unit tests per rule.

## Risks / Trade-offs

- [Interpretation of extra time on failed transitions] -> follows I-1 and reproduces AC-7 (500 ms) and AC-8 (1,500 ms).
- [Floating-point throughput] -> compared with the SRS tolerance of 0.1.
- [Model correct but later threaded run differs] -> step 10 compares against `ModelRunner`.
