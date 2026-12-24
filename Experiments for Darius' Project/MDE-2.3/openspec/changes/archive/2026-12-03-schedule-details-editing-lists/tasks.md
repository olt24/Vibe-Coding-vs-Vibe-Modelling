# Tasks

## 1. Operations

- [x] 1.1 Add `saveSchedule` and `deleteSchedule` to the model, bridge, service and commands, with unit tests for the checks

## 2. Logic

- [x] 2.1 Add the next occurrence, list ordering and limits, readable values and the editor's time checks to `gui/logic`, with unit tests

## 3. Views

- [x] 3.1 Build the side lists and make calendar occurrences selectable
- [x] 3.2 Build `ScheduleDetails` and `ScheduleEditor` in a dialog on the overview

## 4. Tests

- [x] 4.1 Mock-setup tests: list ordering and limits, confirmation rules, invalid saves changing nothing, deletion by identifier, details and editor through the views

## 5. Verification

- [x] 5.1 Run `gradle build -x testApp`, start backend and UI, and check in the running UI AC-13's schedule listed as unconfirmed, confirming it by a new time, the disappearing warning marks, deletion from calendar and lists, a second tab, and a month of an hourly schedule
- [x] 5.2 Update `README.md` to the state after this step
