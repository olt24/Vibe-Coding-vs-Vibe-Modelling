# simulation-run-form Specification

## Purpose
Defines the new-run form of the simulation overview: the Table 3.3 parameters and their defaults, the refusal of invalid input before anything is sent, and the request that starts a run.

## Requirements

### Requirement: New-run form
The simulation overview at `/simulation` SHALL offer a form with every parameter of Table 3.3: name, speed, a full-run option, the six machines, error chance, non-recoverable chance, maximum retries, recovery time, red and blue workpiece counts, package order, random seed and verbose log.

#### Scenario: All parameters
- **WHEN** the simulation overview is opened
- **THEN** the form shows an input for each of the 13 parameters of Table 3.3 (the machine selection counting as one)

### Requirement: Form defaults
The name SHALL default to "Simulation n" with n = number of runs + 1, set when the form is opened and after a run was started. The speed SHALL be chosen only from 1, 2, 5, 10, 20, 50, 100, 200, 500, 1000, 2000, 5000 and 10000, default 1. Further defaults: partial run with no machine selected, error chance 0 %, non-recoverable chance 0 %, maximum retries 2, recovery time 10 s, red 1, blue 1, COLOR_SORTED, seed 0, verbose off.

#### Scenario: Defaults
- **WHEN** the form is opened with 3 runs known
- **THEN** the name is "Simulation 4", the speed 1, no machine is selected, the chances are 0, the retries 2, the recovery 10, red 1, blue 1, the order COLOR_SORTED, the seed 0 and verbose is off

### Requirement: Refusal of invalid input
Before creating a run the UI SHALL refuse a blank name, zero workpieces (red plus blue), an error chance above 100 %, a partial run without machines, and any other value outside Table 3.3 (a non-integer or negative number, a chance below 0 or above 100, a seed outside 0 to 2147483647). It SHALL show a message naming the problem and send nothing.

#### Scenario: Blank name
- **WHEN** the name is blank and Start is pressed
- **THEN** a message about the name is shown and no request is sent

#### Scenario: No workpiece
- **WHEN** red and blue are both 0
- **THEN** a message that at least one workpiece is needed is shown

#### Scenario: Chance above 100
- **WHEN** the error chance is 101
- **THEN** a message naming the error chance is shown

#### Scenario: Partial run without machines
- **WHEN** the full-run option is off and no machine is selected
- **THEN** a message asks to select a machine or choose a full run

### Requirement: Starting a run
Starting SHALL send `POST /api/simulations` with the Table 3.3 names, `allMachines` for the full-run option and `machineKeys` as the selected keys in line order joined by commas (an empty string for a full run). A refusal by the server SHALL be shown with its message.

#### Scenario: Partial run request
- **WHEN** highBay and sortingLine are selected
- **THEN** `machineKeys` is "sortingLine,highBay"
