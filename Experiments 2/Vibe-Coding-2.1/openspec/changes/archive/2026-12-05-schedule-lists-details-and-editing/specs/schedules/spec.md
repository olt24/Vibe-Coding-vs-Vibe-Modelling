# Spec Delta

## ADDED Requirements

### Requirement: Next occurrence
`GET /api/schedules` SHALL give with each schedule `nextOccurrence`, its first occurrence at or after now by the backend clock, not limited by the calendar horizon (SCH-3, I-17, I-20).

#### Scenario: Past start
- **WHEN** a weekly schedule started long ago
- **THEN** its next occurrence is the first weekly one from now on

#### Scenario: Occurrence now
- **WHEN** an occurrence falls exactly on now
- **THEN** it is the next one

### Requirement: Updating a schedule
`PUT /api/schedules/{id}` with `description`, `machine`, `startTime` (`yyyy-MM-ddTHH:mm`), `duration`, `durationUnit`, `repeatEvery`, `repeatUnit`, `applyToMonitoring` and optionally `timePicked` SHALL replace the schedule, checked as on creation, and answer with it (SCH-5). An invalid request SHALL change nothing and be answered with 400, an unknown identifier with 404.

#### Scenario: Changed
- **WHEN** a schedule is updated
- **THEN** the list shows the new values under the same identifier

### Requirement: Confirming the time
An update SHALL mark the schedule confirmed if it already was, if the time of day of its start changes, or if `timePicked` is true; otherwise it stays unconfirmed (SCH-5, I-19).

#### Scenario: Time of day changed
- **WHEN** an unconfirmed schedule is saved with another time of day
- **THEN** it is confirmed

#### Scenario: Only the date changed
- **WHEN** an unconfirmed schedule is saved with another date at the same time of day
- **THEN** it stays unconfirmed

#### Scenario: Picked or already confirmed
- **WHEN** a schedule is saved with `timePicked` true, or was confirmed before
- **THEN** it is confirmed

### Requirement: Deleting a schedule
`DELETE /api/schedules/{id}` SHALL remove the schedule and answer 204, or 404 for an unknown identifier (DAT-2).

#### Scenario: Deleted
- **WHEN** a schedule is deleted
- **THEN** it is neither listed nor in the occurrences

### Requirement: Changes are announced
Creating, updating and deleting a schedule SHALL each push a `schedules` message.

#### Scenario: Deleted
- **WHEN** a schedule is deleted
- **THEN** connected clients receive a `schedules` message
