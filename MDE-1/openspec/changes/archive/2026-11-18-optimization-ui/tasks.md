# Tasks

## 1. Logic

- [x] 1.1 Create `SuggestionLogic` (parameter names, value texts, eleven form strings) and its tests. Verify: the tests pass.

## 2. Pages

- [x] 2.1 Add the section "Suggest parameters" to `RunView` (`.gui`, `.java`, `.scss`, D1 to D4); sync. Verify: the sync passes.
- [x] 2.2 Create the page `SimulationFromSuggestion` (D5); sync. Verify: the sync passes.
- [x] 2.3 Write the SimulatedGUI tests (D6). Verify: `gradle :frontend:test` passes and a deliberately broken helper makes a test fail.
- [x] 2.4 Run `gradle build -x testApp` (back up the `.gui` files first). Verify: the build passes without transpiler errors.

## 3. Browser check

- [x] 3.1 Start the backend, then the frontend alone; with puppeteer run a short run, open its view, request suggestions with g fixed, switch the goals, press "Use these values" and start a run from the prefilled form. Verify: script output and screenshots; defects fixed and tests extended.
- [x] 3.2 Stop only the processes started for the check. Verify: ports 4200 and 8081 free and all `.gui` files present.

## 4. Wrap-up

- [x] 4.1 Run `backend-reviewer`, `jsweet-reviewer` and `implementation-reviewer` over the changed code. Verify: no open findings, or open ones recorded with reason.
- [x] 4.2 Run `gradle build -x testApp`. Verify: the build passes; no model change.

## Workflow follow-up

- Verify the change with `openspec-verify-change`, then archive with sync of the delta spec.
