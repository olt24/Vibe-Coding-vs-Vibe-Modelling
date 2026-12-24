# time-planning Specification

## Purpose
Defines the time-planning prototype: a generated hourly timeline of one machine's month, the hours it suggests for maintenance and drafts that are never stored.

## ADDED Requirements

### Requirement: Hourly timeline
`GET /api/schedules/timeline?machine=<scheduleKey>` SHALL return one point per hour of the backend's current month, from 00:00 of day 1 to its end, 24 per day without clock changes, each with throughput and error rate. An unknown or missing machine SHALL answer 400. The same machine and month SHALL always give the same values.

#### Scenario: Thirty-day month
- **WHEN** the current month has 30 days
- **THEN** 720 points are returned

#### Scenario: Reopening
- **WHEN** the timeline of a machine is requested twice
- **THEN** both answers are equal

### Requirement: Generated values
Throughput SHALL be a base for the hour (00-05 60, 06-11 140, 12-17 180, 18-23 100) plus a machine offset 0-29 plus 3 x month number plus integer noise -50 to 50, at least 0. The error rate in % SHALL be a base (00-05 2, 06-17 1, 18-23 1.5) plus 0.1 x (offset mod 5) plus noise -0.5 to 0.5, at least 0.

#### Scenario: Ranges
- **WHEN** a timeline is generated
- **THEN** every value lies within the range its hour, offset and month allow

### Requirement: Suggested hours
The score of an hour SHALL be throughput x (1 + error rate as a fraction). The response SHALL name the best (lowest score) and second-best hour, ties going to the earlier hour.

#### Scenario: Night hours
- **WHEN** the timelines of all six machines are generated
- **THEN** both suggested hours lie between 00:00 and 05:59 and the best has the lower score

### Requirement: Time-planning view
The view SHALL let the user pick a machine, show its timeline as a chart, show each suggested hour with date, one-hour range, throughput and error rate, and list all schedules read-only.

#### Scenario: Picking a machine
- **WHEN** the user picks a machine
- **THEN** its chart and two suggested hours are shown

### Requirement: Drafts
Applying a suggested hour SHALL record a draft shown only on this view. It SHALL create or change no schedule, call no write endpoint, and be gone after the view is left.

#### Scenario: Apply
- **WHEN** the user applies a suggested hour
- **THEN** a draft is shown and the schedules are unchanged

#### Scenario: Leaving the view
- **WHEN** the user leaves the view and returns
- **THEN** there is no draft
