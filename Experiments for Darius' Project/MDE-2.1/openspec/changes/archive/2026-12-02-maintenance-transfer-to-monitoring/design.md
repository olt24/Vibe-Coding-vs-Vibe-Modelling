# Design

## Context

See proposal.md. The "Maintenance transfer" decision of `PLAN.md` and Interpretations I-2 to I-7 apply and are not repeated.

Observed:

- `MachineRegistry.forScheduleKey` finds the monitored machine of a schedule key; `MonitoringService.recomputeHealthScore()` already exists "for use after maintenance dates have changed" and writes the score through the domain writer.
- `MonitoringMachine.lastMaintenance`/`maintenanceDue` start as `Never`/`Unknown`; the monitoring processor does not bind them, so the 200 ms flush cannot overwrite what the transfer writes.
- `HealthScore` already reads the dates (`yyyy-MM-dd`) and caps a machine in ERROR; AC-15 gives 100 × (1 − 10 ÷ 30) = 67 and the cap 25.
- `SchedulingCommandHandling` runs under `DomainWriter.LOCK` and is installed by the application before the monitoring service exists. `DomainWriter.schedule` runs a periodic task, first after one period, and only on a writer with its own thread; tests use `new DomainWriter(Runnable::run)`.
- The frontend's `ScheduleOccurrences` is JSweet code in the frontend module, which depends on the backend, so the backend cannot use it; the backend needs its own implementation, and the two must agree.

## Goals / Non-Goals

**Goals:**

- The transfer as plain Java with an injected clock and period, tested without a broker, a browser or real time.
- The same occurrence rules as the calendar, shown by a cross-check test.

**Non-Goals:**

- The time-planning view, changes to the model or the GUI.

## Decisions

**Occurrences.** `MaintenanceDates` (plain Java, erased) works on `java.time.LocalDateTime` without a zone, which is the wall-clock arithmetic of I-6: occurrence k is `start.plusMinutes(k × every × unitMinutes)` for hours, days and weeks, and `start.plusMonths(k × every × (years ? 12 : 1))` for months and years, which clamps to the last day of a shorter month and is computed from the start. `latestAtOrBefore(start, every, unit, now)` and `earliestAfter(...)` return `Optional<LocalDateTime>`: for fixed units k = ⌊(now − start) ÷ stride⌋ in minutes; for months and years k starts from the month difference and is corrected by one-step loops until occurrence k ≤ now < occurrence k+1. A start after now has no latest and the start as earliest. An interval below 1, a start that does not parse, or a `DateTimeException`/`ArithmeticException` from a huge interval gives empty. Now is `LocalDateTime.now(clock)` truncated to the minute (I-7).

**Transfer.** `MaintenanceTransfer` (plain Java, erased) takes a `Clock` and a `Runnable afterApply` (the health recomputation). `apply()` takes `DomainWriter.LOCK` (reentrant, so it can be called from a command that already holds it), reads `DtpsManager.getScheduleList()`, keeps the schedules with `applyToMonitoring`, groups them by schedule key (a key that names no registered machine is skipped), and for each machine computes the latest of the latest and the earliest of the earliest occurrence, formats `yyyy-MM-dd` (`Never`/`Unknown` for none), sets a value only when it differs, and then runs `afterApply`. A machine without an applied schedule is not touched. `startPeriodic(DomainWriter writer, long periodMs)` registers `apply()` with the writer's scheduler, so the first run is one period after the start; `DtpsConstants.MAINTENANCE_APPLY_INTERVAL_MS` is 30 minutes and is the default; the periodic run catches and logs its own exceptions (the writer already guards tasks).

**Triggers.** `SchedulingCommandHandling` gets a static `useTransfer(MaintenanceTransfer)` (null removes it): after a successful create whose schedule has the flag set (always false from the form, I-2) and after every successful save, it calls `apply()` while still holding the lock; a refused or unknown save runs nothing; delete runs nothing (I-3). The application builds the transfer in `startIngestion` after the monitoring service (its `afterApply` is `monitoring::recomputeHealthScore`), installs it, and starts the periodic run with the default period; `stopIngestion` removes it.

**Writes in the browser.** The domain setters on the backend reach open browsers within about 0.1 s, so the machine views and the dashboard follow without code.

**Tests.** Plain JVM tests of `MaintenanceDates` (between occurrences, exactly now, before the start, weekly, months from the 31st and 29 February, years, beyond two years, impossible series). Mock tests with the generated setup and a fixed clock for the transfer (several applied schedules, `Never`, `Unknown`, unapplied ignored, machines without applied schedules keep their values and so does unapplying, an unknown schedule key, the health score of AC-15 and its ERROR cap, a create with the flag, a save, a failed save, deletion, the periodic run on a short period with a recording writer). A frontend test cross-checks the backend's occurrences against `ScheduleOccurrences` over many schedules and moments. Browser check: AC-15 with the broker for the `not json` message.

## Risks / Trade-offs

- [Two implementations of the occurrence rules can drift] → a cross-check test compares them on the same inputs, including month ends and leap days.
- [The transfer runs inside a command that holds the lock and writes the domain] → the lock is reentrant and the health recomputation is submitted to the writer, not run inline.
- [The periodic task is created before the monitoring service or after the writer is closed] → it is started in `startIngestion` after both exist and stops with the writer.
- [A machine in the schedule list that is not registered] → skipped without an error.
