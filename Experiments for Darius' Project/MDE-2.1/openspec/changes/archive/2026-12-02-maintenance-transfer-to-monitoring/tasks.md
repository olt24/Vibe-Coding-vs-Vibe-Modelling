# Tasks

## 1. The occurrences

- [x] 1.1 Add `MaintenanceDates` (latest at or before now, earliest after now, over the unlimited series with the calendar's date rules); verify with JVM tests for between occurrences, exactly now, before the start, a weekly series, months from the 31st and 29 February, years, beyond two years and impossible series

## 2. The transfer

- [x] 2.1 Add `MAINTENANCE_APPLY_INTERVAL_MS` to `DtpsConstants` and `MaintenanceTransfer` (apply under the lock, per machine by schedule key, write only differences, then the health recomputation; periodic start with an injectable period); verify with mock tests for several applied schedules on one machine, `Never`, `Unknown`, unapplied schedules ignored, machines without applied schedules keeping their values, unapplying, an unknown key and the AC-15 health score with its ERROR cap
- [x] 2.2 Run the transfer from `SchedulingCommandHandling` after a create with the flag and after every successful save, and start the periodic run in `DtpsServerApplication`; verify with mock tests for a save, a create with the flag, a create without it, a failed save, a deletion and the periodic run on a short period, and that the build passes
- [x] 2.3 Add the cross-check test of the backend's occurrences against the frontend's `ScheduleOccurrences`; verify it passes over month ends, leap days and long series

## 3. Acceptance in the running application

- [x] 3.1 Verify AC-15 in the running application: a schedule for conveyorBelt from today minus 10 days every 30 days, edited and applied to monitoring, shows last maintenance today minus 10 days and due today plus 20 days on ConveyorBelt #1, the dashboard shows 67 %, and after `not json` on its `isExecuting` topic 25 %; the seven views open without browser errors and the backend log shows no new errors

## 4. Documentation

- [x] 4.1 Record the transfer, its triggers and observed traps in the project notes of `AGENTS.md` and the state in `README.md`; verify only the editable section of `AGENTS.md` changes

## 5. Integration checks

- [x] 5.1 Verify a clean `gradle build -x testApp` passes and leaves every GUI source in place

## Workflow follow-up

- Verify the change with `/openspec-verify-change`, then archive it with `/openspec-archive-change`.
