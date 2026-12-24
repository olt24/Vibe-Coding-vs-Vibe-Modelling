# Tasks

## 1. Logic and backend test

- [x] 1.1 Create `RunListLogic` (D1, D2, D3) and `RunListLogicTest`. Verify: the tests pass.
- [x] 1.2 Write the slow backend test with 20,000 seeded runs loading the first window in under 3 s. Verify: it passes with `-PincludeSlow=true` (and is skipped without).

## 2. Pages

- [x] 2.1 Create `RunList.gui/.java/.scss`, add the entry "Runs" to `NavContainer.gui`; sync. Verify: the sync passes.
- [x] 2.2 Create `RunView.gui/.java/.scss`; sync. Verify: the sync passes.
- [x] 2.3 Enable the banner button and add the offer dialog (`RunBanner`, D5); sync. Verify: the sync passes.
- [x] 2.4 Write the SimulatedGUI tests (D7) and adapt the banner test. Verify: `gradle :frontend:test` passes and a deliberately broken helper makes a test fail.
- [x] 2.5 Run `gradle build -x testApp` (back up the `.gui` files first). Verify: the build passes without transpiler errors.

## 3. Browser check

- [x] 3.1 Start the backend, then the frontend alone; with puppeteer: run two short runs, check the list (order, summary, duration, "Show more" absent), open a run, check the view, open `/gui/RunView/999999` ("Run not found"), and check the banner button and the dialog when a run ends. Verify: script output and screenshots; defects fixed and tests extended.
- [x] 3.2 Stop only the processes started for the check. Verify: ports 4200 and 8081 free and all `.gui` files present.

## 4. Wrap-up

- [x] 4.1 Run `backend-reviewer`, `jsweet-reviewer` and `implementation-reviewer` over the changed code and fix findings. Verify: no open findings, or open ones recorded with reason.
- [x] 4.2 Run `gradle build -x testApp`. Verify: the build passes; no model change, so no schema check is needed.

## Workflow follow-up

- Verify the change with `openspec-verify-change`, then archive with sync of the delta specs.
