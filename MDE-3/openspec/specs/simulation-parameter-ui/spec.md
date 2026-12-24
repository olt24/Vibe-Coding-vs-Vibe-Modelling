# simulation-parameter-ui Specification

## Purpose
Lets users enter the parameters of a simulation run, see the simulated and real duration they imply, and start or stop the run.

## Requirements

### Requirement: Simulation page
The application SHALL provide a page "Simulation", reachable from the navigation, that shows the run parameter form, the start and stop controls and the status message of the run control.

#### Scenario: Navigation
- **WHEN** the navigation is shown
- **THEN** it has an entry "Simulation" that opens the page

### Requirement: Parameter inputs and defaults
The form SHALL offer inputs for days, hours, minutes, speed multiplier, package generation interval and one multiplier per machine, labelled with the machine names in process order, and SHALL start with days 0, hours 2, minutes 30, speed 2, interval 1.0 and all multipliers 1.0.

#### Scenario: Initial values
- **WHEN** the page is opened
- **THEN** the eleven inputs show 0, 2, 30, 2, 1.0 and six times 1.0

### Requirement: Range enforcement
The form SHALL accept days 0 to 365, hours 0 to 23, minutes 0 to 59 with a total duration of 1 minute to 365 days, a speed multiplier of 1 to 500, an interval of 1.0 to 5.0 and multipliers of 0.5 to 2.0, the last two with one decimal. For any other input it SHALL show which input is wrong and why, and starting a run SHALL not be possible.

#### Scenario: Out of range
- **WHEN** the speed is entered as 501
- **THEN** the form names the speed and its allowed range, and Start is disabled

#### Scenario: Not a number
- **WHEN** an input contains text that is not a number or an empty value
- **THEN** the form reports it and Start is disabled

### Requirement: Derived durations
The form SHALL show the simulated duration T in minutes and the real duration T × 60 ÷ s in seconds, updated on every input.

#### Scenario: Defaults
- **WHEN** the defaults are shown
- **THEN** T is 150 minutes and the real duration is 4500 seconds

#### Scenario: Changed minutes
- **WHEN** the minutes are changed to 31
- **THEN** T is 151 minutes and the real duration is 4530 seconds

### Requirement: Restore defaults
The form SHALL have a "Restore defaults" button that sets all eleven inputs back to their default values with one action.

#### Scenario: Restore
- **WHEN** inputs were changed and "Restore defaults" is pressed
- **THEN** all eleven values are the defaults again

### Requirement: Starting and stopping
The page SHALL have a "Start run" button that starts a run with the entered values and a "Stop run" button that stops the active run. Start SHALL be disabled while a run is active or the input is invalid; Stop SHALL be disabled while no run is active.

#### Scenario: Start
- **WHEN** valid values are entered and "Start run" is pressed
- **THEN** a run with exactly these parameters is started

#### Scenario: Run active
- **WHEN** a run is active
- **THEN** Start is disabled and Stop is enabled

### Requirement: Status message
The page SHALL show the status message of the run control, so that the reason for a rejected start is visible.

#### Scenario: Rejection
- **WHEN** a start is rejected because a run is already active
- **THEN** the page shows the rejection text

### Requirement: Prefillable form
The form SHALL take its initial values from its parameters, so that another page can open it with other values, and its state SHALL be kept only in the page, never stored.

#### Scenario: Other initial values
- **WHEN** a page opens the form with minutes 45
- **THEN** the form shows 45 minutes and the matching durations
