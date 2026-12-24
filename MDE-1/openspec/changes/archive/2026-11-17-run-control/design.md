# Design

## Context

`RunStore` (step 09) stores runs, `SimulationEngine` (steps 10 and 11) is exact and independent of how fast it is driven, and `RunResults` (step 12) computes the Table 4.3 values and the stored outcome. Backend code that writes through the generated manager from non-command threads exists already (`LiveTwinSync`). MontiGem generates a command class for each method of a singleton; its behaviour is written as hand-written code (HWC) extending the generated `...TOP` command. See proposal.md for the motivation.

## Goals / Non-Goals

**Goals:**
- Start, pace, stop and store a run exactly as in the plan, with every piece that needs time or threads replaceable in tests.
- A thin glue layer (commands, Spring bean, singleton writes) over plain, tested classes.

**Non-Goals:**
- The Simulation page (step 14), package tracking and simulated twins (steps 16 and 17), handling of runs left running by a crash (open point from step 09; the plan has no requirement for it).

## Decisions

**D1: Model.** A `<<singleton>> class SimulationService` with the defaulted attributes and the two methods of the plan. After the model change the backend is rebuilt, the generated build message tells which backend command classes are required and where, and the 63-byte schema check is run over every identifier of `Ftdt.sql`. The development database has no schema migration, so `backend/data/` (the file `backend/data/ftdt.mv.db`; the backend runs from `backend/`) is deleted before the next real start.

**D2: Plain classes in `ftdt.sim`.** `RunLimits.validate(...)` returns null or a clear message naming the field and range (T between 1 minute and 365 days = 525,600 minutes; days 0 to 365; hours 0 to 23; minutes 0 to 59; s 1 to 500; g 1.0 to 5.0 and each m 0.5 to 2.0 in steps of 0.1, checked with a 1e-9 tolerance). `RunClock` (`nowMillis()`) with `SystemRunClock`. `RunProgress` is a value class for the progress and live statistics. `RunSession` holds the engine and the pacing: simulated time = elapsed real milliseconds × s, capped at T × 60,000; `tick()` advances the engine and reports when T is reached; `stopNow()` advances to the current simulated time and ends; results and progress come from `RunResults`; new overheating events are reported once. It never sleeps or uses threads.

**D3: `RunController` (Spring bean in `ftdt.service`).** `start(...)`, `stop()`, `isActive()`; one lock guards start, stop and tick. `start` validates (`RunLimits`), rejects a second start ("A run is already active"), stores the run (`RunStore.createRun`), shows it active in the service and starts a daemon thread (a single-thread scheduled executor named `ftdt-run`) that calls `tick()` every 50 ms and pushes progress every 250 ms real time (also once at start and once at the end). The run ends when `tick()` reports T (reason "completed") or when `stop()` is called (reason "stopped"): the session is finished, `RunStore.finishRun` stores the outcome, the real duration and the end time, the service shows no active run (`activeRunId = 0`) and `lastEndedRunId` is the run id. `stop()` finishes the run synchronously under the lock at the current simulated time (so the stop instant is exact and testable). A failure while storing the results is logged as a warning and the run is still marked as not active. The controller takes a `RunClock` and a flag whether it schedules its own thread; tests set the flag off and call a package-private `tick()` with a fake clock. A static `getInstance()` set by the bean lets the commands reach it.

**D4: Writing the service.** The attributes of the singleton are written through a small `RunStatusSink` interface; the production sink uses the generated singleton accessors, tests can use a capturing sink or the generated mock.

**D5: Commands.** Two HWC commands (names and package as the generated code requires) call `RunController.getInstance()`; if the controller is not available they set the status message "Run control is not available".

**D5b: Frontend build (found by the full build).** The generated client code of the singleton calls `new StartRun(...)`, so the frontend transpiles the two command classes, and `RunController` does not exist there. The `doAction()` methods of the HWC commands are therefore annotated `@umlp.jsweet.extension.annotation.BackendOnly(BackendOnlyModes.THROW_ERROR)`: they are not transpiled and would fail fast in a browser, while the backend behaviour is unchanged.

**D6: Logging.** `java.util.logging` only: INFO at start (id and parameters), INFO at end (id, reason, generated packages), INFO for every overheating event (run id, machine, simulated time), WARNING for a failed finish.

**D7: Live twins.** The run code uses only `RunStore` and the service singleton, never the live twins, snapshots or samples (ING-9).

**D8: Not handled.** A run left running by a crash stays running; the plan has no requirement for it (open point from step 09).

**D9: Tests.** `RunLimitsTest` (every boundary), `RunSessionTest` with a fake clock (pacing, cap, stop, AC-7 at engine level, AC-8 at s = 10 and 500 without threads), `RunControllerTest` on the generated mock manager (second start, invalid parameters, AC-7 end to end, completion, progress pushes, stop when idle, start after the end, log lines including an overheating line, live twins unchanged), `RunControllerRestartTest` on a real H2 file, a test of the production sink, and a smoke test of the commands where feasible. A mutation check (a wrong stop time, or letting a second start through) is run and restored.

## Risks / Trade-offs

- [How the generated commands for singleton methods look] -> the build message and the generated sources show what is required; the commands stay thin.
- [Writing the singleton from the runner thread] -> the live sync already writes from scheduler threads; the mock tests prove the values arrive, a real start shows no errors.
- [Progress pushed more often than every 250 ms] -> the session pushes on a fake or real clock only when 250 ms have passed; tested.
- [Crash leaves a run marked running] -> recorded as open (D8).
- [Model change] -> rebuild, schema check and database reset as in D1.
