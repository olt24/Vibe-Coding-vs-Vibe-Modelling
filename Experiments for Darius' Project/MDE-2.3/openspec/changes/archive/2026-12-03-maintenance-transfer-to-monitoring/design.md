# Design

## Context

Machines already hold `lastMaintenance` and `maintenanceDue`, and `MonitoringService.recomputeHealthScore()` exists. Schedule commands reach the backend through `ScheduleActions`; `DomainWriter` runs backend changes of domain objects and can repeat a task.

## Goals / Non-Goals

**Goals:** a transfer computed in backend Java, testable with a fixed clock; one place that triggers it.

**Non-Goals:** a transfer on deletion (I-3); resetting machines that lost their last applied schedule; persisting anything.

## Decisions

- **`dtps.schedules.OccurrenceSeries`** finds the latest occurrence at or before a time and the first after it with `java.time`: hour to week steps as wall-clock arithmetic, months and years counted from the start (I-6). The calendar helper of the UI cannot be shared, as it lives in the frontend; a test compares both.
- **`dtps.schedules.MaintenanceTransfer`** reads the applied schedules, writes only changed values and then asks for a new health score. It always runs on the `DomainWriter`, like other changes outside the model's own objects.
- **`ScheduleService` is given the transfer as a `Runnable`** and calls it after a creation with the flag and after a save. The create command never sets the flag (I-2); the service method that creates takes it, so that the rule can be exercised.
- **The periodic run uses `DomainWriter.repeat`**, which is a `ScheduledExecutorService` with the first run one pause after the start. The period is a parameter of `MaintenanceTransfer.repeatOn`; the default is `DtpsConstants.MAINTENANCE_APPLY_INTERVAL`.
- **The periodic run also recomputes the score when nothing is applied**, which keeps it right across midnight.

## Risks / Trade-offs

- [The score is not recomputed exactly at midnight] -> at most 30 minutes late, or earlier with a state change.
- [Between a deletion and the next transfer a machine shows dates of a deleted schedule] -> as specified (I-3).
