# simulation-page Specification

## Purpose

Defines the page on which a user enters the parameters of a simulation run, sees whether they are valid and how long the run takes in simulated and real time, and starts or stops the run.

## Requirements

### Requirement: Simulation page in the navigation
The application SHALL offer a page "Simulation" reachable from the navigation.

#### Scenario: Navigation entry
- **WHEN** the navigation is shown
- **THEN** it contains an entry "Simulation" that opens the simulation page

### Requirement: Parameter inputs with defaults
The page SHALL provide inputs for the simulated duration in days, hours and minutes, the speed multiplier, the package generation interval and one power multiplier for each of the six machines, labelled with the machine names in process order. The initial values SHALL be 0 days, 2 hours, 30 minutes, speed multiplier 2, interval 1.0 and all multipliers 1.0.

#### Scenario: Defaults
- **WHEN** the page is opened
- **THEN** the inputs show 0, 2, 30, 2, 1.0 and six times 1.0, and the six multipliers are labelled with the machine names in process order

### Requirement: Ranges are enforced in the form
The form SHALL check every input against the ranges of SRS Table 3.2 (days 0 to 365, hours 0 to 23, minutes 0 to 59, a total duration of at least 1 minute and at most 365 days, speed multiplier 1 to 500, interval 1.0 to 5.0 and each machine multiplier 0.5 to 2.0, the interval and the multipliers in steps of 0.1) and SHALL show for an invalid input a message that names the field and the allowed range.

#### Scenario: Invalid input
- **WHEN** an input holds a value outside its range, a value that is not a number, or a decimal with more than one place where one is required
- **THEN** a message with the field and its range is shown for that input

#### Scenario: Valid input
- **WHEN** all inputs hold valid values
- **THEN** no message is shown and the form is valid

### Requirement: Durations shown on every input
The form SHALL show the simulated duration T in minutes and the resulting real duration T × 60 ÷ s in seconds, and SHALL update both whenever an input changes.

#### Scenario: Defaults
- **WHEN** the page shows the defaults
- **THEN** T is 150 minutes and the real duration is 4,500 seconds

#### Scenario: Update
- **WHEN** the speed multiplier is changed to 50
- **THEN** the real duration is shown as 180 seconds without further action

### Requirement: Restore defaults
The form SHALL offer a "Restore defaults" button that sets all inputs back to their initial values with one action.

#### Scenario: Restore
- **WHEN** several inputs were changed and "Restore defaults" is pressed
- **THEN** all inputs show their default values again

### Requirement: Start and stop
The page SHALL offer a "Start run" button that starts a run with the entered values, and a "Stop run" button that stops the active run. "Start run" SHALL be disabled while a run is active and while the form is invalid; "Stop run" SHALL be disabled while no run is active.

#### Scenario: Start
- **WHEN** valid values are entered and "Start run" is pressed
- **THEN** a run is started with these values and the page shows that a run is active with its identifier

#### Scenario: Buttons while a run is active
- **WHEN** a run is active
- **THEN** "Start run" is disabled and "Stop run" is enabled

#### Scenario: Stop
- **WHEN** "Stop run" is pressed while a run is active
- **THEN** the run is stopped and the page shows that no run is active

#### Scenario: Invalid form
- **WHEN** an input is invalid
- **THEN** "Start run" is disabled and no run can be started from the page

### Requirement: Rejection shown
The page SHALL show the status message of the simulation service, so that the reason for a rejected start is visible.

#### Scenario: Second start
- **WHEN** a run is already active and a start is attempted
- **THEN** the page shows the message that a run is already active

### Requirement: Reusable form
The form component SHALL take its input values as parameters, so that another page can show it with values of its own, and SHALL not store them anywhere.

#### Scenario: Prefilled form
- **WHEN** the form is shown with other values than the defaults
- **THEN** it shows those values and validates them like any others
