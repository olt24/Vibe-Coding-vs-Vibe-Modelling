## 1. Calculation

- [x] 1.1 Add `Occurrences.latest` and give `ScheduleMachine` its machine ID (Table 1.2), with tests for the start, an exact occurrence, month ends and long past starts
- [x] 1.2 Let `MaintenanceService` set the dates of several machines with one recomputation, saving only changed ones and skipping unregistered IDs

## 2. Transfer

- [x] 2.1 Add `MaintenanceTransfer`: applied schedules by machine, latest and coming date, serialized
- [x] 2.2 Run it after saving an edit and after creating an applied schedule, not after deleting
- [x] 2.3 Run it every 30 minutes (`MAINTENANCE_APPLY_INTERVAL`)

## 3. Tests and documentation

- [x] 3.1 Fixed-clock tests: several schedules on one machine, future only, unapplied, unapplied again, deleted, unconfigured machine, unchanged dates, a later day
- [x] 3.2 Tests for the timer configuration and for the AC-15 values through the API, followed by the ERROR
- [x] 3.3 Describe the transfer in README.md
- [x] 3.4 Run `gradle build`, then check AC-15 by hand with backend, UI and broker
