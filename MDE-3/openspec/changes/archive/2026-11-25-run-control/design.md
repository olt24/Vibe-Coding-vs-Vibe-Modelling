# Design

## Context

Plain Java lives in `ftdt.sim`; Spring beans only in `ftdt.service`. The engine (`SimulationEngine`), results (`RunResults`) and storage (`RunStore`) exist. Singleton attributes of a UMLP `<<singleton>>` are synchronised to every client and persisted, so status written there reaches the UI without any hand-written transport.

## Goals / Non-Goals

**Goals:** a testable control layer with a fake clock; thin commands; no live-twin access; no run ever deleted.
**Non-Goals:** UI; `SimPackage` and `SimulatedTwin` objects (steps 17, 18).

## Decisions

- **Model.** `<<singleton>> class SimulationService` with the attributes and defaults of PLAN step 13 and methods `startRun(int simulationDays, int simulationHours, int simulationMinutes, int speedMultiplier, double packageGenerationInterval, double mSortingLine01, …, double mHighBay01)` and `void stopRun()`. Generated API (read from `backend/build/umlp2java` after the model build): the singleton is `ftdt.SimulationService`, reached with `FtdtManager.getSimulationService()`, with boxed setters (`setRunActive(Boolean)`, `setActiveRunId(Long)`, `setStatusMessage(String)`, `setElapsedSimSeconds(Long)`, ...). The methods generate `ftdt.commands.StartRunTOP` and `StopRunTOP`, both `extends Request<Void>`, with a constructor taking the method arguments in order, getters for them (`getSimulationDays()`, ..., `getMHighBay01()`), `abstract StatusResult doAction()`, and `replySuccess()` / `replyFail()`. The generator refuses to run until hand-written classes `ftdt.commands.StartRun` and `StopRun` exist (error 0xC0FFEE00), so empty placeholders are added first to obtain the TOP classes, then replaced by the real commands.
- **Split.**
  - `RunRequest.validate(...)` (pure) returns the rejection text or null.
  - `Clock` is a one-method interface (`nowMs()`); the system clock is the default, tests use a fake.
  - `RunStatusSink` is the interface through which the controller writes status; the production implementation sets the singleton attributes through the generated setters, tests use a recording sink.
  - `RunPersistence` (create and finish a run) is the controller's storage hook, implemented by `RunStore` and replaced by failing versions in tests of the two storage-failure paths (start rejected with a message; run still ends for the UI when storing the results fails).
  - `RunController` (plain, all public methods `synchronized`) holds at most one active session: `start(RunParameters)`, `stop()`, `tick()`, `reset()`, `isActive()`.
  - `RunTicker` (Spring, `ftdt.service`) calls `controller.tick()` every 50 ms inside try/catch with a log line, and `controller.reset()` once at start-up.
  - The two generated commands only call a static `RunController.instance()`.
- **Pacing.** On every tick the target simulated time is `min(elapsedRealMs × s, T)` in ms, with `elapsedRealMs` from the clock since the start; the engine is advanced to it. The run ends when the target reaches T. Because the engine is exact in simulated ms the result does not depend on s (AC-8).
- **Progress.** Every 250 ms of the clock the status sink receives elapsed and total seconds, the live statistics from `RunResults` (expected, generated, completed, packages per colour, average lead time) and the overheating event count. Live real throughput = generated ÷ elapsed simulated hours (0 at time 0); at the end it equals the value of `RunResults` because elapsed = T.
- **Start.** Validate, reject if active (status message only, nothing else touched), else `RunStore.createRun`, build the engine (`SharedRandom.fromEnvironment()`), set `runActive`, `activeRunId`, clear the message, log the start, push first status.
- **End and stop.** `stop()` advances the engine to the paced target, then both paths call one `end(reason)`: `engine.finish()`, `RunResults.of(engine).toStoredValues()`, `RunStore.finishRun(id, values, now, realDurationMs)` with `LocalDateTime.now()`, set `runActive=false`, `activeRunId=0`, `lastEndedRunId`, final status, log. A failure while storing is logged and leaves the run flagged as running only in the database; the status still shows inactive so the UI is never stuck.
- **Logging.** `java.util.logging`; overheating events are logged as they appear by remembering how many engine events were already logged.
- **Live twins.** The control classes import nothing from `ftdt.ingest` and never call a live-twin setter; a test compares all twin values before and after a run.
- **Restart.** `reset()` sets `runActive=false`, `activeRunId=0`; the interrupted run record stays (SIM-9).
- **Tests.**
  - Unit tests with the fake clock and a recording sink: validation, second start, pacing, progress, stop, end, AC-7, AC-8.
  - Mock-based tests on the singleton and the stored run.
  - A database-backed restart read-back.
  - An integration test that runs the real ticker and the real commands with a short run and the system clock.

## Findings during apply

- **Frontend sees the commands.** The generated `SimulationService.ts` calls `new StartRun(...)` and `new StopRun()`, so the command classes must be visible to JSweet: with `@jsweet.lang.Erased` on the class the frontend build fails (`TS2304: Cannot find name 'StartRun'`). The two classes therefore carry no `@Erased`; only their `doAction()` is annotated `@BackendOnly(BackendOnlyModes.THROW_ERROR)`, which keeps the plain-Java controller out of the transpiled code.
- **Defaults of long and double attributes** must be written `0L` and `0.0` in the model; `0` does not compile in the generated singleton.
- **Gradle daemon memory.** One full build ran out of heap in the file watcher; `gradle --stop` and a rerun fixed it.
- **Real backend start.** On a fresh database the backend logs `Run control reset: no active run`; a `NoSuchFieldError` from Spring devtools in `Thread-0` also appears in the logs of earlier steps and is unrelated.

## Risks / Trade-offs

- [Singleton setters called from the runner thread] → writes go through the generated setters like the live-twin flush does; the controller keeps a minimal write rate (250 ms).
- [Generated command API differs from the assumption] → read it before writing the commands and amend this file.
