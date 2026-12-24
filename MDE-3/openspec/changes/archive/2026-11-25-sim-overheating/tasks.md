# Tasks

## 1. Heat

- [x] 1.1 Add heat levels, cooling events and the accessors (`heatLevel`, `overheatingCounter`, `overheatingEvents`, `OverheatingEvent`) to the engine; verify unit tests: heat after transfers (creation adds none), cooling every 180,000 ms with floor 0, cooling not scaled by the multiplier

## 2. Overheating

- [x] 2.1 Implement the overheating phases (freeze, restart power, resume, twin state OVERHEATED, no transfers or "when" exits while frozen); verify unit tests: counter and event, heat reset, 0 W then 60 W, resume with full activity duration, multiplier 2.0 halves the phases
- [x] 2.2 Add the acceptance tests AC-4, AC-5, AC-6; verify the values of the SRS within the tolerances (counts max(1, 5 %), overheating ±1, energy 5 %) and the earlier AC-2 and AC-3 still pass

## 3. Integration checks

- [x] 3.1 Run `gradle build -x testApp` and the standing greps; verify the build passes and the greps are clean

## Workflow follow-up

- Run `backend-reviewer`, `jsweet-reviewer`, `implementation-reviewer`, then `/openspec-verify-change` and `/openspec-archive-change`.
