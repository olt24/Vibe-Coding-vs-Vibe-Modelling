# Proposal

## Why

FT-DT must simulate the line to predict throughput and energy use (SRS chapter 4). Simulation runs, their views and the optimization all build on one model. PLAN.md step 09 builds its core, without the thermal rules, so that its results can be proven against the acceptance values before anything depends on it.

## What Changes

- A simulation engine in plain Java: the six state machines of SRS Table 4.2 with their durations, the transfers E1 to E6 of Table 4.1, package creation and completion, and the machines' energy.
- It takes T, g, the six mᵢ and a random generator, and advances in simulated time only when asked, so results depend neither on the speed multiplier nor on the host.
- It gives the results of Table 4.3, and the state later views need: each machine's state, its Table 4.2 state name and held package, and each package's place along the path.
- Acceptance tests for AC-2 and AC-3.

Not included: heat and overheating (step 10, so the overheating counts stay 0), running a simulation in real time, storing runs and the API (step 11), and any UI.

## Capabilities

### New Capabilities

- `simulation-model`: how the simulated line behaves and which results it gives.

### Modified Capabilities

None.

## Impact

- Backend: new package `simulation/engine`. Nothing uses it yet, so the running application behaves as before.
- Tests: new JUnit tests. No new dependency.
- Documentation: `README.md`.
