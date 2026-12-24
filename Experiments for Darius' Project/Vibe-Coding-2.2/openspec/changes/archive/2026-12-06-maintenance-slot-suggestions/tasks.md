## 1. Backend

- [x] 1.1 Write `SlotSuggestions` (profile, candidates, best and alternative with integer arithmetic) and its tests: AC-14 for 120 and 60 minutes, a wrapping window, a whole-day window, a duration over 1440, an invalid duration, ties
- [x] 1.2 Add `GET /api/schedules/suggestions` with parameter handling and MockMvc tests

## 2. UI

- [x] 2.1 Models, `ScheduleService.suggestions`, the chart traces and the slot labels as pure functions with tests
- [x] 2.2 Add the window, the chart (Plotly through an injection token) and the suggestions to the edit dialog, with `timePicked`, and component tests

## 3. Verification

- [x] 3.1 Playwright test: AC-14 (suggestions for 120 and 60 minutes, pick the best, save, schedule confirmed at 23:30 for 60 minutes)
- [x] 3.2 Run `gradle build`; AC-14 by hand with a screenshot of the chart; update `README.md`
