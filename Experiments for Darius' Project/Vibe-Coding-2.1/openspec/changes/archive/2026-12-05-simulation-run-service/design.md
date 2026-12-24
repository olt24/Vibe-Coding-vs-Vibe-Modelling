# Design

## Context

`simulation/` holds the model: `SlotProcessor` (not thread-safe) waits through `Pacer`, `SimMachine` holds state and internal attributes, `Batch.of` builds a list of objects which the processor copies. Persistence uses `JdbcTemplate` and `schema.sql`. `PLAN.md` fixes threads, pacing, tables, endpoints, validation readings and write-through. See proposal.md for motivation.

## Goals / Non-Goals

**Goals:**
- An execution layer that the next change extends with stop, logs and push without reshaping it.

**Non-Goals:**
- Stop, restart, action logs, push, export, import, UI.

## Decisions

**Request.** `SimulationRequestReader` checks a JSON tree field by field into `SimulationRequest`; binding to a class was rejected because Jackson coerces strings and fractions into integers. Import (step 12) reuses it with other defaults. Errors are `InvalidRequestException` and `NotFoundException` in `config/`, turned into `{"message": ...}` by one `@RestControllerAdvice`.

**Execution.** `RunExecution` is one active run: a coordinator virtual thread and one virtual thread per active slot; full runs join each slot before the next. A stop latch exists from the start for step 11.

**Pacing.** `RealPacer` waits on the latch until slot start + model time / speed, only when at least 1 ms ahead, and checks the latch before every transition. After the last transition the slot waits for the final deadline exactly. Deadlines use floating point so that very long model times do not overflow.

**Thread safety.** The pacer calls back before it waits; the slot thread then publishes an immutable snapshot (state, running, internal attributes, result) in a volatile field. Everything else reads only snapshots. Synchronising the processor was rejected because the tick would contend with fast slots.

**Write-through.** The execution builds an immutable `Simulation` view from the snapshots and saves it under the run's `ReentrantLock` (`synchronized` would pin virtual threads during JDBC calls): every 250 ms, at slot end and at run end; creation inserts it. After the final save it is dropped. `GET` reads the database. On shutdown nothing more is written, because the in-memory database may already be closing.

**Data.** Records `Simulation`, `SimConfig`, `SimMachineData`, `SimMachineResult` with the names of Table 5.1; internal attributes are a map served flat on the slot. Tables `simulation`, `sim_config`, `sim_machine` (one table, nullable attribute columns), `sim_machine_result`.

**Batch memory.** `Batch.of` returns a read-only list that computes each workpiece from its number; only a `RANDOM` order keeps an `int` per workpiece, shuffled by `Collections.shuffle` exactly as before. The processor no longer copies it, and the slots of a run share it. If the order cannot be allocated, the request is refused. A fixed maximum was rejected because the SRS sets none.

## Risks / Trade-offs

- [Many parallel huge random runs can still exhaust memory] -> Each is refused at creation when its order cannot be allocated.
- [A huge batch at low speed runs practically for ever] -> Intended; step 11 adds stop.
- [Timing tests on a loaded machine are flaky] -> Tolerances of the acceptance criteria.
