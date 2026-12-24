## 1. Data

- [x] 1.1 Add `push$` to `LiveDataService` (and its test); write `core/simulation.models.ts`
- [x] 1.2 Write `SimulationDataService` (REST list, merge of `simulation` messages, reload on connect, `create`) and its Karma test

## 2. Pure logic

- [x] 2.1 Write `run-form.ts` (defaults, validation, request) and `run-form.spec.ts` (defaults, the four SIM-1 refusals, other bounds, request keys and machine order)
- [x] 2.2 Write `run-list.ts` (status, filter, sort) and `run-list.spec.ts`

## 3. View

- [x] 3.1 Write the form part of `SimulationOverviewComponent`
- [x] 3.2 Write the list part (filter, sort controls, rows) and its component Karma test

## 4. Verification

- [x] 4.1 Playwright test: start the AC-5 run from the form (speed 100), see it finished with 144 Wh and 6 machines without reload; blank name shows a message and adds no run
- [x] 4.2 Run `gradle build`; check the page with a screenshot; update `README.md`
