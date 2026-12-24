# Design

## Context

There is no simulation code. `PLAN.md` fixes: a self-contained library in `simulation`, a `Pacer` interface, the batch shuffle, one `java.util.Random` per slot with the draw order per transition, and readings I-1 and I-15. The next changes add run orchestration, persistence, logs and stop. See proposal.md for motivation.

## Goals / Non-Goals

**Goals:**
- A model that reproduces the acceptance figures with no clock, thread or Spring.
- Readable state while a slot is processed, for the run service.

**Non-Goals:**
- Full and partial runs, real pacing, persistence, action logs, real durations.

## Decisions

**Types.** `SimulationParameters` (validated record), `Colour`, `PackageOrder`, `Workpiece`, `Batch`; `SlotType` (key, process name, slot machine name, line index); `SlotState` (INIT, ERROR and every transition name).

**Machines.** Abstract `SimMachine` with `currentState`, `running` and the five subtypes of Table 5.1. Each declares its process as a list of `Transition`s (state, duration, effect on itself) and its extra time for a workpiece's transition. A data table of transitions outside the classes was rejected: the effects need the subtype's attributes.

**Processor.** `SlotProcessor` runs one machine over one batch. Per transition it asks for a stop, rolls the error (so the length is known, I-1), computes duration plus extra, waits through the pacer for the new model time (plant duration plus downtime), and only then applies the outcome: counters, then state and effect, or the error. A recovery is a second wait, counted as downtime once it completed.

**Pacer.** `boolean stopRequested()` and `boolean waitUntil(long modelTimeMs)`, the latter false when stopped. Absolute model times let the real pacer schedule deadlines without drift.

**Randomness.** `Random(seed ^ (0x9E3779B97F4A7C15L * (lineIndex + 1)))` per slot; `nextInt(100)` per transition, a second `nextInt(100)` only on an error, then `nextInt(2)`. A package-private constructor takes the generator so tests can script rolls.

**Arithmetic.** Consumption is computed in integers, `(10000 * transitions + downtimeMs + 2500) / 5000`, so halves round up exactly. Throughput is a double.

**Results.** `SlotResult` is a record built from the processor's counters at any time; `SlotOutcome` is FINISHED, FAILED or STOPPED with the failure reason.

## Risks / Trade-offs

- [State read from another thread during processing] -> Not handled here; the run service decides how to take snapshots.
- [The model could drift from Table 4.1] -> Tests list every state, duration and effect.
