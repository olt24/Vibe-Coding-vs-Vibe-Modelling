# Design

## Context

Machines hold `lastMaintenance` and `maintenanceDue`; `MonitoringService` writes the health score and offers `recomputeHealthScore()`. `ScheduleService` runs inside the commands. Changes outside commands go through `DomainWriter`.

## Goals / Non-Goals

**Goals:**
- The date rules of the calendar, testable without a database.

**Non-Goals:**
- A transfer on deletion, a configurable period for users, changes to the UI.

## Decisions

**`dtps.schedules.OccurrenceSeries`** computes with `java.time` on wall-clock time: hours, days and weeks are added; occurrence k of months and years is counted from the start, which clamps to the end of a shorter month. It finds the latest occurrence at or before a moment and the earliest after it; beyond the year 9999 there is none. The frontend has its own calendar arithmetic, as backend and frontend Java cannot share classes; a test compares the two.

**`dtps.schedules.MaintenanceTransfer`** reads the applied schedules, sets the dates of their machines where they differ and asks for the health score. It takes a clock and the recompute action. One instance is installed at start; `ScheduleService` calls it after a save and after creating an applied schedule. Without an installed instance nothing is transferred.

**Period.** The transfer owns a `ScheduledExecutorService` that submits to the `DomainWriter` every `Constants.MAINTENANCE_APPLY_INTERVAL`, first after one period; the period is a constructor argument for tests.

**Create.** The create command never sets the flag (I-2); the service's create takes it, so that the rule "created as applied" is part of the service.

## Risks / Trade-offs

- Between two periodic transfers a passed occurrence is not yet visible, at most 30 minutes; the specification asks for that period.
- Two implementations of the date rules; the comparing test guards against drift.
