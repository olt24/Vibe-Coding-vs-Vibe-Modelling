# schedule-creation Specification

## Purpose
Defines what a maintenance schedule consists of, which input creates one and what a new schedule is like.

## Requirements

### Requirement: Required input
Creating a schedule SHALL require a description that is not blank, a machine of the line, a valid start date, a duration as a whole number of 1 or more in minutes or hours and an interval as a whole number of 1 or more in hours, days, weeks, months or years. Anything else SHALL create nothing, both in the form, which names the problem, and in the service.

#### Scenario: Blank description
- **WHEN** the user submits the form with a blank description
- **THEN** a message names the description and no schedule is created

#### Scenario: Bad command
- **WHEN** the service is called with a duration of 0, an unknown machine or a date that does not exist
- **THEN** no schedule is created

### Requirement: A new schedule
A new schedule SHALL store the machine as its schedule key, start at 00:00 of the chosen date, be unconfirmed and not be applied to monitoring. After creating it the form SHALL be empty again.

#### Scenario: AC-13 schedule
- **WHEN** the user creates "Belt check" for conveyorBelt from date D, 30 minutes, every 1 week
- **THEN** one unconfirmed schedule starting at D 00:00 exists and the form is cleared
