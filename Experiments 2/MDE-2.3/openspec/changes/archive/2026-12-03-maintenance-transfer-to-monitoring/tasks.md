# Tasks

## 1. Logic

- [x] 1.1 `OccurrenceSeries` with latest-at-or-before and first-after; verify with `OccurrenceSeriesTest` (hour to year steps, month ends, beyond two years, nothing past, beyond the year 9999, agreement with the calendar helper)

## 2. Transfer

- [x] 2.1 `MaintenanceTransfer` and the constant; verify with domain tests for several applied schedules, "Never", machines without applied schedules, month intervals and the health score
- [x] 2.2 Triggers in `ScheduleService`, periodic run and wiring in `DtpsServerApplication`; verify with tests for creation with the flag, save, refused save, deletion and the periodic run with a short period

## 3. Verification

- [x] 3.1 `gradle build -x testApp` passes with the broker up
- [x] 3.2 AC-15 passes in the running UI with the broker: dates, 67 %, then 25 % after `not json`
- [x] 3.3 README states build step 18; backend, JSweet and implementation reviews done
