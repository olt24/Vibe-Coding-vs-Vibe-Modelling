# Spec Delta

## ADDED Requirements

### Requirement: Next occurrence
Every schedule returned by the API SHALL carry `nextOccurrence`, its first occurrence at or after the backend's current time, not limited by the calendar horizon, or null when there is none.

#### Scenario: Started long ago
- **WHEN** a weekly schedule started five years ago
- **THEN** its next occurrence is the first weekly date at or after now

#### Scenario: Start in the future
- **WHEN** a schedule starts next month
- **THEN** its next occurrence is its start

### Requirement: Updating a schedule
`PUT /api/schedules/{id}` SHALL replace `description`, `machine`, `duration`, `durationUnit`, `repeatEvery`, `repeatUnit`, `startTime` (yyyy-MM-ddTHH:mm) and `applyToMonitoring`, with the same checks as creation, and answer 200 with the schedule. Invalid input SHALL answer 400 and change nothing; an unknown id 404.

#### Scenario: Invalid change
- **WHEN** an update has duration 0 or no start time
- **THEN** the answer is 400 and the schedule is unchanged

### Requirement: Confirmation
A saved schedule SHALL be confirmed if it already was, if its time of day changed, or if the request has `timePicked` true. Otherwise it stays unconfirmed. A confirmed schedule never becomes unconfirmed.

#### Scenario: Time changed
- **WHEN** an unconfirmed schedule is saved with 10:30 instead of 00:00
- **THEN** it is confirmed

#### Scenario: Only the date or other fields changed
- **WHEN** an unconfirmed schedule is saved with another date and description but the same time of day
- **THEN** it stays unconfirmed

#### Scenario: Time picked
- **WHEN** it is saved with the same time of day and `timePicked` true
- **THEN** it is confirmed

### Requirement: Deleting a schedule
`DELETE /api/schedules/{id}` SHALL remove the schedule and answer 204; an unknown id 404.

#### Scenario: Delete
- **WHEN** a schedule is deleted
- **THEN** it is no longer listed, exported or shown in the calendar

## MODIFIED Requirements

### Requirement: Schedules message
After a schedule is created, updated or deleted the backend SHALL push a `schedules` message without data over the WebSocket.

#### Scenario: Another view is open
- **WHEN** a schedule is created, updated or deleted
- **THEN** connected clients receive a `schedules` message
