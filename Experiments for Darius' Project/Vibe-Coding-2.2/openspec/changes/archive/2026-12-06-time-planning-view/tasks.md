## 1. Backend

- [x] 1.1 Write `TimelineGenerator` (seeded values, scores, best hours) with tests: point counts for 28, 29, 30 and 31 days, value ranges, equal output on repeated calls, differing machines, best hours between 00:00 and 05:59 for all six machines and every month of a year, ties to the earlier hour
- [x] 1.2 Add `GET /api/schedules/timeline` (clock month, 400 for a bad machine) with MockMvc tests and a check that it changes nothing

## 2. UI

- [x] 2.1 Chart helper and formatting as pure functions with tests; models and `ScheduleService.timeline`
- [x] 2.2 `TimePlanningComponent`: machine picker, chart, best-hour cards with Apply, draft list, read-only schedules; component Karma tests (including that only GET requests are made)

## 3. Verification

- [x] 3.1 Playwright test: pick a machine, apply a suggestion, see the draft, schedules unchanged and no write request
- [x] 3.2 Run `gradle build`; AC-16 by hand with a screenshot; update `README.md`
