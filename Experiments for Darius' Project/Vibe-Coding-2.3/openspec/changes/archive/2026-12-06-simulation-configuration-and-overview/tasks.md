# Tasks

## 1. Data and pure logic

- [x] 1.1 Add `SimulationSummary`/`SimulationRequest` to `core/models.ts` and `simulations$`, snapshot load, `simulation` message upsert and `startSimulation` to `LiveDataService`; verify with Karma tests in `live-data.service.spec.ts` (snapshot, upsert, reload after reconnect, start upserts answer)
- [x] 1.2 Write `simulation/simulation-config.ts` (presets, slots, defaults, `validate`, `toRequest`); verify with `simulation-config.spec.ts` covering the defaults, the four SIM-1 refusals, other out-of-range values and the request for partial and full runs
- [x] 1.3 Write `simulation/simulation-list.ts` (`filterRuns`, `sortRuns`, labels); verify with `simulation-list.spec.ts` covering the filter, name ignoring case, status order, start time and default newest first

## 2. View

- [x] 2.1 Build the new-run form in `simulation-overview.component.ts` (all Table 3.3 fields, speed presets, mode and machine checkboxes, message area, start and reset behaviour); verify with a component spec: refused start sends no request, valid start posts and resets the name
- [x] 2.2 Add the run list with status filter, sort key and direction and the seven columns, live from `simulations$`; verify with a component spec that a pushed message updates a row and the default order is newest first

## 3. End to end and docs

- [x] 3.1 Add `e2e/simulation.spec.ts`: start the acceptance run at speed 100 and see finished, 144 Wh and 6 machines without reload; a blank name shows a message and adds no row; verify with `gradle :frontend:testApp`
- [x] 3.2 Update `README.md` for the simulation overview; run `gradle build` (JUnit, Karma, Playwright) and check by hand with backend and UI running that a started run updates live
