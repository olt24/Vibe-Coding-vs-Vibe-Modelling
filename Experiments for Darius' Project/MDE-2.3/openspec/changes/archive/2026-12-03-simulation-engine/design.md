# Design

## Context

The backend has no simulation code. `PLAN.md` fixes the engine (event-driven virtual plant clock, one
thread per run), the order of random draws and the log format. Domain objects, services and the
publishing of progress come in the next step.

## Goals / Non-Goals

**Goals:**
- The model of SRS chapter 4 as plain Java in `dtps.simulation`, testable without Spring or database.
- An interface that the next step can connect to domain objects without changing the model.

**Non-Goals:**
- Domain entities, commands, run durations updated every second, batching of writes.
- The estimate of MOD-9.

## Decisions

### Parts

```
RunParameters --> SimulationEngine (thread, wall clock, stop, observer, run totals)
                     |
                     +-- SlotRun per started slot (plant clock, one pending event)
                     |      +-- batch, own java.util.Random, results, SlotInternals
                     |      +-- ActionLog
                     +-- SlotType (key, machine name, process name, transitions)
```

`SlotRun` knows only plant time. It is always waiting for exactly one event, the end of a transition or of
a recovery wait. `SimulationEngine` keeps a queue of the running slots ordered by that event's plant time,
ties by line order, and fires an event when real time has reached start + plant time / speed. Due events
are fired without sleeping. The wait is on a latch that `stop()` opens; the stop flag is also read
between events.

### Rolling a transition
The error roll is drawn when a transition begins, because its length depends on the outcome: only a
successful transition has the extra time (I-1). Each slot has its own random stream, so drawing early
changes no value. Nothing counts before the transition ends, so a stopped transition leaves no trace.

### Consumption
In integers: one Wh is 5,000 ms of downtime, so
`(transitions * 2 * 5000 + downtimeMs + 2500) / 5000` rounds half up without floating point error.

### Observer
`SimulationObserver` reports slot start, state entered with a copy of the internal attributes, changed
result, new log line, slot end and run end, all on the run's thread. Results are immutable records. The
log of a slot is an `ActionLog` object whose methods are synchronized, so that a consumer can read its
text from another thread when it chooses to.

### Log lines
Every line starts with `HH:mm:ss.SSS ` of an injectable clock; the skipped line is `<n> lines skipped`.
Each started slot logs its end. A stopped slot logs its end first and the last one in line order then
`Stopped by user`, so the stop is logged once and is the last line there.

### Names
Engine types avoid the names that the domain model of the next step is likely to use (`ProcessState`,
`RunStatus`, `BatchOrder`).

## Risks / Trade-offs

- A slow observer slows the run, since it is called on the run's thread. The next step must only record
  values there and write them elsewhere.
- An observer that throws ends the run's thread. The engine catches it, logs it and ends the run as
  FAILED, so that no run stays RUNNING for ever.
- Tests that measure real time depend on the machine; they use the tolerances of SRS chapter 7.
