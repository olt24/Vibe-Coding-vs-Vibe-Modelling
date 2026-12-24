# simulation-overview Specification

## Purpose

Defines the simulation overview: how the user configures and starts a run and how all runs are listed.

## Requirements

### Requirement: Form and defaults
The overview SHALL offer a form with every parameter of Table 3.3 and its default: name `Simulation n` with n = number of runs + 1, speed 1, partial with no machine selected, error chance 0 %, non-recoverable 0 %, 2 retries, 10 s recovery, 1 red, 1 blue, `COLOR_SORTED`, seed 0, verbose off. A reset SHALL restore them (SIM-1, I-11).

#### Scenario: Fresh form
- **WHEN** the view is opened while two runs exist
- **THEN** the name reads `Simulation 3` and every other field has its default

### Requirement: Speed and mode
The speed SHALL be chosen from 1, 2, 5, 10, 20, 50, 100, 200, 500, 1,000, 2,000, 5,000 and 10,000. The user SHALL choose a full run, or a partial run with any of the six slots.

#### Scenario: Full run
- **WHEN** the full-run option is chosen
- **THEN** no single machines can be selected

### Requirement: Checks before creating
The UI SHALL create no run and show a message naming the problem when the name is blank, there is no workpiece, a chance exceeds 100 %, a partial run has no machine, or another value is outside Table 3.3 (SIM-1, I-9).

#### Scenario: Blank name
- **WHEN** a run with a blank name is started
- **THEN** a message names the name and no request is sent

#### Scenario: No workpiece
- **WHEN** red and blue are both 0
- **THEN** a message names the workpieces and no run is created

#### Scenario: Not a whole number
- **WHEN** the retries are empty, negative or fractional
- **THEN** a message names the retries and no run is created

### Requirement: Starting a run
Starting SHALL send the configuration, with `machineKeys` as the selected slot keys in line order for a partial run and empty for a full run (I-10). The form SHALL keep the configuration, and renew a suggested name the user has not changed. A refusal by the backend SHALL be shown.

#### Scenario: Keys in line order
- **WHEN** the high bay is selected before the sorting line
- **THEN** `machineKeys` reads `sortingLine,highBay`

#### Scenario: Refused by the backend
- **WHEN** the backend refuses a run
- **THEN** its message is shown

#### Scenario: AC-5 from the form
- **WHEN** a full run with default workpieces is started at speed 100
- **THEN** it appears in the list and becomes finished with 144 Wh and 6 machines without a reload

### Requirement: List of runs
The overview SHALL list every run with its `simulationId`, status (running, finished or failed), name, start time, duration in s, number of machines (`countMachines`), total consumption in Wh and mode (full or partial), and SHALL update it live (SIM-4, DAT-2, GEN-2).

#### Scenario: Progress
- **WHEN** a listed run is running
- **THEN** its duration and consumption change without a reload

### Requirement: Filtering and sorting
The list SHALL be filterable by status and sortable by start time, status (running, finished, failed) or name regardless of case, ascending or descending; by default newest first.

#### Scenario: By status
- **WHEN** the list is sorted by status ascending
- **THEN** running runs come first, then finished, then failed ones

#### Scenario: Filter
- **WHEN** the filter is failed
- **THEN** only failed runs are listed

### Requirement: Estimated run time
While the user edits the form it SHALL show the estimated plant time and real time of the configured run (SIM-2, MOD-9). Plant time is N × cycle, with N = red + blue, plus the tool swaps of the sorting line, plus N × transitions × error chance ÷ 100 × recovery time. Real time is plant time ÷ speed.

#### Scenario: Full run
- **WHEN** a full run of 1 red and 1 blue at speed 1 is configured with the defaults
- **THEN** the estimates are 89 s plant and 89 s real (AC-11)

#### Scenario: Partial run with errors
- **WHEN** only multiProcessing is selected with 10 red, 10 blue, `RANDOM`, error chance 10 %, recovery 10 s and speed 100
- **THEN** the estimates are 420 s plant and 4.2 s real (AC-11)

#### Scenario: Following the edits
- **WHEN** the user changes a value that the estimate uses
- **THEN** the estimates change at once

### Requirement: Cycle of the estimate
The cycle SHALL be 44,000 ms for a full run, else the largest of the selected slots (sortingLine 4,000; vacuumGripper-1 7,000; conveyorBelt 4,000; vacuumGripper-2 7,000; multiProcessing 12,000; highBay 10,000 ms), and the transitions 36 for a full run, else those of the slot with the chosen cycle (sortingLine 4, conveyorBelt 3, grippers 6, multiProcessing 9, highBay 8), the sorting line's on a tie.

#### Scenario: Tie
- **WHEN** only the sorting line and the conveyor belt are selected
- **THEN** the cycle is 4,000 ms with the 4 transitions of the sorting line

### Requirement: Swaps of the estimate
Where the sorting line takes part, 500 ms SHALL be added for each swap: floor(N ÷ 2) + 1 for `RANDOM`, 2 for `COLOR_SORTED` with both colours and 1 otherwise. Colour surcharges SHALL NOT be counted.

#### Scenario: One colour
- **WHEN** a `COLOR_SORTED` run has red workpieces only
- **THEN** one swap is counted

#### Scenario: Without the sorting line
- **WHEN** a partial run does not select the sorting line
- **THEN** no swap time is added

### Requirement: No estimate without a valid run
The form SHALL show no estimate while there is no workpiece, no machine is selected in a partial run, or a number the estimate uses is invalid.

#### Scenario: Nothing to estimate
- **WHEN** red and blue are both 0, or a partial run selects no machine, or the error chance is empty
- **THEN** no estimate is shown

### Requirement: Flag for long runs
The form SHALL flag an estimated real time above 10 minutes.

#### Scenario: At the limit
- **WHEN** the estimated real time is 600 s
- **THEN** it is not flagged

#### Scenario: Above the limit
- **WHEN** the estimated real time is above 600 s
- **THEN** it is flagged
