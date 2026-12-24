# Design

## Context

Nothing of the simulation exists yet. PLAN.md Decisions fix the batch order and shuffle (`Collections.shuffle` with `new Random(seed)`), the per-slot error randomness (seed XOR `0x9E3779B97F4A7C15L * (lineIndex + 1)`, draws `nextInt(100)` for error and non-recoverable, `nextInt(2)` for the message), the `Pacer` separation and interpretation I-1 (extra time only on successful transitions; error rolled when the transition starts). SRS Tables 4.1 and 7.2 were cross-checked by hand: the cycles, extras and Table 7.2 plant durations agree, and AC-7 and AC-8 follow from I-1.

## Goals / Non-Goals

**Goals:** exact, deterministic, fast model; clean seams (`Pacer`, `SlotListener`) for the next changes.
**Non-Goals:** threads, real-time pacing, stop latches, persistence, REST, action-log text (steps 10 and 11).

## Decisions

- **Package `com.SE.Vibe.Coding_Base.simulation`**, plain Java, no Spring annotations.
- **`RunParameters`** (record): `speedModifier`, `errorChancePercent`, `nonRecoverableErrorChancePercent`, `maxRetriesPerPackage`, `errorRecoveryTimeMs`, `randomSeed`, `redPackagesCount`, `bluePackagesCount`, `packageOrder`, `verboseLog`; enum `PackageOrder {COLOR_SORTED, RANDOM}`. The model itself uses everything except `speedModifier` and `verboseLog`, which later changes use.
- **`Colour`** enum `RED`, `BLUE`; **`Workpiece`** record `(int number, Colour colour)`; **`Batch.create(RunParameters)`** returns an immutable `List<Workpiece>` (red 1..R, blue R+1..R+B, shuffled for RANDOM with `new Random(seed)`); each slot receives the same list (immutable, so "own copy" holds).
- **`SlotKey`** enum in line order with `key`, `machineName`, `processName`, `lineIndex`, `process()` returning the transitions: `SORTING_LINE("sortingLine","sortingLine","sortItem",0)`, `VACUUM_GRIPPER_1("vacuumGripper-1","vacuumGripper","takeItemOffSortingLine",1)`, `CONVEYOR_BELT`, `VACUUM_GRIPPER_2("vacuumGripper-2","vacuumGripper","takeItemOffConveyorBelt",3)`, `MULTI_PROCESSING("multiProcessing", ..., "handleItem")`, `HIGH_BAY("highBay", ..., "insertItem")`.
- **`Transition`** record `(String state, int durationMs, Effect effect)`; `Effect` is a functional interface `void apply(InternalState s)` (null-safe no-op default). **`InternalState`** holds all internal attributes of the three subtypes in one class (`itemGrabbed`, `ovenLight`, `itemInOven`, `sawRunning`, `turntablePosition`, `itemOnCantilever`, `cranePosition`, `storedItems`) with reset methods; enums `TurntablePosition {VACUUM, SAW, BELT}` and `CranePosition {HOME, CONVEYOR, RACK}`. Processes are defined once in a `Processes` class as static lists, so the sums and counts can be asserted.
- **Extras**: `SlotKey` knows its extra rule: `TOOL_SWAP` (sorting line), `RED_SURCHARGE_500` (multiProcessing), `BLUE_SURCHARGE_400` (highBay), `NONE`. Constants `TOOL_SWAP_MS = 500`, `ENERGY_PER_TRANSITION_WH = 2`, `IDLE_DRAW_WH_PER_S = 0.2`.
- **`SlotProcessor(SlotKey, RunParameters, List<Workpiece>, Pacer, SlotListener)`** with `SlotResult run()`:
  - `Random rnd = new Random(seed ^ (0x9E3779B97F4A7C15L * (lineIndex + 1)))`.
  - For each workpiece: `recoverableErrors = 0`; loop attempts: report `workpieceStarted`; for each transition: `pacer.awaitModelTime(planClock + downtime)` (stop → outcome STOPPED, state ERROR); roll `error = rnd.nextInt(100) < errorChancePercent` (always drawn); if error: duration added to plant clock, executed++, then `nonRecoverable = rnd.nextInt(100) < nonRecoverablePercent`, message `rnd.nextInt(2)`; non-recoverable → fail permanently; recoverable → state ERROR, `errorCount++`, `downtime += recoveryMs`, `recoverableErrors++`, if `> maxRetries` fail permanently with this message else `retry` and restart the workpiece; success: compute extras (tool swap, surcharge, each reported once through the listener), advance clock by duration + extras, executed++, apply the effect, enter the transition state.
  - After the last transition `processed++`.
  - After a failure the slot state is `ERROR` and the reason `<machineName>: <message>`; `fatalError` and `slotEnded` are reported.
- **`SlotResult`** record: `outcome` (`FINISHED`, `FAILED`, `STOPPED`), `failureReason`, `currentState`, `processed`, `total`, `errorCount`, `downtimeMs`, `simulatedDurationMs`, `executedTransitions`, `consumptionWh` (`Math.round(2.0 * executed + downtimeMs / 5000.0)`), `throughput` (`processed / ((plant + downtime) / 3_600_000.0)`, 0 if none processed), `internalState` snapshot.
- **`Pacer`**: `boolean awaitModelTime(long modelMillis)`; `InstantPacer` returns true. The model time passed is plant clock + downtime so a later real pacer can implement absolute deadlines (Decisions, Pacing).
- **`SlotListener`**: default no-op methods `workpieceStarted(Workpiece)`, `stateEntered(String)`, `toolSwap(Colour, Workpiece, int ms)`, `surcharge(Colour, Workpiece, int msPerTransition)`, `errorOccurred(Workpiece, String message, boolean recoverable)`, `retry(Workpiece, int k, int max)`, `fatalError(String message)`, `slotEnded(int processed, int total, SlotOutcome outcome)`.
- **Tests** (`src/test/java/.../simulation`): `ProcessesTest` (cycles, counts, Table 4.1 states and effects), `BatchTest`, `SlotProcessorTest` (Table 7.2 rows, AC-6, AC-7, AC-8, retry then success, internal attributes, extras not on error, stop by the pacer, listener events), `DeterminismTest` (equal seeds with errors and RANDOM across all slots, slot independence, different seeds differ).

## Risks / Trade-offs

- Time to reproduce the SRS values depends on reading Table 4.1's "Extra time" column correctly; checked against Table 7.2 and AC-6 arithmetic and covered by tests.
- Messages drawn with `nextInt(2)` in table order, so reasons are reproducible but only "one of two" can be asserted without fixing seeds; tests assert membership and equality across seeds.
