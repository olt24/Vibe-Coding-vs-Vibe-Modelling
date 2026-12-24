# Tasks

## 1. Logic

- [x] 1.1 Create `RunProgressLogic` (D4) and `RunProgressLogicTest` (percentage rounding down, 0 for total 0, clamp at 100 and 0, `mm:ss` with more than 59 minutes, negative values). Verify: the tests pass.

## 2. Components and pages

- [x] 2.1 Create `RunProgressBlock.gui/.java/.scss` (figures, bar with the fill width from a helper, size parameters, D2 and D3); run `gradle :frontend:sync_gui2java2ts`. Verify: the sync passes without errors.
- [x] 2.2 Create `RunBanner.gui/.java/.scss` (active, ended and empty states with `@guard`, the hidden "Open results" button, D5 and D6), pass the singleton through `NavContainer` (D1), add the `SimulationService` parameter to `Monitoring` and pass it, and show the block in full size on `Simulation`; sync. Verify: `gradle build -x testApp` passes without transpiler errors (run `gradle --stop` first if the daemon stalls; keep a backup copy of the new `.gui` files outside the tree).
- [x] 2.3 Write the SimulatedGUI tests (D7): banner and 50 % on `Monitoring` and on `Simulation`, all figures, ended state, hidden button, nothing without a run, the full-size block on `Simulation`. Verify: `gradle :frontend:test` passes and a deliberately broken helper makes a test fail.

## 3. Browser check

- [x] 3.1 Start the backend, then the frontend alone (no broker needed) and, with a puppeteer script in the scratchpad, start a run of 5 simulated minutes at s = 20 on `/gui/Simulation`: the bar grows, the banner shows on `/gui/Monitoring` and `/gui/Simulation` until the run ends, then the message "Run <id> ended" appears and no button; watch the backend log for errors. Verify: script output and a screenshot; defects fixed and the tests extended.
- [x] 3.2 Stop only the processes started for the check. Verify: ports 4200 and 8081 free and all `.gui` files still present.

## 4. Wrap-up

- [x] 4.1 Run `backend-reviewer`, `jsweet-reviewer` and `implementation-reviewer` over the changed code and fix findings. Verify: no open findings, or open ones recorded with reason.
- [x] 4.2 Run `gradle build -x testApp`. Verify: the build passes; no model change, so no schema check is needed.

## Workflow follow-up

- Verify the change with `openspec-verify-change`, then archive with sync of the delta spec.
