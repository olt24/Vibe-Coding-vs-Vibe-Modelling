# schedule-api Specification

## Purpose
Defines how maintenance schedules are stored, created with strict validation, listed in creation order and announced to open views after every change.

## Requirements

### Requirement: Schedule storage
A schedule SHALL be persisted in H2 with a system-generated unique identifier, a description, a machine (the schedule key sortingLine, vacuumGripper1, conveyorBelt, vacuumGripper2, multiProcessing or highBay), a duration with unit (minutes or hours), a repeat interval with unit (hours, days, weeks, months or years), a start time, `exactTimeSpecified` and `applyToMonitoring`.

#### Scenario: Persisted fields
- **WHEN** a schedule has been created
- **THEN** reading it returns all these fields with the generated id

### Requirement: Create a schedule
`POST /api/schedules` SHALL create a schedule from a description, a machine, a start date, a duration with unit and an interval with unit, answer 201 with the schedule, start it at 00:00 of its date, with `exactTimeSpecified` false and `applyToMonitoring` false.

#### Scenario: A new schedule
- **WHEN** "Belt check" for conveyorBelt from 2027-03-01, 30 minutes, every 1 week is posted
- **THEN** the answer is 201 and the schedule starts 2027-03-01T00:00 with both flags false

### Requirement: Validation
All fields SHALL be required; the description non-blank text, the machine one of the six keys, the date a real date `yyyy-MM-dd` with a year from 1970 to 9999, the units from their lists, duration and interval integers of at least 1 and at most 2147483647, with no coercion of strings or fractions. Invalid input SHALL answer 400 with a message naming the problem and create nothing. Unknown keys are ignored.

#### Scenario: Refusals
- **WHEN** a field is missing, the description is blank, the machine unknown, the date impossible, a unit unknown, the duration 0 or "30", or the body is not an object
- **THEN** the answer is 400 and the number of schedules is unchanged

### Requirement: List schedules
`GET /api/schedules` SHALL return all schedules in creation order.

#### Scenario: Order
- **WHEN** three schedules were created one after another
- **THEN** they are listed in that order

### Requirement: Change notification
After every change of schedules the WebSocket SHALL send a `schedules` message without data, so that open views refetch.

#### Scenario: Create pushes
- **WHEN** a schedule is created while a client is connected
- **THEN** the client receives a `schedules` message
