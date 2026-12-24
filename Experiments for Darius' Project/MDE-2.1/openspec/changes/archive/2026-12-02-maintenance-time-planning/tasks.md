# Tasks

## 1. Timeline model (plain Java in `gui/logic`)

- [x] 1.1 Add `TimelineRandom` (Park-Miller in `double`); a JVM test checks the first draws of a known seed against hand-computed values and that all draws stay in 1..2147483646.
- [x] 1.2 Add `MaintenanceTimeline` (offset, hourly throughput and error rate in percent, scores, best and second-best hour, ties to the earlier hour); tests check 720/744/696/672 points for 30/31-day months and February, value ranges and clamping at 0, identical recomputation, fixed expected values for one machine and month, and for all six machines and all twelve months that both best hours start between 00:00 and 05:00 with best score <= second-best.
- [x] 1.3 Add `TimelineText` (hour range, date, throughput, error rate, suggestion line, schedule line, draft line); a JVM test checks each text including the `23:00-24:00` range.

## 2. Time-planning view

- [x] 2.1 Fill `TimePlanning.gui` and add `TimePlanning.java`: machine dropdown (line order, chosen first), `GemTimeSeriesChart` of the timeline, the two suggestions with Apply buttons, the draft line with a clear button; `todayText()` as a replaceable method. Verified by `SimulatedGUI` tests: first machine chosen at open, chart data has one point per hour of the month, machine change replaces the suggestions.
- [x] 2.2 Show all schedules read-only as rows of texts, following `notifyScheduleAdded/Deleted` and each schedule's observer. Verified by page tests (listed at open, added and deleted schedules follow, no edit/delete action).
- [x] 2.3 Apply records the draft as page state only. Verified by a test with a recording scheduling handler and the manager's schedule list: after applying, no command was sent, the schedule list and `ScheduleCsv.text` are unchanged; clearing resets the draft.

## 3. Build, browser check, documentation

- [x] 3.1 `gradle build -x testApp` passes; backend and UI start; the seven views open without browser errors.
- [x] 3.2 AC-16 in the browser for each machine: 720 points in a 30-day month (or the month's count), both suggested hours between 00:00 and 05:59 with the best scoring lower, reopening gives the same values, applying shows a draft and the schedules and exported CSV stay unchanged.
- [x] 3.3 Add a Time planning paragraph to `README.md` and a bullet (and traps found) to the project context of `AGENTS.md`.
