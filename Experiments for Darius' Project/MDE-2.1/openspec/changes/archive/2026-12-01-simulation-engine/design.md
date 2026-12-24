# Design

## Context

See proposal.md for motivation. The "Simulation engine", "Random numbers of runs", "Action log" and "Constants" decisions of `PLAN.md` and Interpretations I-1 and I-16 to I-20 apply and are not repeated.

Observed:

- Backend Java is also translated for the browser unless marked `@jsweet.lang.Erased`; the plain backend packages `dtps.ingestion` and `dtps.monitoring` are marked.
- Tests that need no domain manager belong in `backend/src/test/java`.
- On Windows a timed wait wakes only about every 15 ms. At speed 10,000 the events of a gripper slot are 50 to 200 µs apart.
- Step 10 will keep runs in the domain, publishing changes every 200 ms and at slot start, slot end and run end, and log text every 1 s (decision "Publishing run progress").

## Goals / Non-Goals

**Goals:**

- A model that can be read against SRS Tables 4.1 to 4.3.
- An interface step 10 can publish from without changing the engine.

**Non-Goals:**

- Domain classes, commands, the choice of a new seed for 0, checking user input with messages, the estimate (MOD-9), and anything in the UI.

## Decisions

**Package `dtps.simulation`, every type `@jsweet.lang.Erased`.**

- `SlotKey`: the six slots in line order, each with slot key, slot machine name, process name and its transitions (state, duration, effect), the extra-time rule and the cycle: Table 4.1 in one place. `SlotState` holds all state names.
- `RunConfig` (record): mode, slots, speed, error chance and non-recoverable share as 0–1, retries, recovery time in ms, seed, red, blue, order, verbose, as `SimConfig` will store them. It refuses values no run can have (no slot, no workpiece, speed below 1, ranges), as a safeguard; user messages belong to step 11. A full run has all six slots, a partial run its selected ones, held in line order.
- `Batch`: builds the numbered workpieces.
- `SlotProcess`: the state machine of one slot, in plant time only. It knows nothing about threads or the real clock.
- `SimulationRun`: the thread, the real clock, the order of events, stop and the run results.
- `ActionLog`: the bounded log of a slot.
- `RunObserver` with `slotChanged(SlotSnapshot)`, `logged(SlotKey, line)` and `runEnded(RunSummary)`; snapshots and summaries are immutable. The log text is read from the run (`logText(slot)`, thread safe) rather than copied into every snapshot.

**A transition is drawn at its start and applied at its end.** The extra time depends on the outcome (I-1), so the slot's stream is drawn when the transition begins: `nextDouble()` against the error chance, and for an error `nextDouble()` against the non-recoverable share and `nextInt(2)` for the message. When the transition ends, it counts: energy, plant duration, then either the error or the new state with its effects and log lines. A stop before the end leaves no trace of it (I-19). Alternative: entering the state at the start of a transition; rejected, as the SRS enters the state only without an error, and an interrupted transition would already have changed the slot.

**Events.** The run keeps one pending event per working slot (end of a transition or of a recovery wait), ordered by plant time, then line order. This order also decides which failure is first (I-20). In a full run the next slot starts at the plant time the previous one ends.

**Real time.** An event is due at the run's start plus its plant time divided by the speed, always computed from the start. The thread waits on a monitor until then; an event that is already due runs at once, so late wake-ups do not add up. `stop()` sets a flag and wakes the thread, which checks it before every event. Plant time 0 is when the thread starts, not when the run is created: found by running the tests on a fully loaded machine, where a late thread otherwise caught up on overdue events and a slot reported less real time than its schedule needs.

**Observer calls** come from the run's thread, in order, and `runEnded` is the last. A slot is reported when it starts, whenever an event changed it, and when it ends. An observer that throws is logged and does not disturb the run. The observer must not block for long, as that delays the run; step 10 only records what changed and writes later.

**Results.** Consumption is `round(2 × executed + 0.2 × downtime / 1000)` per slot, in whole Wh; the run total adds the rounded slot values, and the average is the total divided by the machines, rounded down. Throughput is not rounded. Real durations come from the same clock as the events: a slot's counts from when it was due to start.

**Assumptions where the SRS and plan are silent:** a slot's end line is written for a finished and for a permanently failed slot, not for a stopped one; every error gets an error line, a permanent one also a fatal line, and a restart a retry line; "workpiece started" is logged once per workpiece, not again for a retry; a stopped slot's `realDurationMs` is its real time until the stop, while its `duration` stays 0; a stop after the run has ended is ignored.

**Tests** in `backend/src/test/java/dtps/simulation`, without MontiGem: Table 4.1 itself, the batch, the log limit, single slots in plant time (no waiting), and whole runs through `SimulationRun`: AC-5 to AC-8 with the tolerances of SRS chapter 7, equal seeds at two speeds, 1,000 workpieces at speed 10,000, stop at speed 1 and 10,000.

## Risks / Trade-offs

- [Tests that measure real time can fail on a busy machine] → Limits are those of the SRS (±10 % or ±1 s; under 3 s for a run of about 0.7 s), and only a few tests wait; the formulas are tested in plant time. Tests wait for what the run reports instead of for a while, because its thread can start late; three tests that did otherwise failed under double load and were changed.
- [Many runs at once use one thread each] → The "Simulation engine" decision; a run mostly sleeps.
- [A slow observer slows fast runs] → Documented on the interface; step 10 measures it with domain writes.
