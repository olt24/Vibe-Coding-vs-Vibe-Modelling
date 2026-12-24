# Tasks

## 1. Heat

- [x] 1.1 Add the remaining constants of Table 1.3 to `ModelConstants`. Verify: the constants test checks all seven names' values
- [x] 1.2 Add the heat level, its rise per receipt by transfer and cooling, and show heat level and overload percentage in `MachineStatus`. Verify: tests for no heat from creation, one per transfer, cooling at each multiple of 180 s, never below 0, an event due at the end, and 35 % at level 7 pass

## 2. Overheating

- [x] 2.1 Add the two phases with their power, timers and shown state, the counter and the results' event counts. Verify: tests with hand-worked times for the threshold of 20 and 21, both phases, the delayed activity timer, a wait state afterwards, a faster machine, the energy used and a run ended during a phase pass
- [x] 2.2 Hold back "when" exits of an overheating machine while others see its new state. Verify: tests with the belt and the multi-processing station pass
- [x] 2.3 Order phase ends, cooling and the rest within an instant, and add `OverheatingListener`. Verify: tests for a transfer on a multiple of 180 s and for the reports, their order and a failing listener leaving the line consistent pass

## 3. Whole model

- [x] 3.1 Extend the long-run, step-size and colour tests to heat: bounds of the heat level, OVERHEATED exactly during the phases, reports matching counters, no "when" exit during a phase, equal heat however time is advanced. Verify: they pass, and the long runs do overheat
- [x] 3.2 Add the test left open in step 09 if overheating lets a line catch up: a package that is on time after a late one. Verify: it passes, or `design.md` records why it still cannot be written
- [x] 3.3 Add AC-4, AC-5 and AC-6 to `SimulationAcceptanceTest`. Verify: AC-2 to AC-6 pass within the tolerances of chapter 7, none of them widened
- [x] 3.4 Update the engine's description in the code and in `README.md`. Verify: neither says that heat is missing

## 4. Integration

- [x] 4.1 Run `gradle clean build` and `gradle clean build -x testApp`, and start `gradle bootRun`. Verify: all pass and the application starts and serves the UI

## Workflow follow-up

- Verify the change with `openspec-verify-change`, then archive it with spec sync.
