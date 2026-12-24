# Tasks

## 1. Logic

- [x] 1.1 Create `SimulationFormLogic` (D4) and `SimulationFormLogicTest` (parsing, every range boundary, messages naming the field, total minutes, real duration, formatting, overall validity). Verify: the tests pass.

## 2. Form and page

- [x] 2.1 Create `SimulationParameterForm.gui` and `.java` (inputs with validity, durations, Restore defaults event) and `SimulationParameterForm.scss`; run `gradle :frontend:sync_gui2java2ts`. Verify: the sync passes without errors.
- [x] 2.2 Create `Simulation.gui` and `.java` (state, buttons, status message, run state line; try the service as a page parameter, D5), `Simulation.scss`, and add the navigation entry "Simulation" to `NavContainer.gui`; sync. Verify: `gradle build -x testApp` passes without transpiler errors (run `gradle --stop` first if the daemon stalls).
- [x] 2.3 Write the SimulatedGUI tests (D8): defaults, durations update, restore defaults, start and stop through the client context into a stored run, rejection shown, buttons disabled while a run is active or the form is invalid, invalid values never reach the backend, prefilled form. Verify: `gradle :frontend:test` passes and a deliberately broken handler makes a test fail.

## 3. Browser check

- [x] 3.1 Start the backend and the frontend (no broker needed) and, with a puppeteer script in the scratchpad, open `/gui/Simulation`: check the defaults, the live durations, the validity messages, Restore defaults, a start with 0 hours, 2 minutes and s = 1, the disabled Start button, the rejection message of a second start, Stop; watch the backend log for errors (first real run of the runner thread on the real database). Verify: script output and a screenshot; defects fixed and the tests extended.
- [x] 3.2 Stop only the processes started for the check. Verify: ports 4200 and 8081 free.

## 4. Wrap-up

- [x] 4.1 Run `backend-reviewer`, `jsweet-reviewer` and `implementation-reviewer` over the changed code and fix findings. Verify: no open findings, or open ones recorded with reason.
- [x] 4.2 Run `gradle build -x testApp`. Verify: the build passes; no model change, so no schema check is needed.

## Workflow follow-up

- Verify the change with `openspec-verify-change`, then archive with sync of the delta spec.
