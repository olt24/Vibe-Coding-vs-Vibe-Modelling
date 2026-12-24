# Design

## Context

`ftdt.sim` holds only `SimConstants` and the run-store classes. This change adds the model of SRS Chapter 4 as plain Java (all classes `@jsweet.lang.Erased`), so that the pacing layer of step 13 can drive it with a clock and tests can run it without any. Heat and overheating follow in step 11 and add phases to a machine, so the machine representation must leave room for a state that overrides the normal power and twin state. See proposal.md for the motivation.

## Goals / Non-Goals

**Goals:**
- SRS Tables 4.1 and 4.2 as data, checked by tests against the SRS.
- Deterministic, pacing-independent results; AC-2 and AC-3 values reproduced.

**Non-Goals:**
- Heat, overheating, results computation (`RunResults`), persistence, runner thread, any UI.

## Decisions

**D1: Names.** `LinePackage` instead of the plan's `Package` (clash with `java.lang.Package`; step 14 also adds a generated `SimPackage`), `SimMachineState` (IDLE, RUNNING, OVERHEATED) instead of a `TwinState` (exists in `ftdt.ingest`), `PackageColour` (RED, BLUE, WHITE) as a plain enum (the model's `Colour` has a `NONE` value and lives in generated code).

**D2: The model as data (`MachineModel`).** Machines in process order; per machine a list of state definitions: name, duration in seconds (0 = wait state), the on-receive target, the on-eject target (none = stay), the target after the duration, and an ordered list of "when" exits, each with conditions of the form "machine X is in one of these states". Two exits are special: `SortingLine01` `Running` chooses its target by package colour, and `HighBay01` `StoringPacket` completes the package. The six edges are data too (source machine and states, target machine and state). Summary of Table 4.2 (duration s):
- SortingLine01: WaitingIncoming*, Running 5.28, WaitingOutgoingRed/Blue/White.
- VacuumGripper02: P1*, P1toP2 12, P2, P2toP3 16, P3, P3toP4 2, P4, P4toP2 3.
- ConveyorBelt01: WaitingIncoming*, WaitingGripper, Running 3.68, WaitingOutgoing.
- VacuumGripper01: Idle*, IdleToConveyor 7, Conveyor, ConveyorToMultiIncoming 5, MultiIncoming, MultiIncomingToIdle2 5, Idle2, Idle2ToIdle3 3, Idle3, Idle3ToMultiOutgoing 15, MultiOutgoing, MultiOutgoingToHighbay 6, Highbay, HighbayToIdle3 3, Idle3ToConveyor 2.
- MultiProcessing01: WaitingIncoming*, WaitingGripper, Running 33, WaitingOutgoing.
- HighBay01: NotReadyToReceive*, GettingReadyToReceive 32, WaitingForGripperToLoad, StoringPacket 32.
(* = initial.) The tests compare this table with the SRS values.

**D3: Instant semantics (interpretation).** The plan's Decisions say the engine "processes every event ≤ simMs". AC-2 (T = 5 min, g = 5) needs exactly one generated package, but the second creation falls due at exactly 300,000 ms, so an inclusive end would generate two; and MOD-10 forbids creating packages once the run has ended. Taken: `advanceTo(t)` processes events strictly before `t` and counts energy up to `t`; events at exactly `t` are processed by the next call (so stepping in small increments never loses an event), and never after `finish()`. Advancing to an earlier time throws `IllegalArgumentException`.

**D4: Event loop.** The engine keeps a time `now`, each machine's state, its timer end (for activities) and its package, and the next creation time. `advanceTo(t)` repeats: find the earliest pending time (timers, creation) strictly before `t`; count energy up to it; process the instant (due timers in process order, then the repeat loop of creation, E1 to E6, "when" exits in process order until nothing changes); at the end count energy up to `t`. The instant 0 is processed on the first call. Time and energy are exact: `long` ms and an accumulator of W × ms divided by 3,600,000.

**D5: Creation timer.** The next creation is due `round(g × 60,000)` ms after the actual creation of the previous package (interpretation 4); at time 0 the first one is due.

**D6: Machine hook for step 11.** A machine exposes its power and its twin state through two small methods, so step 11 can add an overheated phase (0 W / 60 W, OVERHEATED) without changing the engine loop.

**D7: Random.** `SharedRandom` wraps `java.util.Random`; the seed comes from the environment variable or the system property `FTDT_RANDOM_SEED` (the variable first), or is random; a constructor with an explicit seed serves tests. A colour is `nextInt(3)` mapped to RED, BLUE, WHITE.

**D8: Hand trace (single package, all m = 1.0, empty line), used as a test.** Creation 0; SortingLine01 Running until 5.28; VacuumGripper02 P1toP2 from 5.28 to 17.28; transfer E1 and P2toP3 to 33.28; E2 at 33.28, ConveyorBelt01 Running 35.28 to 38.96; VacuumGripper01 IdleToConveyor 35.28 to 42.28; E3 at 42.28, ConveyorToMultiIncoming to 47.28; E4, MultiIncomingToIdle2 to 52.28; MultiProcessing01 Running 52.28 to 85.28; Idle2ToIdle3 to 88.28; HighBay01 GettingReadyToReceive 88.28 to 120.28; Idle3ToMultiOutgoing 120.28 to 135.28; E5; MultiOutgoingToHighbay to 141.28; E6; StoringPacket to 173.28 (completion, lead time 173.28 s as in AC-2).

**D9: Tests.** Plain JUnit tests: `MachineModelTest`, `SharedRandomTest`, `SimulationEngineTest` (the trace, AC-2, AC-3, AS-2 at m = 1 and 2, determinism, step-size independence, instant semantics, finish, invariants over a 12-minute run: with g = 1.0 and 20 minutes `VacuumGripper01` would receive more than 20 packages, which is outside the range where heat can be ignored). Findings while testing: AC-2 and AC-3 values (lead time, energy per machine, total energy, processed steps, counts) matched on the first run, and the model tables are checked against the SRS by `MachineModelTest`.

## Risks / Trade-offs

- [Interpretation D3 differs from the plan's wording] -> recorded here and in the spec; tests cover the boundary.
- [Intricate "when" conditions] -> the hand trace and AC-2/AC-3 totals are the reference; the model tables are checked against the SRS.
- [Runs are only valid while no machine receives more than 20 packages] -> stated in the artifacts; step 11 adds heat.
- [Energy tolerance of 5 %] -> exact arithmetic; differences would point to a modelling error, not rounding.
