# Tasks

## 1. Helper

- [x] 1.1 Implement `RunProgressRules` (percentage rounded down and limited, minutes-and-seconds text, bar segments) with JVM unit tests; verify 300 of 600 gives 50, 2 of 3 gives 66, total 0 gives 0, over-full is limited to 100, "5 min 0 s", 50 segments with 25 filled at 50 %

## 2. Progress block

- [x] 2.1 Create `RunProgress.gui`, `.scss` and the HWC class; sync the GUI; check whether a component loads a singleton parameter by itself and record the outcome in `design.md`; verify the sync succeeds and the generated TOP class exists
- [x] 2.2 Add component tests with `init()` (backend sets runActive, elapsed, total, packages, events; client shows 50 %, "5 min 0 s of 10 min 0 s", the four figures, 25 filled segments); verify they pass

## 3. Banner and pages

- [x] 3.1 Create `RunBanner.gui`, `.scss` and HWC (active text, ended message, Dismiss, hidden "Open results" with its link), put it into `NavContainer`, and add the full-size progress block to `Simulation.gui`; sync; verify the sync succeeds and the generated code includes the banner in `NavContainer`
- [x] 3.2 Add banner tests (active, no run, ended, dismiss, results link text, button hidden by the helper) and structural tests that `NavContainer` contains the banner and `Simulation` the progress block; verify they pass

## 4. Browser check

- [x] 4.1 Start backend and frontend (junction guard first), start a 5-minute simulated run at s = 20 from the Simulation page, sample the banner on Monitoring and on Simulation while it runs and after it ends; verify the percentage grows, both pages show the banner, the ended message appears and the database has the run

## 5. Integration checks

- [x] 5.1 Run `gradle build -x testApp`, check `frontend/src` is intact and the standing greps; verify the build passes and the greps are clean

## Workflow follow-up

- Run `backend-reviewer`, `jsweet-reviewer`, `implementation-reviewer`, then `/openspec-verify-change` and `/openspec-archive-change`.
