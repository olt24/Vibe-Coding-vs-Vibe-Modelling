# schedule-edit-api Specification

## Purpose
Defines editing and deleting schedules over REST: the update rules, the confirmation rule on save, deletion and the next occurrence carried by every schedule.

## Requirements

### Requirement: Update a schedule
`PUT /api/schedules/{id}` SHALL change a schedule's description, machine, start date and time, duration with unit, interval with unit and `applyToMonitoring`, validated like creation (`startTime` written `yyyy-MM-ddTHH:mm`, year 1970 to 9999), and answer 200 with the schedule. Invalid input SHALL answer 400 and change nothing; an unknown id SHALL answer 404.

#### Scenario: Edit
- **WHEN** the description and the start time of a schedule are changed
- **THEN** reading it returns the new values

#### Scenario: Refusal
- **WHEN** a duration of 0 is sent
- **THEN** the answer is 400 and the schedule is unchanged

### Requirement: Confirmation on save
Saving SHALL mark the schedule confirmed (`exactTimeSpecified` true) if it already was, if the hour and minute of the start changed, or if the request says `timePicked` true; otherwise the flag SHALL stay as it was.

#### Scenario: Time of day changed
- **WHEN** an unconfirmed schedule's start moves from 00:00 to 06:30
- **THEN** it is confirmed

#### Scenario: Time unchanged
- **WHEN** only the description or the date is changed and the time stays 00:00
- **THEN** the schedule stays unconfirmed

#### Scenario: Time picked
- **WHEN** `timePicked` is true and the time of day is unchanged
- **THEN** the schedule is confirmed

#### Scenario: Already confirmed
- **WHEN** a confirmed schedule is saved with an unchanged time
- **THEN** it stays confirmed

### Requirement: Delete a schedule
`DELETE /api/schedules/{id}` SHALL remove the schedule and answer 204, or 404 for an unknown id. Update and delete SHALL send the `schedules` message.

#### Scenario: Delete
- **WHEN** a schedule is deleted
- **THEN** it is no longer listed, no occurrence of it is served and a `schedules` message is sent

### Requirement: Next occurrence
Every schedule's JSON SHALL carry `nextOccurrence`: the first occurrence at or after now by the backend clock, written `yyyy-MM-ddTHH:mm`, or null if there is none. It SHALL not be limited by the two-year horizon.

#### Scenario: Future start
- **WHEN** a schedule starts tomorrow at 00:00
- **THEN** its next occurrence is its start

#### Scenario: Running schedule
- **WHEN** a daily schedule started a year ago at 00:00 and it is now 10:00
- **THEN** its next occurrence is tomorrow at 00:00

#### Scenario: Beyond the horizon
- **WHEN** a weekly schedule started three years ago
- **THEN** it still has a next occurrence within a week
