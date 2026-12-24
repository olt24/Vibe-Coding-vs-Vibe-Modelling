# Tasks

## 1. Model and service

- [x] 1.1 `Schedule`, its enums and `SchedulingService.createSchedule` in `Dtps.umlp`
- [x] 1.2 Backend command and `ScheduleService` with the checks

## 2. Logic

- [x] 2.1 Calendar dates and occurrences
- [x] 2.2 Form rules, machines and CSV text

## 3. View

- [x] 3.1 `NewScheduleForm`
- [x] 3.2 `MonthCalendar` with days, entries and machine colours
- [x] 3.3 Export button with a label parameter on the overview

## 4. Tests

- [x] 4.1 Validation in form and command
- [x] 4.2 Occurrences: all five units, month-end and leap-day clamping, 105 weekly
- [x] 4.3 CSV quoting and the AC-13 row; the views by command
- [x] 4.4 README, stylesheet checks

## 5. Verification

- [x] 5.1 `gradle build -x testApp` passes and the GUI sources are intact
- [x] 5.2 Backend and UI start; AC-13's creation, calendar and export in the browser
- [x] 5.3 Run the jsweet-reviewer, backend-reviewer and implementation-reviewer checks over the changed files
