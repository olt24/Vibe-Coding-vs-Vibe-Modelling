# simulation-overview Specification

## Purpose

Defines the simulation overview: the form for a new run with the parameters of SRS Table 3.3, the checks before a run is created, and the list of all runs with its filter and sort order.

## Requirements

### Requirement: The new-run form starts from the defaults
The simulation overview SHALL offer a form with every parameter of SRS Table 3.3, filled with its default: the name `Simulation n` with n the number of runs plus 1, speed 1, mode partial with no machine selected, error chance 0 %, non-recoverable share 0 %, retries 2, recovery time 10 s, 1 red and 1 blue workpiece, order COLOR_SORTED, seed 0 and verbose log off. While the user has not changed the name, it SHALL follow the number of runs.

#### Scenario: The first visit
- **WHEN** the overview is opened and no run exists
- **THEN** the name is `Simulation 1`, the speed 1, the mode partial with no machine selected, and the other parameters hold their defaults

#### Scenario: After a run exists
- **WHEN** two runs exist and the name was not changed
- **THEN** the name is `Simulation 3`

### Requirement: Speed and machine choice
The speed SHALL be chosen only from 1, 2, 5, 10, 20, 50, 100, 200, 500, 1000, 2000, 5000 and 10000. In a partial run the slots SHALL be chosen by their slot key, one choice for each of the six keys in line order (`sortingLine`, `vacuumGripper-1`, `conveyorBelt`, `vacuumGripper-2`, `multiProcessing`, `highBay`); a full run uses all six and needs no choice. The order SHALL be COLOR_SORTED or RANDOM.

#### Scenario: Speed presets
- **WHEN** the speed choices are read
- **THEN** they are exactly the thirteen presets, in ascending order

#### Scenario: Keys of a partial run
- **WHEN** a partial run is started with `highBay` and `sortingLine` chosen
- **THEN** `machineKeys` is sent as `sortingLine,highBay`

### Requirement: A configuration is checked before a run is created
Before a run is created the form SHALL refuse a blank name, no workpiece (0 red and 0 blue), an error chance above 100 % and a partial run without a machine, each with a message that names the problem, and SHALL create nothing. A value that is not a whole number in the range of its field (SRS Table 3.3: percentages 0 to 100, counts, retries, recovery time and workpieces from 0, seed from 0 to 2^31 - 1) SHALL also block the start with a message that names the field.

#### Scenario: A refusal
- **WHEN** the name is blank and Start is pressed
- **THEN** a message says that the name is blank, no command is sent and the number of runs is unchanged

#### Scenario: Several problems
- **WHEN** the error chance is 120 % and no machine is selected in a partial run
- **THEN** both problems are named and nothing is created

#### Scenario: Text in a number field
- **WHEN** the retries field holds `two`
- **THEN** a message names the retries and nothing is created

### Requirement: Starting a run
A configuration without a problem SHALL be sent as a `startSimulation` command with the entered values (percentages and seconds as entered, the order as its name, `allMachines` and the keys), and the messages SHALL be cleared. The new run SHALL appear in the list as running.

#### Scenario: AC-5 configuration
- **WHEN** a full run with 1 red and 1 blue workpiece, COLOR_SORTED, speed 100 is started
- **THEN** it appears in the list as running and becomes finished with 6 machines and 144 Wh without reloading the page

#### Scenario: AC-6 configuration
- **WHEN** a partial run with `highBay` and `sortingLine`, 2 red and 3 blue workpieces at speed 10 is started
- **THEN** it finishes after about 6 s with 120 Wh and 2 machines

### Requirement: The list of runs
The overview SHALL list every run with its `simulationId`, status (running, finished or failed), name, duration in s, number of machines, total consumption in Wh and mode (full or partial). Values SHALL follow the runs while they work, without reloading.

#### Scenario: A run that works
- **WHEN** a run is started
- **THEN** its row shows running, its duration grows and its machines and consumption follow, and at its end the status changes

#### Scenario: Modes
- **WHEN** a full and a partial run exist
- **THEN** their rows read full and partial

### Requirement: Filtering by status
The list SHALL be filterable by status: all runs, or only running, only finished or only failed runs; the default is all.

#### Scenario: Only failed runs
- **WHEN** the filter is failed
- **THEN** only failed runs are listed

### Requirement: Sorting
The list SHALL be sortable by start time, status or name, ascending or descending; the default is start time, newest first. Status orders running, finished, failed, reversed when descending; runs with an equal sort value are ordered newest first. Names are compared without regard to case.

#### Scenario: Default
- **WHEN** the overview is opened
- **THEN** the run started last is first

#### Scenario: By status
- **WHEN** the list is sorted by status ascending
- **THEN** running runs come first, then finished, then failed, each group newest first

#### Scenario: By name descending
- **WHEN** the list is sorted by name descending
- **THEN** the names run from the last to the first in alphabetical order
