# Design

## Context

`scheduling/` stores schedules, computes occurrences within the horizon and pushes `schedules` after a creation. The UI has the creation form, the calendar and `schedulesChanged$`. See proposal.md for motivation.

## Goals / Non-Goals

**Goals:**
- One set of form fields and checks for creating and editing.

**Non-Goals:**
- Slot suggestions, the profile chart and the transfer to monitoring (the next two changes).

## Decisions

**Next occurrence.** Computed in the backend: k is estimated from the whole units between start and now, one less, and stepped up to the first occurrence at or after now. Iterating from the start would take millions of steps for an old hourly schedule. It is sent as an extra field of the listed schedule, unwrapped beside the stored ones.

**Update.** The reader shares the field checks with creation. The service reads, decides `exactTimeSpecified` and writes under one monitor, so two saves cannot lose a confirmation.

**Lists in the UI.** A root service loads the schedules on subscription, then every 60 s, on `schedules` and after reconnects. Pure functions pick and order the two lists.

**Dialogs.** Details and editing are Material dialogs that follow the service by identifier. The fields move into `ScheduleFields`, used by the creation form and the edit dialog; the edit dialog adds `<input type="time">` and the apply option. `timePicked` is sent as false until suggestions exist.

**Calendar entries** become buttons that open the details.

**Delete** is confirmed by a second click in the details.

## Risks / Trade-offs

- [An edit dialog left open while the schedule changes elsewhere overwrites that change] -> Accepted for a small trusted team; a deleted schedule is reported.
