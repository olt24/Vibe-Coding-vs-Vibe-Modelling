# Proposal

## Why

Machines of the line overheat under load, which delays packages and changes energy use. The model of step 09 has no heat, so it cannot yet reproduce the longer acceptance runs of the SRS. PLAN.md step 10 adds the thermal rules MOD-5 and MOD-6 and proves AC-4 to AC-6.

## What Changes

- Each simulated machine has a heat level: up by 1 for each package received by transfer, down by 1 every 180 s of simulated time, never below 0.
- A heat level above 20 makes the machine overheat: one event is counted, its heat is reset, and it is OVERHEATED for 30 s ÷ mᵢ at 0 W and then 5 s ÷ mᵢ at 60 W, before it continues where the package put it.
- The model gives each machine's heat level, overload percentage and overheating counter, counts the events in the results, and reports each event to a listener.
- Acceptance tests for AC-4, AC-5 and AC-6, beside AC-2 and AC-3.

Not included: running a simulation in real time, storing runs, the API (step 11) and the views (steps 12 to 14).

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `simulation-model`: gains heat and overheating; the state, energy, order of events, results, view state and acceptance values now include them.

## Impact

- Backend: package `simulation/engine`. Nothing outside it uses the model yet.
- Tests: new and extended JUnit tests. No new dependency.
- Documentation: `README.md`.
