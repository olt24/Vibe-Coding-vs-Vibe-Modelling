# Tasks

## 1. Service

- [x] 1.1 `saveSchedule` and `deleteSchedule` in `Dtps.umlp`, commands and `ScheduleService` with the confirmation rules

## 2. Logic

- [x] 2.1 Next occurrence, list selection and ordering, texts and editor rules

## 3. View

- [x] 3.1 `ScheduleBoard` with watcher, side lists and dialog
- [x] 3.2 Clickable calendar entries, `ScheduleDetails` and `ScheduleEditor`, styles

## 4. Tests

- [x] 4.1 List ordering and limits, next occurrence
- [x] 4.2 Confirmation rules including the picked flag and a date-only change, invalid saves, deletion by identifier
- [x] 4.3 The views by command; README and stylesheet checks

## 5. Verification

- [x] 5.1 `gradle build -x testApp` passes and the GUI sources are intact
- [x] 5.2 Backend and UI start; AC-13 listed as unconfirmed, confirmed by a new time, deleted; a change from a second window followed
- [x] 5.3 Run the jsweet-reviewer, backend-reviewer and implementation-reviewer checks over the changed files
