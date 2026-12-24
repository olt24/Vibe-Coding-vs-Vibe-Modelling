# schedules Specification

## Purpose

Defines the recurring maintenance schedules the backend holds: creating and listing them, their occurrences and their export.

## Requirements

### Requirement: Creating a schedule
`POST /api/schedules` with `description`, `machine`, `startDate` (`yyyy-MM-dd`), `duration`, `durationUnit`, `repeatEvery` and `repeatUnit` SHALL store a schedule starting at 00:00 of that date with `exactTimeSpecified` and `applyToMonitoring` false, and answer 201 with it and its generated `id` (SCH-1, I-18).

#### Scenario: AC-13 creation
- **WHEN** `Belt check` for `conveyorBelt`, 30 minutes, every 1 week from D is created
- **THEN** it starts at D 00:00, is unconfirmed and not applied

### Requirement: Checking a schedule
All fields SHALL be required: a description that is not blank; a machine of `sortingLine`, `vacuumGripper1`, `conveyorBelt`, `vacuumGripper2`, `multiProcessing`, `highBay`; a real date; duration and interval whole numbers from 1; units `minutes` or `hours`, and `hours`, `days`, `weeks`, `months` or `years`. Otherwise the answer SHALL be 400 with `{"message": ...}` and nothing stored.

#### Scenario: Invalid
- **WHEN** a field is missing, the duration is 0 or 1.5, or the date is 2026-02-30
- **THEN** the response is 400 and the number of schedules is unchanged

### Requirement: Listing schedules
`GET /api/schedules` SHALL list all schedules in creation order with the names of Table 5.1, `startTime` as `yyyy-MM-ddTHH:mm` (DAT-1, DAT-2).

#### Scenario: Two schedules
- **WHEN** two schedules were created
- **THEN** both are listed in that order with different identifiers

### Requirement: Occurrences
An occurrence k SHALL be the start plus k intervals, always counted from the original start in local time, up to and including start + 2 years (I-17, I-20).

#### Scenario: Weekly
- **WHEN** a schedule repeats every week
- **THEN** it has 105 occurrences

#### Scenario: Month end
- **WHEN** a monthly schedule starts on 31 January
- **THEN** the next occurrences are the last day of February and 31 March

### Requirement: Occurrences of a range
`GET /api/schedules/occurrences?from=&to=` SHALL answer `today` by the backend clock and the `occurrences` of all schedules on the days from `from` to `to`, ordered by time. Both days default to today; an invalid or reversed range SHALL be answered with 400.

#### Scenario: One day
- **WHEN** the range is the start day of a schedule that repeats every 6 hours
- **THEN** four occurrences of it are answered

### Requirement: CSV export
`GET /api/schedules/export` SHALL answer `schedules.csv` as an attachment in UTF-8 without byte order mark with `\n` line ends: the unquoted header `machine,description,startTime,duration,durationUnit,repeatEvery,repeatUnit,exactTimeSpecified`, then one row per schedule in creation order, every field in double quotes with inner quotes doubled (SCH-7).

#### Scenario: AC-13 row
- **WHEN** the AC-13 schedule is exported
- **THEN** its row reads `"conveyorBelt","Belt check","DT00:00","30","minutes","1","weeks","false"`

#### Scenario: Quotes
- **WHEN** a description holds `a "b", c`
- **THEN** its field reads `"a ""b"", c"`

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
