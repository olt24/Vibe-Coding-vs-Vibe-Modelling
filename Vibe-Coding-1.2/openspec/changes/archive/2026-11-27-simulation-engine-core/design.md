# Design

## Context

PLAN.md decides the algorithm: a pure Java discrete-event engine without Spring, clock or I/O, time as `long` microseconds, `advanceTo(simTime)`; colours from a `java.util.Random` that the caller supplies. I-11 fixes the order of events at one instant. Step 10 adds heat and overheating to the same engine, step 11 drives it from a thread and stores its results, steps 13 and 14 show its states and packages. Tracing AC-2 by hand through Tables 4.1 and 4.2 gives all its expected values, so the tables need no further interpretation.

## Goals / Non-Goals

**Goals:**
- Code that can be checked line by line against Tables 4.1 and 4.2.
- Results that are equal bit for bit however time is advanced.
- A place for step 10's cooling and overheating phases that does not change this behaviour.

**Non-Goals:**
- Thread safety: PLAN.md gives the engine to one thread.
- The speed multiplier s, wall-clock time, the random seed's configuration, storage and any API.
- An overheating counter before there is overheating; it would be 0 by construction.

## Decisions

### Whole numbers only
Time is in µs. g and each m are given in tenths (g = 1.5 is 15), as Table 3.2 allows one decimal; doubles would make expected packages ⌈T ÷ g⌉ wrong for values such as 2.1. Energy is counted in µJ: watts times microseconds, exact in a `long` even for 365 days at full power. Wh and averages become `double` only when results are read. A duration divided by m that is not a whole µs, such as 7 s ÷ 1.5, is rounded to the nearest one, once.

### States as one table
One enum `MachineState` lists all states with their machine, exact name and duration in µs at m = 1; a state without a duration is a wait state. The exits are code in the engine, one `switch` for each kind of Table 4.2 exit: end of activity, on receive, on eject, "when". Transfer edges are a list of (source machine, source states, target machine, target state). Alternative: one class per machine. Rejected: the conditions read other machines, so the behaviour would be spread over six classes that all need each other.

### The event loop
The engine keeps the current time. The next event is the earliest end of an activity or the time the next package falls due, if that is still ahead. A package that is overdue because SortingLine01 holds one needs no timed event: it is created in the loop of the instant at which SortingLine01 ejects. At each event time it first ends the due activities in process order, then repeats {creation, E1 to E6, "when" exits in process order}, each seeing what the ones before changed, until a pass changes nothing. Step 10's cooling goes between the two. Starting a run is the same loop at time 0.

### Advancing and stopping
`advanceTo(t)` runs all events up to and including `t`, but none at or after T, and ends the run once `t` reaches T. `stop(t)` runs the events before `t` only and ends the run at `t`, as events at the end time do not happen. So a caller that stops a run has to call `stop` directly: after `advanceTo(t)` the events at `t` have already happened. A time before the current one changes nothing, apart from `stop`, which then ends the run at the current time. After the end both do nothing.

### Energy
Between two events no state changes, so each machine's power is constant: the engine adds power × length to the machine, and splits the sum of the six at every minute boundary into the entry of that minute and that of its hour. Hours are kept for the whole run, minutes only the latest 300. An interval gets an entry when time first enters it, so a run that ends on a boundary has no empty last entry.

### What the engine shows
Reading gives immutable records: per machine the state, its name, the twin state and the held package; per package ID, colour, creation and completion time and the path position, which is simply the number of transfers it has made. `results()` builds the Table 4.3 values at the current time. All packages are kept, as later steps need them (at most 525,601 for 365 days at g = 1).

### Guarding purity
A test reads the engine's sources and fails on an import of Spring, on a system or wall clock, or on file and network classes, in the manner of the existing no-publish test.

## Risks / Trade-offs

- [Some states cannot be observed: SortingLine01 WaitingIncoming ends at time 0, and VacuumGripper02 P3 and VacuumGripper01 MultiIncoming, MultiOutgoing and Highbay end the moment they are entered, because the gripper only sets out when the other side already waits] → this follows from the model's own conditions (found by the long-run test, which asserts exactly this set); views will never show them.
- [A wrong exit that AC-2 and AC-3 do not reach, such as Idle3 (b)] → tests for the individual exits and conditions, and invariants checked over long runs with many speed settings: one package per machine, packages in order, none lost.
- [The "repeat until nothing changes" loop could cycle forever] → every change either moves a package, creates one or leaves a wait state for an activity, none of which can repeat at the same instant; the loop fails loudly after an impossible number of passes.
- [A 365-day run has millions of events, and step 11 must run it at s = 500] → measure how long one takes to compute.
