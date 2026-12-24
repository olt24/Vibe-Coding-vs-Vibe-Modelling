# Design

## Context

See proposal.md - Why. `HealthScoreService.applyMaintenanceDates` (step 06) already sets a machine's dates, stores it and recomputes the score, but nothing calls it and it does not push the machine. Machine objects are live and shared with the ingest thread, which rewrites a machine's whole row after a message.

## Goals / Non-Goals

**Goals:** one transfer used by both triggers; no lost machine values under concurrent ingestion.

**Non-Goals:** clearing dates when a schedule is removed; recomputing the score at midnight (I-21).

## Decisions

- **`MaintenanceTransfer`** (package `scheduling`): `synchronized run()` reads all schedules, groups the applied ones by machine, computes both dates, applies them, notifies `MachineChangeListener`s for machines that changed, and recomputes the score once. Reading inside the lock means an older run cannot overwrite a newer one.
- **Triggers**: `ScheduleService` calls it after an update (and after creating an applied schedule, which creation never produces, I-18); `@Scheduled(fixedRate = 30 min)` calls it on a timer. A failing transfer is logged and does not fail the save.
- **Occurrences**: new `Occurrences.previous(schedule, now)` for the latest one at or before now; "after now" is `next(schedule, now + 1 ns)`.
- **Mapping**: the schedule keys and `LineOrder.MACHINE_IDS` are both in line order (Table 1.2). A key whose machine is not configured is skipped.
- **Concurrency**: `MonitoringMachineRepository.update` becomes `synchronized`, so the values are read and written as one step and the later writer always stores the newer values.
- **Database result reuse switched off** (defect found while building this change, from the run service): H2 could keep returning an earlier result of an identical query after another thread had committed, so a finished simulation run read as RUNNING. A diagnostic showed the original query returning RUNNING while a reworded one returned FAILED. Fixed with `SET OPTIMIZE_REUSE_RESULTS 0` on every connection. Alternative (rewording the queries) rejected: every polled query is exposed.
- **Push**: changed machines go through the existing coalesced machine push; statistics are pushed by the existing statistics service when they change.

## Risks / Trade-offs

- [A date can be up to 30 minutes old after an occurrence passes] → the interval is fixed by the SRS.
