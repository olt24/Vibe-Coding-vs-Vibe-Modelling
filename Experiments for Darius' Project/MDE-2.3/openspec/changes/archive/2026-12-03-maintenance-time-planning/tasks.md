# Tasks

## 1. Logic

- [x] 1.1 `gui.logic.Timeline`: values, best hours and texts; verify with `TimelineTest` (all six machines and several months: one point per hour, 720 in 30 days, best hours between 00:00 and 05:59 in order of score, identical on recomputation; fixed expected values for one machine and month)

## 2. User interface

- [x] 2.1 Time-planning page with machine choice, chart, suggested hours, drafts and read-only schedules; chart serialisers registered; verify with page tests (drafts leave schedules and CSV unchanged) and the build

## 3. Verification

- [x] 3.1 `gradle build -x testApp` passes with the broker up
- [x] 3.2 AC-16 passes in the running UI for each machine, with the chart's points checked
- [x] 3.3 README states build step 20; JSweet and implementation reviews done
