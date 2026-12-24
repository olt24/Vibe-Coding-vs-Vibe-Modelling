# Design

## Context

See proposal.md - Why. Step 16 added the `scheduling` package, `Occurrences.nth`, the calendar and the create form. `PLAN.md` fixes the endpoints (no GET by id) and that occurrences are calculated only in the backend.

## Goals / Non-Goals

**Goals:** editing with one confirmation rule in the backend; lists and dialogs that stay current.

**Non-Goals:** slot suggestions (18), transfer to monitoring (19), editing a single occurrence.

## Decisions

- **Next occurrence in the list**: `GET`, `POST` and `PUT` answer a `ScheduleView` (the schedule's fields plus `nextOccurrence`). `Occurrences.next` estimates k from the time elapsed, steps back one and walks forward, so an old hourly schedule needs a few steps instead of millions.
- **Confirmation**: decided in the service from the stored schedule: `old.confirmed || newTime != oldTime || timePicked`. The UI sends `timePicked` false until step 18.
- **Lists**: pure functions choose and order the entries; the component loads the schedule list on changes and on a 60 s timer that runs outside Angular's zone, so it does not keep the application permanently unstable in tests.
- **Local changes**: `ScheduleService.changed$` fires after a successful create, update or delete, so views refresh even without a push connection; calendar and lists listen to it and to `schedulesChanged$`.
- **Dialogs**: the details dialog takes the schedule id, reads the schedule from the list and follows changes; the edit dialog is filled once from the schedule, so a push does not overwrite typing. The calendar emits the selected occurrence and the overview opens the dialogs.
- **Delete confirmation**: a second button press in the same dialog, because deleting removes every occurrence.

## Risks / Trade-offs

- [Another client edits while the edit dialog is open] → last save wins; acceptable for a single-site tool.
