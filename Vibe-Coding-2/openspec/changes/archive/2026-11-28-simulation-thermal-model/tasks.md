# Tasks

## 1. Thermal rules

- [x] 1.1 Add the Table 1.3 constants, heat levels and cooling, and expose heat level and overload; verify JUnit tests show heat rising only on receipt by transfer, cooling exactly at each multiple of 180 s down to 0 and not below, and a transfer at a cooling instant counted after the cooling
- [x] 1.2 Add overheating with its two phases, the counter, power and OVERHEATED state, and the listener; verify JUnit tests show no overheating at 20 and one at 21 with heat reset, both phases divided by mᵢ with 0 W and 60 W, the activity starting after the restart, a "when" exit held back until then while others see the new state, and listener reports matching the counters

## 2. Proof

- [x] 2.1 Add AC-4, AC-5 and AC-6 to `SimulationAcceptanceTest`; verify AC-2 to AC-6 pass with the SRS tolerances and no duration or tolerance changed
- [x] 2.2 Extend the property tests for the thermal rules; verify step sizes and seeds still give identical results including heat and events, the invariants hold for many parameter sets and the 365-day run, and the source check still passes
- [x] 2.3 Update the simulation model in `README.md`; verify its statements against the tests

## 3. Integration checks

- [x] 3.1 Run `gradle clean build`; verify it passes with all new tests executed and none skipped
- [x] 3.2 Run `gradle bootRun`; verify the application starts and serves the view, then stop it

## Workflow follow-up

- Verify the change with `/openspec-verify-change`, fix all CRITICAL and WARNING findings, then archive it with `/openspec-archive-change` and sync the delta specs.
