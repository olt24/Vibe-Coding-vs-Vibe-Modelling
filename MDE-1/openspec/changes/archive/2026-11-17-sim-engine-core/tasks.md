# Tasks

## 1. Building blocks

- [x] 1.1 Create `SimMachineState`, `PackageColour`, `LinePackage` and `SharedRandom` in `ftdt.sim` (plain Java, `@jsweet.lang.Erased`; the seed from `FTDT_RANDOM_SEED` as environment variable or system property, explicit-seed constructor). Verify: `SharedRandomTest` (same seed same sequence, property and environment, colours uniform over many draws) passes.
- [x] 1.2 Create `MachineModel` with the six machines, the state tables of SRS Table 4.2 and the six edges of Table 4.1 as data (D2). Verify: `MachineModelTest` compares every state, duration, initial state, exit and edge with the SRS and checks the order of the `Idle3` exits.

## 2. Engine

- [x] 2.1 Create `SimulationEngine` with the event loop of D4/D5 (creation, due timers, transfers E1 to E6, "when" exits, energy, package completion, twin states, processed steps, `finish()`, instant semantics of D3) and the read-only accessors. Verify: the hand trace of D8 test passes (all milestone times and lead time 173.28 s).
- [x] 2.2 Write the acceptance tests: AC-2 (generated 1, completed 1, average lead time 173.28 s, energy per machine and total within 5 %, processed steps 1,1,1,2,1,1), AC-3 (generated 4, completed 3, total energy within 5 %), AS-2 (5.28 s at m = 1, 2.64 s at m = 2.0). Verify: the tests pass; if an energy value is outside 5 %, stop and report the modelling difference.
- [x] 2.3 Write the property tests: the same seed gives the same colour sequence, steps of 50 ms equal one large step, nothing changes after `finish()`, events at exactly the end instant are not processed, advancing backwards is rejected, invariants over a long run (T = 12 min, g = 1.0; in 20 min `VacuumGripper01`, which receives every package twice, would receive more than 20): every machine in one state, at most one package each, a package never in two machines, ids from 0 consecutive. Verify: `gradle :backend:test` passes, and a deliberately broken rule (for example swapping two edges) makes the trace test fail.

## 3. Wrap-up

- [x] 3.1 Run `backend-reviewer`, `jsweet-reviewer` and `implementation-reviewer` over the changed code and fix findings. Verify: no open findings, or open ones recorded with reason.
- [x] 3.2 Run `gradle build -x testApp`. Verify: the build passes; no model change, so no schema check is needed.

## Workflow follow-up

- Verify the change with `openspec-verify-change`, then archive with sync of the delta spec.
