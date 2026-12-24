# simulation-estimate-form Specification

## Purpose

Defines how the new-run form of the simulation overview shows the estimated plant time and real time while the user edits, the flag for a long real time, and the case without an estimate (SRS SIM-2).

## Requirements
### Requirement: Estimate in the form
The new-run form SHALL show the estimated plant time and the estimated real time in seconds, for example `89 s` and `4.2 s`, and SHALL update them whenever a value they depend on changes: full run, the machines, the workpieces, the order, the error chance, the recovery time or the speed.

#### Scenario: AC-11 first estimate
- **WHEN** the form has its defaults and Full run is ticked (1 red and 1 blue workpiece, COLOR_SORTED, speed 1)
- **THEN** it shows 89 s plant time and 89 s real time

#### Scenario: The defaults
- **WHEN** the form opens with its defaults (a partial run, no machine selected)
- **THEN** it shows no times and the note that there is no estimate yet

#### Scenario: AC-11 second estimate
- **WHEN** the run is changed to a partial run of multiProcessing with 10 red and 10 blue workpieces, RANDOM, error chance 10 %, recovery time 10 s and speed 100
- **THEN** it shows 420 s plant time and 4.2 s real time

#### Scenario: Live
- **WHEN** the speed is changed while the form is open
- **THEN** the real time changes at once without sending anything

### Requirement: Flag of a long run
A real-time estimate above 10 minutes SHALL be flagged by a message beside the estimate; below it there SHALL be no flag.

#### Scenario: Flagged
- **WHEN** the real estimate is 11 minutes
- **THEN** the message says that the estimated real time is above 10 minutes

#### Scenario: Not flagged
- **WHEN** the real estimate is 10 minutes or less
- **THEN** there is no message

### Requirement: No estimate shown
Without an estimate the form SHALL show no times and SHALL say that there is no estimate yet; it SHALL not show a flag.

#### Scenario: No machine selected
- **WHEN** a partial run has no machine
- **THEN** no times are shown and the note says that there is no estimate yet

#### Scenario: No workpiece
- **WHEN** red and blue are both 0
- **THEN** the same
