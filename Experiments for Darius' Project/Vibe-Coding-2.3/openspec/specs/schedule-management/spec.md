# schedule-management Specification

## Purpose
Defines maintenance schedules at the backend: their data, creation and checks, the calculation of their occurrences and the CSV export.

## Requirements

### Requirement: Creating a schedule
`POST /api/schedules` with `description`, `machine`, `startDate` (yyyy-MM-dd), `duration`, `durationUnit`, `repeatEvery` and `repeatUnit` SHALL answer 201 with the stored schedule: a generated `scheduleId`, `startTime` at 00:00 of the date, `exactTimeSpecified` false and `applyToMonitoring` false, whatever else the request holds. `GET /api/schedules` SHALL list all schedules in creation order.

#### Scenario: New schedule
- **WHEN** "Belt check" for conveyorBelt is created for date D, 30 minutes, every 1 week
- **THEN** it has an ID, starts at DT00:00, is unconfirmed, is not applied and is listed

### Requirement: Checks
All seven fields SHALL be required. The description SHALL be non-blank text; the machine one of sortingLine, vacuumGripper1, conveyorBelt, vacuumGripper2, multiProcessing, highBay; the duration unit minutes or hours; the repeat unit hours, days, weeks, months or years; duration and interval positive 32-bit integers; the date a real date. Otherwise the answer is 400 with `{"message": ...}` and nothing is created.

#### Scenario: Invalid input
- **WHEN** a field is missing, blank, zero, fractional, an unknown value or the date is 2026-02-30
- **THEN** the answer is 400 naming the field and no schedule is added

### Requirement: Occurrences
The occurrences of a schedule SHALL be start + k x interval, always counted from the original start, from the start up to and including start + 2 years.

#### Scenario: Weekly
- **WHEN** a schedule repeats every week
- **THEN** it has 105 occurrences within its two years

#### Scenario: Month end
- **WHEN** a schedule starts on 31 January and repeats monthly
- **THEN** the next occurrences are on the last day of February and on 31 March

#### Scenario: Interval beyond the horizon
- **WHEN** the interval is larger than two years, however large
- **THEN** the only occurrence is the start

### Requirement: Occurrence query
`GET /api/schedules/occurrences?from=&to=` (dates, both included) SHALL answer `today` from the backend clock and the occurrences in that range of all schedules, ordered by start, each with `scheduleId`, `description`, `machine`, `start` and `exactTimeSpecified`. Missing or invalid dates SHALL answer 400.

#### Scenario: One month
- **WHEN** the range is the month of the start of a weekly schedule
- **THEN** only its occurrences in that month are listed

### Requirement: CSV export
`GET /api/schedules/export` SHALL answer an attachment `schedules.csv` in UTF-8 without byte order mark with `\n` line ends: the unquoted header `machine,description,startTime,duration,durationUnit,repeatEvery,repeatUnit,exactTimeSpecified`, then one row per schedule in creation order with every field in double quotes, inner quotes doubled, `startTime` as yyyy-MM-ddTHH:mm.

#### Scenario: Acceptance row
- **WHEN** "Belt check" of date D is exported
- **THEN** its row is `"conveyorBelt","Belt check","DT00:00","30","minutes","1","weeks","false"`

#### Scenario: Quotes
- **WHEN** a description contains a double quote or a comma
- **THEN** the quote is doubled and the field stays one field

### Requirement: Schedules message
After a schedule is created, updated or deleted the backend SHALL push a `schedules` message without data over the WebSocket.

#### Scenario: Another view is open
- **WHEN** a schedule is created, updated or deleted
- **THEN** connected clients receive a `schedules` message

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
