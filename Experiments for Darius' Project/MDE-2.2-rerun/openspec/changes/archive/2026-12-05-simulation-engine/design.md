# Design

## Context

The backend has monitoring only. `dtps.machines.LineMachine` already names the six line machines in line order with their slot keys. Backend sources are also given to the frontend transpiler, so backend-only types carry `@jsweet.lang.Erased`; a transpiler crash can leave the build green.

## Goals / Non-Goals

**Goals:**
- The model of chapter 4 as plain Java, testable without database, broker or Spring.
- An interface step 10 can connect to domain objects without the engine knowing them.

**Non-Goals:**
- Domain classes, commands, publishing at intervals, run duration ticks, UI, the estimate (MOD-9 belongs to the configuration form).

## Decisions

**Package `dtps.simulation`.** Slots are identified by `LineMachine`. Process data (transitions with state, duration, effect; surcharges; slot machine name; process name) is one table in the package. The engine has its own enums; step 10 maps them to model enums by name.

**One thread per run, virtual plant clock** (`PLAN.md`, Simulation engine). A priority queue holds one pending event per running slot, ordered by plant time, then line order. An event is due at wall start + plant time / speed (`System.nanoTime`); due events execute without sleeping; otherwise the thread waits on a condition that a stop signals. The stop flag is read before every event, so a stop also ends a run whose events are all overdue.

**Transition = decide at start, count at completion.** The roll is drawn when a transition starts, because extra time depends on its success (I-1). A successful transition's state is entered at its start, so that a view shows what the machine is doing; energy, plant time and effects are counted when it completes, so an interrupted one counts nothing (I-19). A failing transition keeps the previous state for its base duration and then goes to ERROR. A recovery is a second kind of event.

**Random numbers** exactly as `PLAN.md` (Random numbers of runs): shuffle with `new Random(seed)`, one stream per slot.

**Observer.** `RunObserver` receives immutable snapshots: a slot changed (state, running, internal attributes, result), a log line, a slot ended, the run ended (state, reason, totals, duration). Calls come from the run's thread. An exception thrown by the observer is logged and does not stop the run. `SimulationRun` also offers the current snapshot of the run and each slot's log text, readable from other threads.

**Log.** `ActionLog` keeps at most 400 lines including the leading skip line, thread-safe; lines start `HH:mm:ss.SSS `, the clock is injectable. Text is joined only when read.

**Constants** `TOOL_SWAP_MS`, `ENERGY_PER_TRANSITION`, `IDLE_DRAW`, `MAX_LOG_LINES` go into `dtps.Constants`.

## Risks / Trade-offs

- Windows timer waits are coarse (about 15 ms). Due times are absolute, so the error does not add up.
- The tolerance tests run real runs; AC-6 takes about 6 s.
- Observer work runs on the run's thread; a slow observer slows fast runs. Step 10 must only record there.
