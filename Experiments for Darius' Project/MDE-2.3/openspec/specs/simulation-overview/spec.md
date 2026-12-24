# simulation-overview Specification

## Purpose

Lets the user configure and start simulation runs and keeps an overview of all runs on the simulation overview page.

## Requirements

### Requirement: New-run form with defaults
The simulation overview SHALL offer a form with every run parameter of SRS Table 3.3, starting from its defaults, with "Simulation n" as name (n = number of runs plus 1). The speed SHALL be selectable only from the speed presets and the machines of a partial run by their slot keys.

#### Scenario: Defaults with existing runs
- **WHEN** the simulation overview is opened while two runs exist
- **THEN** the form proposes the name "Simulation 3" and shows the other defaults

#### Scenario: Other defaults
- **WHEN** the form is opened
- **THEN** it holds speed 1, a partial run without machines, 0 % error chance and non-recoverable share, 2 retries, 10 s recovery time, 1 red and 1 blue workpiece, COLOR_SORTED, seed 0 and verbose logging off

#### Scenario: Speed choices
- **WHEN** the user opens the speed selection
- **THEN** it offers exactly 1, 2, 5, 10, 20, 50, 100, 200, 500, 1000, 2000, 5000 and 10000

#### Scenario: Name after a start
- **WHEN** a run has been started from the form
- **THEN** the form proposes the name for the next run and keeps the other values

### Requirement: Checks before a run is created
Before a run is created the UI SHALL refuse a blank name, no workpiece, an error chance above 100 % and a partial run without machines, each with a message that names the problem, and MUST create nothing.

#### Scenario: Blank name
- **WHEN** the user starts a configuration whose name is blank
- **THEN** a message says that the name is blank and no run is created

#### Scenario: No workpiece
- **WHEN** the user starts a configuration with 0 red and 0 blue workpieces
- **THEN** a message says that there is no workpiece and no run is created

#### Scenario: Error chance above 100 %
- **WHEN** the user starts a configuration with an error chance of 101 %
- **THEN** a message says that the error chance is above 100 % and no run is created

#### Scenario: Partial run without machines
- **WHEN** the user starts a partial run without a selected machine
- **THEN** a message says that no machine is selected and no run is created

### Requirement: Values outside their range
A value that is not a whole number within the range of SRS Table 3.3, for the red and blue workpiece counts within 0 to 100,000, or for the seed within 0 to 2^31 − 1, SHALL block the start with a message that names the field.

#### Scenario: Text in a number field
- **WHEN** the retries field holds "two"
- **THEN** a message names the retries field and no run is created

#### Scenario: Seed too large
- **WHEN** the seed is 2147483648
- **THEN** a message names the seed field and no run is created

#### Scenario: Too many workpieces
- **WHEN** the blue workpieces field holds 100001
- **THEN** a message names the blue workpieces field with its range and no run is created

### Requirement: Starting a run from the form
Starting a valid configuration SHALL call the start action with the values of the form and remove a previous message.

#### Scenario: Full run
- **WHEN** the user starts a full run with 1 red and 1 blue workpiece at speed 100
- **THEN** the run appears in the list as running and, without reload, becomes finished with 6 machines and 144 Wh

#### Scenario: Partial run
- **WHEN** the user starts a partial run of sortingLine and highBay with 2 red and 3 blue workpieces at speed 10
- **THEN** the run finishes after about 6 s with 2 machines and 120 Wh

### Requirement: Run list
The simulation overview SHALL list all runs, each with its simulation identifier, status (running, finished or failed), name, duration in s, number of machines, total consumption in Wh and mode (full or partial). The list SHALL change without reload when runs are created or change.

#### Scenario: Live values
- **WHEN** a run that is shown ends
- **THEN** its status, duration, machine count and consumption in the list show the final values without reload

### Requirement: Filtering by status
The user SHALL be able to show all runs or only the running, the finished or the failed ones, and the filtered list SHALL stay current while runs change their status.

#### Scenario: Run leaves the filter
- **WHEN** the list shows only running runs and one of them finishes
- **THEN** it disappears from the list without reload

### Requirement: Sorting
The user SHALL be able to sort the list by start time, status or name, ascending or descending. The default SHALL be newest first. Ascending order of status is running, finished, failed. Runs with equal status or equal name SHALL be shown newest first in both directions.

#### Scenario: Default order
- **WHEN** the overview is opened
- **THEN** the run started last is listed first

#### Scenario: Descending status
- **WHEN** the list is sorted by status descending
- **THEN** failed runs come before finished ones and finished before running ones, each group newest first

### Requirement: Runtime estimate in the form
The new-run form SHALL show the estimated plant time and real time of the configured run, both in seconds with at most three decimals, and SHALL update them while the user edits.

#### Scenario: Full run
- **WHEN** a full run with 1 red and 1 blue workpiece, COLOR_SORTED, no errors and speed 1 is configured
- **THEN** the form shows 89 s plant time and 89 s real time

#### Scenario: Partial run with errors
- **WHEN** a partial run of multiProcessing with 10 red and 10 blue, RANDOM, error chance 10 %, recovery 10 s and speed 100 is configured
- **THEN** the form shows 420 s plant time and 4.2 s real time

### Requirement: Estimated plant time
The plant-time estimate SHALL be the number N of workpieces times the cycle, which is the sum of the six machine cycles (44,000 ms) for a full run and the largest selected cycle for a partial run, plus 500 ms for each tool swap if the sorting line takes part, plus N times the transitions times the error chance times the recovery time. Colour surcharges are not part of it.

#### Scenario: Transitions of a partial run
- **WHEN** a partial run has errors
- **THEN** the transitions are those of the selected machine with the largest cycle, and the sorting line's if it ties with the conveyor belt

#### Scenario: Without the sorting line
- **WHEN** a partial run leaves out the sorting line
- **THEN** no tool swap is counted

### Requirement: Estimated tool swaps
The estimate SHALL count floor(N ÷ 2) + 1 swaps for the order RANDOM, 2 for COLOR_SORTED with both colours and 1 otherwise.

#### Scenario: Each case
- **WHEN** there are 5 red and 2 blue workpieces in random order, sorted with both colours, or sorted with one colour
- **THEN** 4, 2 and 1 swaps are counted

### Requirement: Estimated real time and warning
The real-time estimate SHALL be the plant-time estimate divided by the speed modifier. The form SHALL flag a real-time estimate above 10 minutes.

#### Scenario: Around the limit
- **WHEN** the real-time estimate is 10 minutes or less
- **THEN** no warning is shown, and one is shown as soon as it is longer

### Requirement: No estimate without a complete configuration
The form SHALL show no estimate while no workpiece or, for a partial run, no machine is selected, or while a value the estimate uses is not acceptable.

#### Scenario: Nothing selected
- **WHEN** both workpiece counts are 0 or a partial run has no machine
- **THEN** neither estimate nor warning is shown

#### Scenario: Unacceptable value
- **WHEN** a workpiece count, the error chance or the recovery time is empty or outside its range
- **THEN** no estimate is shown
