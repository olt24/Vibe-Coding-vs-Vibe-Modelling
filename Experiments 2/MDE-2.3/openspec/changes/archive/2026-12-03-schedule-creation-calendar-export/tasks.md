# Tasks

## 1. Domain and backend

- [x] 1.1 Add `Schedule`, its enums and `SchedulingService.createSchedule` to `models/Dtps.umlp`; check the generated schema
- [x] 1.2 Implement `ScheduleActions`, `ScheduleRequest`, `ScheduleService`, the command and the wiring, with unit tests

## 2. Logic

- [x] 2.1 Implement `CalendarMath`, `Occurrences`, `ScheduleInput`, `ScheduleCsv` and the machine keys and names, with unit tests (all five units, month end, leap day, 105 weekly occurrences, quoting, checks)

## 3. Views

- [x] 3.1 Build `ScheduleForm`
- [x] 3.2 Build the month calendar on the page, `CalendarEntry` and the machine colours
- [x] 3.3 Put form, calendar and export on `SchedulingOverview`

## 4. Tests

- [x] 4.1 Mock-setup tests: creating by form and command, refusals creating nothing, calendar content and navigation, export

## 5. Verification

- [x] 5.1 Run `gradle build -x testApp`, start backend and UI, and check AC-13 in the running UI: form, warning marks on D and weekly after, navigation, the downloaded CSV, and refusals
- [x] 5.2 Update `README.md` to the state after this step
