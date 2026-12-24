# Design

## Context

`SimulationEngine` is not thread-safe and moves only when called. The database is H2 behind a small connection pool, with a hand-written schema script and a test that allows only constant, prepared SQL and no destructive statement. Spring destroys beans in the reverse order of their dependencies. PLAN.md decides the pacing (one single-thread executor that owns the engine, ticking every 100 ms, target = min(T, real time × s) from `System.nanoTime`), the tables, the run name and the parameter format.

## Goals / Non-Goals

**Goals:**
- Only one thread ever touches an engine; HTTP requests never wait for a tick or for a large run to be stored, except the stop request that causes it.
- Tests that pace a run tick by tick without waiting in real time.

**Non-Goals:**
- Reading stored runs through the API (steps 15 and 16), pushing progress (step 12), the fixed seed (step 20).
- Resuming an interrupted run.

## Decisions

### The run service
`RunService` owns the executor. A start first claims the single run slot with an atomic flag, so any other start is refused at once, then does its work on the executor: store the run, create the engine, note `nanoTime`, begin ticking. The slot is released only after the end has been stored (or has failed). A stop is a task on the same executor, so it cannot race a tick: if the run ended just before, there is nothing to stop. After every task the service publishes an immutable status that `GET` reads without the executor.

On a tick the target is min(T, elapsed × s), computed from the start each time, so that late ticks do not slow a run. A stop calls the engine's `stop` with the target directly, not `advanceTo` first, so that what is due exactly at the stop does not happen (I-11).

### Clock and ticks in tests
Time comes from a `RunClock` bean (`nanoTime` and the wall clock). Tests supply their own, give the service a tick period too long to fire, and call a package-visible method that runs one tick on the executor and waits. At s = 10, AC-8 is then 9,000 real ticks of 100 ms of fake time each, and at s = 500 it is 180, so the two runs are paced as differently as in reality.

### Progress
The status needs counts many times a second, and `results()` walks every package (up to 18 ms for a year). The engine gets a `progress()` that reads running totals: time, expected, generated, completed and overheatings.

### Parameters
The body is read as text and parsed with Jackson with decimals as `BigDecimal`, so that 1.15 and 1.00000000000000001 are seen as they were written. A number counts as whole if its value is (2.0 is 2). Ranges are compared before decimals are counted, so that a huge exponent costs nothing. All faults give a `{"message"}` naming the field. The status echoes the parameters in the canonical form of the PLAN.md format.

### Tables
`simulation_run` has the identity ID, name, times, duration, the seven vector columns as `DECIMAL(3,1)` in the OPT-3 order, which is not process order, and the stored results, the three series as JSON text. All result columns are null until the run ends. `simulation_parameters` holds the parameters as entered, the multipliers as JSON text. `machine_result` has one row per machine, `run_package` one per package with times in simulated microseconds. The name needs the ID, so it is set in the same transaction as the insert.

The end is one transaction: update the run, insert six machine results, insert the packages in batches of 1,000.

After both commits the store runs `CHECKPOINT SYNC`. By default H2 writes committed data to disk up to 500 ms later: verification showed that a crash right after the commit lost the whole run, or its results, although the API had answered that they were stored. Two syncs per run cost next to nothing. Snapshots keep the default, as their specification allows losing the last second.

### When storing fails
At the start the transaction is rolled back and the request fails with 500. At the end it is rolled back, the error is logged, and the slot is released: PLAN.md says the flag clears only after the commit, but without a commit it would stay set until a restart. The run then looks interrupted (I-13). A stop request that caused it gets 500. A failure inside a tick ends the run the same way.

### Shutdown
`RunService` depends on the store and so on the database, so Spring destroys it first. It then refuses new starts, stops the active run on the executor and waits for it to be stored. In Compose the backend gets `stop_grace_period: 2m`; Docker's default of 10 s could cut off a large run.

### Requests from other sites
A servlet filter on `/api` refuses POST, PUT, PATCH and DELETE whose `Origin` is not the request's own, using Spring's `CorsUtils.isCorsRequest`, which compares scheme, host and port. The start also requires `Content-Type: application/json`, which a page of another site cannot send without a preflight that fails. This is the same protection `/ws` has. PLAN.md does not ask for it; without it, any web page open on a computer in the network could start or stop runs.

### The random generator
A single `java.util.Random` bean, unseeded, as the decision "Random numbers" says; the engine of every run draws from it.

## Risks / Trade-offs

- [Storing a year of packages could take long or need much memory] → measure it with a file database, with batches inside one transaction; the grace period covers it.
- [A reverse proxy that changes host or port would make own-page requests look foreign] → FT-DT is deployed without one; the README states the rule.
- [The status can be up to one tick old] → 100 ms, well within the 1 s the spec allows.
