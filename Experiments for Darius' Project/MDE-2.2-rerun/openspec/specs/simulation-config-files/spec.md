# simulation-config-files Specification

## Purpose
Defines the file in which the configuration of a simulation run is exported and how such a file, or any other, is imported to start a run.

## Requirements

### Requirement: Export of a run's configuration
A run's details SHALL offer its configuration as a download named `<simulationName>.json`, with each of `\ / : * ? " < > |` in the name replaced by `_`.

#### Scenario: Awkward name
- **WHEN** the run is named `a/b: "c"?`
- **THEN** the file is named `a_b_ _c__.json` and holds the name unchanged

### Requirement: Content of the exported file
The file SHALL hold exactly the 13 keys of Table 3.3: the seed the run used, chances as integer percentages, the recovery time in seconds, `allMachines` true for a full run and `machineKeys` as started.

#### Scenario: Partial run
- **WHEN** the user exports the run of sortingLine and highBay with 2 red and 3 blue workpieces at speed 10
- **THEN** the file holds its name, speed 10, `allMachines` false, `machineKeys` `sortingLine,highBay`, a seed other than 0, chances 0, retries 2, recovery 10, red 2, blue 3, `COLOR_SORTED` and `verboseLog` false

### Requirement: Import starts a run
The simulation overview SHALL let the user pick a file and, if it describes a run, start that run at once. Any integer speed of 1 or more SHALL be accepted. Missing keys and keys with `null` SHALL default to 2 retries, 1 red and 1 blue workpiece and `COLOR_SORTED`, every other one to 0, false or empty; a missing or 0 seed SHALL draw a new one. Unknown extra keys SHALL be ignored.

#### Scenario: Round trip
- **WHEN** an exported file of a finished run is imported
- **THEN** a run with the same name, configuration and seed starts and ends with the same results

#### Scenario: Only the required keys
- **WHEN** a file holds only a name, speed 100 and `allMachines` true
- **THEN** a full run starts with 2 retries, recovery 0, 1 red and 1 blue workpiece, `COLOR_SORTED`, chances 0 and a drawn seed

### Requirement: Files that start nothing
Importing SHALL start nothing and show a message naming the problem for a file that is not a JSON object, has a blank name, a speed below 1, no workpiece, a chance above 100 %, a partial run without machines, a value of the wrong JSON type, a number that is not whole or lies outside the range of Table 3.3, an unknown package order or an unknown slot key.

#### Scenario: Not JSON
- **WHEN** the user picks a text file that is not JSON
- **THEN** a message says so and no run is created

#### Scenario: Missing speed
- **WHEN** a file lacks `simulationSpeed`
- **THEN** a message names the speed and no run is created
