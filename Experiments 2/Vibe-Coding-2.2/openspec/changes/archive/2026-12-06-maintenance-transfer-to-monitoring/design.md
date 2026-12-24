# Design

## Context

`MonitoringStats.applyMaintenance(machineId, last, due)` (step 6) sets the two strings, persists the machine, notifies the push and recomputes the health score. `ScheduleService` saves schedules and has the backend `Clock`; `OccurrenceCalculator` knows the occurrence rule.

## Goals / Non-Goals

- Goals: exact SCH-8 rules, one place for the date logic, a testable pure core, no transfer on delete (I-18), no coupling cycles.
- Non-Goals: reverting a machine's dates when its schedule is deleted or unapplied (they keep their values), UI changes.

## Decisions

1. **Pure core.** `OccurrenceCalculator.around(schedule, now)` returns the latest occurrence at or before now and the earliest after now (either may be null); not limited by the horizon, using the same estimate-then-walk idea as `next`. `MaintenanceTransfer.dates(appliedSchedules, now)` takes the latest of the lasts and the earliest of the nexts and writes them as `yyyy-MM-dd`, or "Never" and "Unknown".
2. **Machine mapping.** Table 1.2: `sortingLine` to `SortingLine01`, `vacuumGripper1` to `VacuumGripper01`, `conveyorBelt` to `ConveyorBelt01`, `vacuumGripper2` to `VacuumGripper02`, `multiProcessing` to `MultiProcessing01`, `highBay` to `HighBay01`. A machine that is not registered is skipped.
3. **Which schedules.** Every schedule with `applyToMonitoring`, confirmed or not. A machine without one is not touched, also after its applied schedule was deleted or unapplied.
4. **Triggers.** `ScheduleService.update` and `create` call the transfer after saving; `delete` does not (I-18). A scheduler runs it every `MAINTENANCE_APPLY_INTERVAL` (30 minutes, first run after one interval); the executor is passed in so tests can check the period. A failing run is logged and does not stop the schedule. "Now" is the backend `Clock` (I-17).
5. **Effect.** Each affected machine goes through `applyMaintenance`, so the machine is persisted and pushed and the health score recomputed and pushed if it changed (MON-6, I-21). A machine whose values do not change is not rewritten.

## Risks / Trade-offs

- The transfer reads all schedules each time; the set is small.
- The score is not recomputed at midnight by itself (I-21); the 30-minute transfer refreshes it for machines with applied schedules.
