# Design

## Context

Existing: the simulation model (`SlotProcessor`, `Pacer`, `SlotListener`, `Batch`, `SlotKey`, `Processes`), the H2 in-memory database with `schema.sql`, Spring MVC with REST controllers returning JSON, and Java 21. PLAN.md Decisions fix: virtual thread per active slot and a coordinator per run; deadline pacing; write-through persistence (250 ms tick, synchronous at slot and run end); table design (`simulation`, `sim_config`, `sim_machine`, `sim_machine_result`); data names; REST endpoints; interpretations I-9, I-10, I-12, I-15. Stopping, logs and push are later changes.

## Goals / Non-Goals

**Goals:** correct execution and results, validation, persistence, a stop latch ready for the next change, speed independence, PER-4.
**Non-Goals:** stop/restart endpoints, action log text and storage, WebSocket push of simulation messages, UI, import and export.

## Decisions

- **Package `com.SE.Vibe.Coding_Base.simulation.run`** for the service layer (the model stays in `simulation`).
- **Model additions**: `SlotOutcome.RUNNING` (progress snapshots only) and `SlotProcessor.snapshot()` returning a `SlotResult` from volatile counters (`state`, `plantMs`, `downtimeMs`, `executed`, `errors`, `processed`, `internal`); `internal` is copied under a small lock held by the processor when it applies an effect (effects touch only a few fields, so the lock is cheap).
- **`SimulationRequestParser`**: takes the request body as a `JsonNode` and returns a `RunConfig` record (name, speed, fullRun, machineKeysAsSent, selected `List<SlotKey>` in line order, percentages, retries, recoverySec, red, blue, order, seed, verbose) or throws `ValidationException(message)`. Strict typing: `isIntegralNumber()` and `canConvertToInt()` for integers, textual for strings and enum names; missing keys use defaults; unknown keys ignored. A single place so a later import endpoint reuses it.
- **`RealTimePacer`** implements `Pacer`: constructed with the slot start `System.nanoTime()`, speed and the run's `CountDownLatch stopLatch`; `awaitModelTime(modelMs)`: if the latch is released return false; `deadline = start + modelMs * 1_000_000 / speed`; if `deadline - now >= 1 ms` wait with `stopLatch.await(deadline - now, NANOSECONDS)` (returns false when released), else return true; a short late-check loop ensures the deadline is reached.
- **`RunExecution`** (one per active run): holds the run id, the stop latch, the `RunConfig`, the slots (`SlotRuntime`: slot key, `SlotProcessor`, ids, started flag, start/end times, result) and the coordinator. `execute()` runs on a virtual thread: full run starts each slot's processor in the coordinator thread one after another (stopping at the first FAILED/STOPPED outcome); partial run starts one virtual thread per slot and joins them. At slot start it creates the `sim_machine_result` row, marks the slot running; at slot end it computes `realDurationMs` and `duration = max(1, realMs / 1000)` and writes synchronously; at run end it computes state, failure reason, totals and writes synchronously. Failure reason for partial runs: among FAILED slots, the smallest `simulatedDurationMs + downtimeMs`, ties by line index.
- **Tick**: a single shared `ScheduledExecutorService` (daemon) ticks every 250 ms over all active executions, calling `RunExecution.persistProgress()` which writes slot states, results from `snapshot()`, the run `duration` (whole seconds since start, only grows) and totals; a run that ended is removed from the active set after its final synchronous write.
- **`SimulationRepository`** (JdbcTemplate, hand-written SQL): `insertRun(config, slots)` creates the `simulation` row, one `sim_config` row for the run, and per slot one `sim_machine` row plus its `sim_config` copy with `process_name`; update methods `updateRun`, `updateSlot`, `upsertResult`; loaders build the read models. Tables (`schema.sql`):
  - `simulation(id BIGINT identity PK, name, state, failure_reason, full_simulation, machine_keys, start_time TIMESTAMP, duration INT, total_consumption BIGINT, avg_consumption BIGINT, count_machines INT)`;
  - `sim_config(id identity PK, simulation_id BIGINT, sim_machine_id BIGINT NULL, speed_modifier INT, error_chance DOUBLE, non_recoverable_error_chance DOUBLE, max_retries_per_package INT, error_recovery_time_ms INT, random_seed BIGINT, red_packages_count INT, blue_packages_count INT, package_order, verbose_log BOOLEAN, process_name NULL)`;
  - `sim_machine(id identity PK, simulation_id, slot_index INT, slot_key, name, current_state, running BOOLEAN, item_grabbed BOOLEAN NULL, oven_light, item_in_oven, saw_running, turntable_position NULL, item_on_cantilever, crane_position NULL, stored_items INT NULL)`;
  - `sim_machine_result(id identity PK, sim_machine_id UNIQUE, machine_name, processed_packages_count, total_packages_count, error_count, downtime_ms, simulated_duration_ms, real_duration_ms, consumption BIGINT, throughput DOUBLE, duration INT)`.
- **`SimulationService`** (`@Service`): `start(JsonNode)` validates, resolves the seed (`1 + random.nextInt(Integer.MAX_VALUE)` for 0, the generator injectable for tests), inserts the run, registers and starts the `RunExecution`, returns the run view; `list()` and `get(id)` read from the repository. Holds `ConcurrentHashMap<Long, RunExecution>`.
- **Views** (records serialized by Jackson with the Table 5.1 names): `SimulationView`, `SimMachineView`, `SimConfigView`, `SimResultView`; chances as `percent / 100.0`, recovery in ms.
- **`SimulationController`**: `POST /api/simulations` (body `JsonNode`, 201), `GET /api/simulations`, `GET /api/simulations/{id}` (404 via `NotFoundException`); `@RestControllerAdvice` maps `ValidationException` to 400 `{"message"}` and `NotFoundException` to 404.
- **Tests**: unit tests for the parser (each refusal and the defaults), pacer (deadline accuracy, no accumulation, stop latch), repository round-trip; service tests with a Spring context on its own database URL for AC-5 (about 1 s, 144 Wh, average throughput 548.6), AC-6 (about 6 s at speed 10), AC-7 (only sortingLine has a result), AC-8 (about 0.3 s), two speeds equal, parallel partial run, failure-reason rule with a controllable setup, and PER-4 (real-paced, under 3 s); MockMvc tests for the endpoints; waiting uses polling with timeouts, never fixed sleeps for correctness.

## Risks / Trade-offs

- Timing tests depend on machine speed → assertions use generous bounds (for example 0.5 s to 2.5 s for "about 1 s") and absolute deadlines keep the real run close to the model.
- Two writers (tick and slot end) touch the same rows → all writes of a run go through one lock in `RunExecution`, so the final synchronous write always wins over a late tick.
- Persisting every 250 ms for many runs costs little in the in-memory database.
