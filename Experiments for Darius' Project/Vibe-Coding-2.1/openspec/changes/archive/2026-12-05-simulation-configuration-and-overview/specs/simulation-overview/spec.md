# Spec Delta

## Purpose

Defines the simulation overview: how the user configures and starts a run and how all runs are listed.

## ADDED Requirements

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
