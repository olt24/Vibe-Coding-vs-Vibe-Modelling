# simulation-config-files Specification

## Purpose

Lets a user keep the configuration of a run as a file and start a new run from such a file.

## Requirements

### Requirement: Exporting a configuration
The run details SHALL offer to download the configuration of the run as a JSON object with exactly the 13 parameter names of SRS Table 3.3 as keys. The values MUST be those the run was executed with, in the units of that table.

#### Scenario: Units and seed
- **WHEN** a run stored with error chance 0.3, recovery time 7,000 ms and a drawn seed is exported
- **THEN** the file holds errorChancePercent 30, errorRecoveryTimeSec 7 and that seed as randomSeed

#### Scenario: Partial run
- **WHEN** the configuration of a partial run of sortingLine and highBay with 2 red and 3 blue workpieces at speed 10 is exported
- **THEN** the file holds its name, simulationSpeed 10, allMachines false, machineKeys "sortingLine,highBay", its seed, chances 0, maxRetriesPerPackage 2, errorRecoveryTimeSec 10, redPackagesCount 2, bluePackagesCount 3, packageOrder "COLOR_SORTED", verboseLog false and no other key

### Requirement: File name
The file SHALL be named after the run, `<simulationName>.json`, with each of the characters \ / : * ? " < > | replaced by _.

#### Scenario: Name with forbidden characters
- **WHEN** a run named `a/b: "c"?` is exported
- **THEN** the file is named `a_b_ _c__.json`

### Requirement: Importing a configuration
The simulation overview SHALL let the user pick a file and SHALL start a new run from it at once. A missing key, or one that is null, SHALL count as maxRetriesPerPackage 2, redPackagesCount 1, bluePackagesCount 1, packageOrder COLOR_SORTED, and 0, false or empty for every other key. A missing or 0 seed SHALL draw a new one. Any whole speed from 1 SHALL be accepted, and unknown extra keys SHALL be ignored.

#### Scenario: Round trip
- **WHEN** the exported file of a finished run is imported
- **THEN** a new run with the same name, parameters and seed is started

#### Scenario: Minimal file
- **WHEN** a file holding only a name, a speed and allMachines true is imported
- **THEN** a full run starts with 2 retries, 1 red and 1 blue workpiece, COLOR_SORTED, no errors, 0 s recovery time, quiet logging and a drawn seed

#### Scenario: Same file twice
- **WHEN** the user picks the same file a second time
- **THEN** a second run is started

### Requirement: Refusing a file
Import SHALL start nothing and show a message that names the problem for a file that is not a JSON object, has a value of a wrong type or outside its range, has an unknown slot key, has an empty name or a speed below 1, or fails the checks made before a run is created.

#### Scenario: Not JSON
- **WHEN** a text file that is not JSON is picked
- **THEN** a message says that the file is not a JSON object and no run is created

#### Scenario: Missing speed
- **WHEN** a file without simulationSpeed is imported
- **THEN** a message names simulationSpeed and no run is created

#### Scenario: Wrong type
- **WHEN** a file holds "redPackagesCount": "2"
- **THEN** a message names redPackagesCount and no run is created

#### Scenario: Unknown slot key
- **WHEN** a file holds machineKeys "sortingLine,oven"
- **THEN** a message names "oven" and no run is created

#### Scenario: Message cleared
- **WHEN** a usable file is imported after a refused one
- **THEN** the message disappears and the run is started
