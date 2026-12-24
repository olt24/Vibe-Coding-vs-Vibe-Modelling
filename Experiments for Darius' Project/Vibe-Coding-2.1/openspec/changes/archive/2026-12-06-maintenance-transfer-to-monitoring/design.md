## Context

`MaintenanceService` (monitoring) already sets a machine's dates, saves it, which pushes it, and recomputes the health score, which pushes changed statistics. `Occurrences` knows the next occurrence at or after a time. Scheduling is enabled.

## Goals / Non-Goals

**Goals:** SCH-8 with fixed-clock testable behaviour. **Non-Goals:** UI changes; recomputing at midnight (I-21); persisting anything new.

## Decisions

- **`MaintenanceTransfer` in the scheduling package** reads all schedules, keeps the applied ones, groups them by machine and hands the dates of all those machines to monitoring in one call. Monitoring stays unaware of schedules.
- **One call, one recomputation.** `MaintenanceService` gets a method for several machines that saves only those whose dates differ, skips IDs that are not registered and recomputes once at the end, also when nothing differs. Setting them one by one would push in-between health scores. The single-machine method keeps its contract.
- **Machine ID on `ScheduleMachine`.** Table 1.2 sits next to the keys.
- **`Occurrences.latest(schedule, now)`** returns the last occurrence at or before now, or null before the start. It jumps near the time as `next` does. The coming occurrence is `next` of the instant right after now.
- **Serialized.** `transfer()` is synchronized and reads the schedules inside, so a timed run cannot write dates older than those of a save that happened meanwhile.
- **Timer** `@Scheduled(fixedRate, initialDelay)`, both 30 minutes, as a constant like the other SRS constants. No run at startup: there are no schedules then, and it would be a recomputation MON-6 does not name.

## Risks / Trade-offs

- [A machine keeps old dates after its schedule is removed] → required by SCH-8 ("other machines keep their values").
- [Dates are up to 30 minutes late after an occurrence passes] → the interval the SRS sets.
