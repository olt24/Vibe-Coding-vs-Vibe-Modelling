# Design

## Context

The model (step 09) has `SlotProcessor` (with `Pacer`, synchronised `snapshot()`), `ModelRunner` and `Batch`; persistence in this project is hand-written JDBC with `schema.sql`. PLAN.md fixes virtual threads, deadline pacing, the table design, the endpoints and the validation rules (I-9, I-10, I-12). See proposal.md for scope.

## Goals / Non-Goals

**Goals:** a real-time run engine that agrees with the oracle, strict validation, persisted runs.
**Non-Goals:** stop, restart, export/import, logs, estimate, UI, push messages for simulations.

## Decisions

- **Request parsing**: `RunRequestParser.parse(JsonNode)` checks types strictly (`isIntegralNumber`, `canConvertToInt`, `isTextual`, `isBoolean`), applies SIM-9 defaults for missing keys and throws `InvalidRequestException` with the key in the message. The controller reads the body as text and parses it with Jackson itself, so malformed JSON and type coercion cannot slip through `@RequestBody`.
- **Entities as tables**: `simulation`, `sim_config` (owned by the run or by a slot, chances stored 0-1, recovery in ms), `sim_machine` (state, running flag and the internal attributes as columns), `sim_machine_result` (unique per machine). The repository uses `JdbcTemplate`; results are written with `MERGE ... KEY (sim_machine_id)`.
- **Execution**: `SimulationService` creates the run (persist, then start). A virtual-thread coordinator per run runs a full run's slots in sequence or starts one virtual thread per slot for a partial run and joins them. Each slot has its own `RealPacer` and `SlotProcessor` over `Batch.copy`. A run's persistence is serialised by a lock on its `ActiveRun`.
- **`RealPacer`**: `advanceTo(modelTimeMs)` computes the absolute deadline `start + modelTimeMs x 1e6 / speed`; no wait if less than 1 ms ahead; otherwise `latch.await(remaining)` until the deadline or a stop. An interrupt counts as a stop. Alternatives: `Thread.sleep` per transition - rejected, delays accumulate with coarse timers.
- **Tick**: a daemon `ScheduledExecutorService` runs every 250 ms and persists active runs from `SlotProcessor.snapshot()`; slot end and run end persist synchronously. `@PreDestroy` releases all stop latches and shuts the tick down.
- **First failure**: `ModelRunner.firstFailure(results)` (smallest model time, ties to the earlier slot) is shared by the oracle and the service (I-12).
- **Failure of the engine**: any `RuntimeException` in a run thread is caught, logged and turns the run into FAILED "Internal error: ...".
- **Views**: records for JSON (`SimulationSummary`, `SimulationDetails`, `MachineView`, `ConfigView`, `ResultView`); the internal attributes appear as a map of the attributes of the slot's type.
- **No coupling to monitoring** (ING-7): the simulation package imports nothing from `monitoring`.
- **Tests**: unit tests for the pacer and the parser; MockMvc/service tests with real timing windows (generous upper bounds); comparison with `ModelRunner` for agreement and speed independence; direct database checks for persistence.

## Risks / Trade-offs

- [Timing tests can be flaky on a loaded machine] -> bounds follow the SRS tolerance (10 % or 1 s) and are wide.
- [Virtual threads pin carriers during JDBC calls] -> writes are short and at most 4 per second per run.
- [Context shutdown during a test run] -> `@PreDestroy` releases waiting runs.
