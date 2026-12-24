# Spec Delta

## Purpose

Defines how a user sets up, starts, follows and stops a simulation run in the UI, and how every view shows that a run is active.

## ADDED Requirements

### Requirement: Parameter form
The view at `/simulation`, reachable from the navigation, SHALL offer the run parameters of SRS Table 3.2: days, hours and minutes of T, the speed s, the interval g and a multiplier for each of the six machines in process order, prefilled with the table's defaults: 2 h 30 min, s 2, g 1.0 and every multiplier 1.0. (SIM-1)

#### Scenario: Defaults
- **WHEN** a user opens the view for the first time
- **THEN** it shows days 0, hours 2, minutes 30, speed 2, interval 1.0 and 1.0 for each machine

### Requirement: Invalid input
The form SHALL show for each invalid value what is allowed and MUST NOT start a run while any value is invalid. Allowed are days 0 to 365, hours 0 to 23 and minutes 0 to 59, all whole, with a total of 1 to 525,600 minutes; a whole s from 1 to 500; g from 1.0 to 5.0 and multipliers from 0.5 to 2.0 with at most one decimal. An empty field is invalid. (SIM-1, I-12)

#### Scenario: Value out of range
- **WHEN** a user enters 24 hours, speed 501, interval 1.25 or a multiplier of 2.1, or empties a field
- **THEN** the field shows what is allowed and the start button cannot be used

#### Scenario: Total out of range
- **WHEN** days, hours and minutes are all 0, or are 365 days and 1 minute
- **THEN** the form says what the total may be and the start button cannot be used

### Requirement: Durations shown
The form SHALL show T in minutes and the real duration T ÷ s, formatted as h:mm:ss and rounded to the nearest second, and update both as values change. While a value that one of them needs is invalid, it shows none. (SIM-1)

#### Scenario: Defaults
- **WHEN** the form shows the defaults
- **THEN** it shows T = 150 min and a real duration of 1:15:00

#### Scenario: Change
- **WHEN** a user changes the speed to 60
- **THEN** the real duration changes to 0:02:30 at once

### Requirement: Entered values are kept
What the user has entered in the form SHALL be kept while the user moves between views, until the page is reloaded.

#### Scenario: Back to the form
- **WHEN** a user changes values, opens another view and returns
- **THEN** the form shows the changed values

### Requirement: Starting and stopping
A start button SHALL start a run with the entered values; a stop button SHALL stop the active run and is usable only while a run is active. When the backend refuses a request, the view MUST show its message. The start button stays usable during a run. A message about a request MUST no longer be shown once a run has ended after it, unless it reports that this run was stopped. (SIM-3, SIM-4)

#### Scenario: Start and stop
- **WHEN** a user starts a run with valid values and later presses stop
- **THEN** a run with these values runs, and then ends

#### Scenario: Run already active
- **WHEN** a user presses start while a run is active, for example one started in another browser tab
- **THEN** the view shows the backend's message that a run is active

#### Scenario: Backend unreachable
- **WHEN** a request cannot reach the backend
- **THEN** the view says so

#### Scenario: Message outdated by the end of a run
- **WHEN** the view shows that a run is active and cannot be started over, and that run ends
- **THEN** the message is gone

### Requirement: Progress of the active run
While a run is active, the view SHALL show its elapsed and total simulated time, percentage done, expected and generated packages, completed packages and overheating events, updating by itself. (SIM-7)

#### Scenario: Progress
- **WHEN** a run is active
- **THEN** the view shows these values and they change without a reload

#### Scenario: Run over
- **WHEN** the run has ended
- **THEN** the view no longer shows it as active, and says that it ended

### Requirement: Active run in every view
While a run is active, the application shell SHALL show in every view that a run is active, with its progress, and lead to the simulation view from there. Every open browser tab MUST reflect starts and stops made anywhere without a reload. While the connection to the backend is lost, it MUST be marked as possibly out of date. (SIM-6, SIM-7)

#### Scenario: Another view
- **WHEN** a run is active and the user is in the monitoring view
- **THEN** the shell shows that a run is active

#### Scenario: Another tab
- **WHEN** a run is started or stopped in one browser tab, or by another client
- **THEN** every other open tab shows the change by itself

#### Scenario: No run
- **WHEN** no run is active
- **THEN** the shell shows no sign of an active run
