## 1. Logic

- [x] 1.1 Add `OccurrenceCalculator.around` (not limited by the horizon) with tests (before and after, exact hit, future start, old schedules, month ends)
- [x] 1.2 Write `MaintenanceTransfer` (machine mapping, pure `dates`, transfer, scheduling with a given executor) and tests with a fixed clock: several schedules on one machine, a future-only schedule, an unapplied one, an old schedule

## 2. Wiring

- [x] 2.1 Call the transfer from `ScheduleService.update` and `create` (not `delete`); start the 30-minute scheduler
- [x] 2.2 Integration tests with a fixed clock: AC-15 values (67 %, then 25 % after the ERROR message), no change when unapplied, kept after delete, the 30-minute period, push of the machine and the statistics

## 3. Verification

- [x] 3.1 Playwright test: apply a schedule through the edit dialog and see the dates in the machine details and the score on the dashboard
- [x] 3.2 Run `gradle build`; AC-15 by hand with broker and replay stopped (67 %, then 25 %); update `README.md`
