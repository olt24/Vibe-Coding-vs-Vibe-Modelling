# Proposal

## Why

Simulation runs need a model of the production line that gives the same results however fast it is played: six state machines that pass packages along six transfer edges (SRS Chapter 4). Everything that follows builds on it: heat and overheating, the results, the run control and the optimisation. It must be exact against SRS Tables 4.1 and 4.2 and the acceptance values AC-2 and AC-3, and independent of real-time pacing (PER-3).

## What Changes

- A pure-Java simulation engine in `ftdt.sim`: the six machines as data tables (`MachineModel`, SRS Table 4.2 and the edges of Table 4.1), packages (`LinePackage`), and `SimulationEngine` with `advanceTo(simMs)` and `finish()`, implementing package creation, transfers, timed and conditional exits, power and energy, package completion and the twin state of each machine (MOD-1 to MOD-4, MOD-7 to MOD-10).
- `SharedRandom`: one generator whose seed can be fixed with `FTDT_RANDOM_SEED` (SIM-11), used for package colours.
- Read-only accessors for the machine states, the packages, the energy per machine, processed steps and package counts, for the later runner and statistics.
- Heat and overheating are not part of this step (step 11): a run is only valid while no machine receives more than 20 packages.
- Naming deviations from the plan: the package class is `LinePackage` (the name `Package` clashes with `java.lang.Package`), and the twin state enum is `SimMachineState` (the name `TwinState` already exists).
- One interpretation, recorded in the design: `advanceTo(t)` processes events strictly before `t` (see design D3), because AC-2 requires one generated package although a creation falls due exactly at the end of the run.
- No model, UI or build change.

## Capabilities

### New Capabilities
- `simulation-engine`: the deterministic model of the production line: state machines, transfers, package creation and completion, energy, twin states, run end, and the seeded random generator.

### Modified Capabilities

None.

## Impact

- Backend only: new classes under `backend/src/main/java/ftdt/sim` (all `@jsweet.lang.Erased`) and tests under `backend/src/test/java/ftdt/sim`.
- No frontend, model, or build file change.
- Covers MOD-1, MOD-2, MOD-3, MOD-4, MOD-7, MOD-8, MOD-9, MOD-10, SIM-11, AS-2, AC-2, AC-3.
