## Context

`SimulationEngine`, `RunResults` and `RunStore` exist. The model has no service yet; MontiGem generates a command per method of a `<<singleton>>` class, whose behaviour is written by hand. PLAN fixes the singleton's attributes and methods, a runner thread in `ftdt.service` ticking every 50 ms with progress every 250 ms, and pacing separate from the clock. Step 14 tests commands in GUI tests, where no Spring beans run.

## Goals / Non-Goals

**Goals:** AC-7, AC-8, one place that owns the active run, testable without sleeping.

**Non-Goals:** UI, `SimPackage` and `SimulatedTwin` mirroring (steps 16, 17), resuming a run after a restart.

## Decisions

**D1 – A plain controller owns the active run.** `ftdt.sim.RunController` validates, starts, ticks, publishes and ends. Commands and the runner both call the one instance `RunController.shared()`; its methods are `synchronized`, so a command never meets a half-finished tick. Putting this into a Spring bean was rejected: commands also run where no Spring context exists (tests with mock persistence), and `ftdt.sim` is where the other run helpers live.

**D2 – Clocks are handed in.** The controller takes a monotonic nanosecond source for pacing and a wall clock for `timeCreated` and `timeEnded`. `ftdt.sim.Pacing` is the arithmetic: simulated ms = min(elapsed real ms × s, T). Tests install a controller with a clock they set themselves.

**D3 – The runner is a bean with its own thread.** `ftdt.service.SimulationRunner` calls `tick()` every 50 ms on a single-threaded executor of its own. The shared Spring scheduler was rejected: storing the results of a long run would delay the live twins (PER-2). Every tick is wrapped in try/catch with a log line.

**D4 – What "active" means.** The synchronised `runActive` is what users see and what a start is checked against. If the controller still holds a run while the singleton says none (a fresh database in tests), that run is dropped.

**D5 – Publishing.** At start, then whenever at least 250 ms passed since the last publication, and at the end. Only changed values are set, so that clients get no traffic without news. Values come from `RunResults.of(engine)`; throughput therefore uses the configured T (Table 4.3).

**D6 – Ending.** Advance to the paced time (for a stop: the time elapsed at the stop), `finish()`, `RunStore.finishRun` with the real duration, then clear `runActive` and `activeRunId` and set `lastEndedRunId`. If storing fails, it is logged and the application is still released, otherwise no further run could ever start.

**D7 – Interrupted runs.** On shutdown the runner stops the active run (reason "shutdown"). At start, before ticking, a singleton that says a run is active is cleared and that run is marked ended through a new `RunStore.endInterrupted(runId, time)`, which leaves its results empty. PLAN does not cover this; without it a crash would leave SIM-6's flag set for ever and block new runs. `activeRunId` is set right after the run is stored.

**D8 – Messages.** `statusMessage` holds the reason of a rejected request. It is emptied by an accepted request and when a run ends, because "a run is already active" no longer holds then.

**D9 – The singleton exists from the start.** A client can only read `SimulationService` once the backend has created it, so `initEntities()` does that. The mock persistence of the test setups answers a lookup of a singleton by ID with "not found"; a hand-written `ftdt.FtdtMock` (TOP mechanism) answers it like the real manager, without which no GUI test could read the service.

**D10 – Commands.** The generator names the command classes `StartRun` and `StopRun`; their `doAction` carries `@BackendOnly(THROW_ERROR)`.

## Risks / Trade-offs

- [An interrupted run with empty results counts in the optimizer (OPT-3 counts every run with a vector)] → only after a crash; recorded here for step 21.
- [Storing a year-long run blocks commands for a few seconds] → acceptable for one user action at the end of such a run.
- [Generated command classes are transpiled into the frontend] → mark backend behaviour so the frontend build skips it, as the generated code requires.
- [Schema change] → set `backend/data/` aside.

## Open Questions

None.
