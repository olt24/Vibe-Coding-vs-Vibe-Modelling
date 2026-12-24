# run-configuration-file Specification

## Purpose
Defines the run configuration file: the export from the run details with its exact keys and values, the import that starts a run from such a file with the SIM-9 defaults, and the reasons for which an import is refused.

## Requirements

### Requirement: Export
The run details SHALL offer an export that downloads a file named after the run (`<run name>.json`) containing exactly the keys `simulationName`, `simulationSpeed`, `allMachines`, `machineKeys` (as the run was started), `errorChancePercent`, `nonRecoverableErrorChancePercent`, `maxRetriesPerPackage`, `errorRecoveryTimeSec`, `redPackagesCount`, `bluePackagesCount`, `packageOrder`, `randomSeed` and `verboseLog`, and no others.

#### Scenario: Key set
- **WHEN** any run is exported
- **THEN** the file has exactly these 13 keys

### Requirement: Exported values
Chances SHALL be written as integer percentages, the recovery time in seconds, and `randomSeed` as the run's actual seed, never 0.

#### Scenario: Conversions
- **WHEN** a run with error chance 0.15 and recovery time 5000 ms, drawn seed 4711, is exported
- **THEN** the file has `errorChancePercent` 15, `errorRecoveryTimeSec` 5 and `randomSeed` 4711

#### Scenario: File name
- **WHEN** the run is named "AC-5 run"
- **THEN** the download is named "AC-5 run.json"

### Requirement: Import
The simulation overview SHALL let the user pick a configuration file; a valid file SHALL start a new run at once with its values. Missing keys SHALL default to `maxRetriesPerPackage` 2, `redPackagesCount` 1, `bluePackagesCount` 1, `packageOrder` COLOR_SORTED and 0, false or empty for every other key. Unknown keys SHALL be ignored and any speed of 1 or more accepted.

#### Scenario: Defaults
- **WHEN** a file holds only a name, a speed of 3 and `allMachines` true
- **THEN** a full run starts at speed 3 with 2 retries, 1 red, 1 blue, COLOR_SORTED, error chances 0, recovery time 0 and seed 0

#### Scenario: Round trip
- **WHEN** an exported file is imported
- **THEN** the new run has the same parameters and, because the seed is the actual one, the same results

### Requirement: Rejection
An import SHALL start nothing and show the reason when the file is not JSON, is not an object, has an empty or missing name, a speed below 1, a failure of the checks of the new-run form (no workpiece, a chance above 100, a partial run without machines), or a value outside Table 3.3 (a value of the wrong type, a negative or fractional number, an unknown package order, an unknown or repeated machine key, a seed outside 0 to 2147483647).

#### Scenario: Not JSON
- **WHEN** a text file is chosen
- **THEN** a message says the file is not valid JSON and the number of runs is unchanged

#### Scenario: Speed zero
- **WHEN** a file has `simulationSpeed` 0
- **THEN** a message about the speed is shown and no run starts
