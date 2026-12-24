# Tasks

## 1. Logic and backend

- [x] 1.1 Add `differenceText` to `RunListLogic` with tests (D3). Verify: the tests pass.
- [x] 1.2 Extend the slow backend test: load `newest:3` from 20,000 runs in under 3 s. Verify: passes with `-PincludeSlow=true`.

## 2. Page

- [x] 2.1 Create `RunCompare.gui/.java/.scss`, the link on `RunList` and the navigation entry; sync. Verify: the sync passes.
- [x] 2.2 Write the SimulatedGUI tests (D5). Verify: `gradle :frontend:test` passes and a deliberately broken helper makes a test fail.
- [x] 2.3 Run `gradle build -x testApp` (back up the `.gui` files first). Verify: the build passes.

## 3. Browser check

- [x] 3.1 Start the backend, then the frontend alone; with puppeteer open the comparison with several stored runs: three newest, newest first, values correct. Verify: script output and a screenshot.
- [x] 3.2 Stop only the processes started for the check. Verify: ports 4200 and 8081 free and all `.gui` files present.

## 4. Wrap-up

- [x] 4.1 Run `backend-reviewer`, `jsweet-reviewer` and `implementation-reviewer` over the changed code. Verify: no open findings, or open ones recorded with reason.
- [x] 4.2 Run `gradle build -x testApp`. Verify: the build passes; no model change.

## Workflow follow-up

- Verify the change with `openspec-verify-change`, then archive with sync of the delta spec.
