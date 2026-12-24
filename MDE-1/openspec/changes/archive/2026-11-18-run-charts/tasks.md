# Tasks

## 1. Logic

- [x] 1.1 Create `RunChartLogic` (D1, D2) and `RunChartLogicTest`. Verify: the tests pass.

## 2. View

- [x] 2.1 Add the five charts, the table and the "most overheating" line to `RunView` (`.gui`, `.java`, `.scss`, D3, D4); sync. Verify: the sync passes.
- [x] 2.2 Write the SimulatedGUI tests (D5). Verify: `gradle :frontend:test` passes and a deliberately broken helper makes a test fail.
- [x] 2.3 Run `gradle build -x testApp` (back up the `.gui` files first). Verify: the build passes without transpiler errors.

## 3. Browser check

- [x] 3.1 Start the backend, then the frontend alone; with puppeteer run a short run and open its view: the five charts render, the table and the line are correct. Verify: script output and screenshots; defects fixed and tests extended.
- [x] 3.2 Stop only the processes started for the check. Verify: ports 4200 and 8081 free and all `.gui` files present.

## 4. Wrap-up

- [x] 4.1 Run `backend-reviewer`, `jsweet-reviewer` and `implementation-reviewer` over the changed code and fix findings. Verify: no open findings, or open ones recorded with reason.
- [x] 4.2 Run `gradle build -x testApp`. Verify: the build passes; no model change, so no schema check is needed.

## Workflow follow-up

- Verify the change with `openspec-verify-change`, then archive with sync of the delta spec.
