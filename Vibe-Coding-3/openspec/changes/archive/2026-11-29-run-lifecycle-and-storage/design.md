# Design

## Context

`SimulationEngine` is plain Java, not thread-safe, and advanced with `advanceTo` and `endAt` in microseconds; its results are exact whatever the steps. `Database` wraps an H2 `JdbcConnectionPool` and runs `schema.sql` at every start; `SqlRulesTest` forbids plain statements and anything that removes data in the script. API errors are `{"message": ...}`. SRS Table 3.2 (page 11), SIM-3 to SIM-9 (page 12), Table 5.1 and Figure 3 (pages 23–24) and the PLAN.md Decisions and Interpretations named in proposal.md's step are binding. See proposal.md for motivation.

## Goals / Non-Goals

**Goals:**
- Lifecycle rules that hold under concurrent requests and failures without fine-grained locking.
- Tests of pacing and AC-7 that do not depend on the host's speed.

**Non-Goals:**
- WebSocket messages (step 12), reading stored runs through the API (step 15), logging requirements and the seed setting (step 20).

## Decisions

### One thread owns the run (`RunService`)
A single-thread executor holds the engine. Start, stop, ticks and the end all run on it, one after another, so "at most one active run" needs no lock; the HTTP thread waits for its task's answer. A tick every 100 ms advances the engine to min(T, elapsed × s), with elapsed from `System.nanoTime` since the start, so nothing accumulates. Elapsed real time is compared with T ÷ s before it is multiplied, so no value can overflow. The executor publishes an immutable `RunStatus` after every change; `GET` reads that and never waits, also while a year of packages is written. A start while the published status says running is refused at once; otherwise the executor decides.
The nanosecond clock and the wall clock are injected. Tests give a clock they move themselves, set the tick interval very long and call a package-private `tick()`.

### Ending
When the engine reaches T, or on stop or shutdown after `endAt(now)`, the results are written. Only after the commit is the status published with `running` false. If the write fails, the ended engine is kept, the error logged once, and the write retried every 2 s; the run stays flagged. A stop that meets such a failure answers 500 with a message. A failed write at the start answers 500; as one transaction it leaves nothing behind, except in the case of the forced write described under "Storage".

### Shutdown
`RunService` is a `SmartLifecycle`: `stop` refuses further starts, ends and stores an active run, trying once more per second for a few seconds if that fails, and then ends the executor. Beans stop before any is destroyed, so the database is still open. Docker gives a container 10 s by default; `compose.yaml` gives the backend 60 s (`stop_grace_period`).

### Parameters
`RunParametersParser` reads the body text with its own Jackson mapper: floating-point numbers as `BigDecimal`, duplicate fields and trailing text rejected, body at most 4,096 characters (which also bounds nesting). It checks the exact set of fields and machine names, then each value: first against its limits, then for whole numbers or one decimal, so that a huge exponent is never expanded. A value written as 2.0 counts as the whole number 2; 1.50 has one decimal. Spring's ordinary binding is not used, since it would turn 1.5 days into 1 and a string into a number. The result holds g and m in tenths.
Requiring `application/json` means another website cannot start a run through a visitor's browser without a preflight, which the backend does not grant.

### Storage (`RunStore`)
Four tables as in the Decision "Run storage": `simulation_run` (identity ID, name, `time_created`, `time_ended`, `duration_ms`, the seven vector columns as `DECIMAL(3,1)`, result columns nullable; the three series as JSON text in `CLOB`s), `simulation_parameters` (one per run, multipliers as JSON text), `machine_result` (key run ID and machine) and `run_package` (key run ID and package ID; times as simulated microseconds), with foreign keys to the run. The name needs the generated ID, so it is written by an update in the same transaction. Both writes are single transactions on one connection that is rolled back on any failure; packages are inserted in JDBC batches of 1,000. After each commit the store runs `CHECKPOINT SYNC`, so that the data is on disk when the method returns: H2 otherwise writes a commit to its file up to 500 ms later, and a backend killed in that time lost a confirmed start or end, and then gave the same ID to the next run (found by killing the container at once after each confirmation). If this last step fails at the end of a run, the end counts as not stored and is tried again, which then finds it committed; if it fails at the start, the start is refused and the committed row stays behind as an interrupted run.
Alternative: `WRITE_DELAY=0` for the whole database — rejected: it would also write each of the frequent twin snapshots on its own, and the database file would grow faster.
H2 hands out identity values in blocks of 32, so after a crash the next run's ID can be up to 32 higher than the last. IDs stay unique, positive and increasing, which is what DAT-2 asks. A run without `time_ended` that is not active is an interrupted one; no column says "running".

### Random
A single `java.util.Random` bean (Decision "Random numbers"), passed to each engine.

### Separation from the live line
`simulation.run` uses only `Machine` from the live side; a test checks its imports. A further test processes messages during a run and compares the live twins.

### API
`SimulationController` returns 201, 200, 400, 409, 500 and, during shutdown, 503; its own errors carry a message that says what is wrong. There is no mapping that deletes. `percentageDone` is elapsed ÷ total × 100; times are in simulated seconds.

## Risks / Trade-offs

- [Writing a year of packages takes seconds, during which ticks and requests wait] → status stays readable; a test measures the write.
- [A very long stored run needs memory for its package list] → a year is tested; the container has no lower memory limit than the host.
- [A shutdown with a failing database loses the results] → after a few attempts the error is logged and the run stays as interrupted, which I-13 allows for a crash.
