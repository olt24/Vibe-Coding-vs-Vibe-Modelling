# simulation-configuration Specification

## Purpose
Defines the new-run form of the simulation overview: the parameters of Table 3.3 with their defaults, the checks made before a run is created and the request that is sent.

## Requirements

### Requirement: Form parameters and defaults
The simulation overview SHALL offer a form with every parameter of Table 3.3, initially set to: name "Simulation n" with n = number of runs plus 1 (runs of any status), speed 1, partial mode with no machine selected, error chance 0, non-recoverable share 0, retries 2, recovery time 10 s, 1 red and 1 blue workpiece, order COLOR_SORTED, seed 0 and verbose log off.

#### Scenario: Defaults with no runs
- **WHEN** the user opens the simulation overview and no run exists
- **THEN** the form shows "Simulation 1", speed 1, partial mode, no machine selected, 0 %, 0 %, 2 retries, 10 s, 1 red, 1 blue, COLOR_SORTED, seed 0 and verbose off

#### Scenario: Name counts all runs
- **WHEN** three runs exist, of which one is running and two are failed
- **THEN** the default name is "Simulation 4"

### Requirement: Speed and order choices
The speed SHALL be selectable only from 1, 2, 5, 10, 20, 50, 100, 200, 500, 1000, 2000, 5000 and 10000. The order SHALL be COLOR_SORTED or RANDOM.

#### Scenario: Speed presets only
- **WHEN** the user opens the speed choice
- **THEN** it offers exactly the thirteen presets

### Requirement: Machine selection
In partial mode the form SHALL offer the six machines of the line in line order (sortingLine, vacuumGripper-1, conveyorBelt, vacuumGripper-2, multiProcessing, highBay), shown with their display names so that the two grippers are told apart. In full mode the selection SHALL not be needed.

#### Scenario: Six choices
- **WHEN** partial mode is chosen
- **THEN** six machines are offered in line order and none is selected

### Requirement: Checks before starting
Before sending anything the form SHALL refuse the configuration, show a message that names the problem and create no run when: the name is blank; red and blue workpieces are both 0; the error chance is above 100 %; a partial run has no machine selected; or any other value is outside Table 3.3 (a non-integer or negative number, a share above 100 %, a number above 2147483647).

#### Scenario: Blank name
- **WHEN** the name is blank and the user starts
- **THEN** a message about the name is shown and no request is sent

#### Scenario: No workpiece
- **WHEN** red and blue are both 0
- **THEN** a message about the workpieces is shown and no request is sent

#### Scenario: Error chance above 100
- **WHEN** the error chance is 101
- **THEN** a message about the error chance is shown and no request is sent

#### Scenario: Partial without machines
- **WHEN** partial mode is chosen with no machine selected
- **THEN** a message about the machines is shown and no request is sent

#### Scenario: Other value outside Table 3.3
- **WHEN** the retries are -1 or the seed is 1.5
- **THEN** a message naming that parameter is shown and no request is sent

### Requirement: Start request
Starting a valid configuration SHALL send the Table 3.3 names with percentages as integers and the recovery in seconds. For a partial run `machineKeys` SHALL be the selected keys in line order joined by commas and `allMachines` false; for a full run `allMachines` true and `machineKeys` an empty string. When the backend answers with a problem the form SHALL show its message. After a successful start the form SHALL be reset to the defaults, with the name counting the new run.

#### Scenario: Partial run in line order
- **WHEN** the user selects highBay and then sortingLine and starts
- **THEN** `machineKeys` is "sortingLine,highBay"

#### Scenario: Full run
- **WHEN** the user chooses the full run and starts
- **THEN** `allMachines` is true and `machineKeys` is empty

#### Scenario: Reset after start
- **WHEN** a run was started with the name "Simulation 1"
- **THEN** the form shows "Simulation 2" and the other defaults

### Requirement: Estimated duration
While the user configures a run, the form SHALL show the estimated plant time and the estimated real time, which is the plant time divided by the speed, and update them with each change.

#### Scenario: Full acceptance run
- **WHEN** a full run with 1 red and 1 blue, COLOR_SORTED, no errors and speed 1 is configured
- **THEN** the form shows 89 s plant time and 89 s real time

#### Scenario: Partial run with errors
- **WHEN** multiProcessing alone is selected with 10 red, 10 blue, RANDOM, error chance 10 %, recovery 10 s and speed 100
- **THEN** the form shows 420 s plant time and 4.2 s real time

### Requirement: Estimate formula
The plant estimate SHALL be workpieces x cycle (44,000 ms for a full run, otherwise the largest selected slot cycle); plus 500 ms x swaps if the sorting line takes part (half the workpieces rounded down plus 1 for RANDOM, 2 for COLOR_SORTED with both colours, else 1); plus workpieces x transitions x error chance x recovery time, with 36 transitions for a full run, otherwise those of the chosen slot, the sorting line's on a tie. Colour surcharges are not included.

#### Scenario: Tie between sorting line and conveyor
- **WHEN** both are selected, which have the same cycle
- **THEN** the 4 transitions of the sorting line are used

### Requirement: Long run flag
The form SHALL flag an estimated real time above 10 minutes.

#### Scenario: Boundary
- **WHEN** the estimated real time is exactly 600 s
- **THEN** there is no flag, and any longer estimate is flagged

### Requirement: No estimate for an unusable form
The form SHALL show no estimate while there is no workpiece, no selected machine in a partial run or an invalid number. A blank name does not hide the estimate.

#### Scenario: Nothing to estimate
- **WHEN** partial mode has no machine selected, or both workpiece counts are 0
- **THEN** no estimate is shown
