# simulation-setup Specification

## Purpose

Lets a user choose the parameters of a simulation run, see what they mean in time, and start and stop runs from the browser.

## Requirements

### Requirement: Parameter form
The simulation page SHALL offer inputs for `simulationDays`, `simulationHours`, `simulationMinutes`, `speedMultiplier`, `packageGenerationInterval` and one power multiplier per machine, labelled with the machine name in the process order of SRS Table 1.2, initially holding the defaults of SRS Table 3.2.

#### Scenario: Opening the page
- **WHEN** a user opens the simulation page
- **THEN** days is 0, hours 2, minutes 30, speed 2, interval 1.0 and all six multipliers are 1.0

#### Scenario: Reaching the page
- **WHEN** a user chooses "Simulation" in the navigation
- **THEN** the simulation page opens

### Requirement: Ranges in the form
An input holding a value outside the range of SRS Table 3.2, or no number, SHALL be marked with the allowed range, and a run SHALL not be startable while any input is marked. T SHALL lie between 1 min and 365 days.

#### Scenario: Value out of range
- **WHEN** a user enters 2.5 as a machine multiplier
- **THEN** the input says that 0.5 to 2.0 with one decimal is allowed and "Start run" is disabled

#### Scenario: Not a number
- **WHEN** an input is empty or holds letters
- **THEN** it is marked and no duration is shown for it

### Requirement: Duration shown
The form SHALL show T in minutes and the real duration T × 60 ÷ `speedMultiplier` in seconds, updated with every input.

#### Scenario: Defaults
- **WHEN** the form holds the defaults
- **THEN** it shows T = 150 min and a real duration of 4500 s

#### Scenario: Changed minutes
- **WHEN** the user changes the minutes to 31
- **THEN** it shows T = 151 min and 4530 s

### Requirement: Restoring defaults
One action SHALL set all eleven inputs back to the defaults of SRS Table 3.2.

#### Scenario: Restore
- **WHEN** the user has changed values and chooses "Restore defaults"
- **THEN** all eleven inputs hold the defaults again

#### Scenario: Starting after restoring
- **WHEN** a user restores the defaults and starts a run without further input
- **THEN** the run has the default parameters

### Requirement: Starting and stopping from the page
"Start run" SHALL start a run with the entered parameters and "Stop run and keep results" SHALL stop the active run, which is stored with its results. While a run is active "Start run" SHALL be disabled and the stop button enabled, and the page SHALL show the message of a rejected request.

#### Scenario: Starting
- **WHEN** a user changes parameters and starts a run
- **THEN** a run with exactly these parameters is stored and active

#### Scenario: A run is already active
- **WHEN** a start is requested although a run is active
- **THEN** the page shows that a run is already active and no further run starts

#### Scenario: Stopping
- **WHEN** a user stops the active run
- **THEN** the run ends and "Start run" is enabled again
