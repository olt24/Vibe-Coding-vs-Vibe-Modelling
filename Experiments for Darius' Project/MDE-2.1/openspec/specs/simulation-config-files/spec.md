# simulation-config-files Specification

## Purpose

Defines how a run's configuration leaves the application as a JSON file and how a run is started from such a file: the keys of the file, the defaults of missing keys and the checks that refuse a file.

## Requirements

### Requirement: Export of a configuration
The run details SHALL offer to export the run's configuration as a JSON file named `<simulationName>.json`, in which each of the characters `\ / : * ? " < > |` of the name is replaced by `_`. The file SHALL be a JSON object with exactly the 13 keys of SRS Table 3.3.

#### Scenario: The keys
- **WHEN** a configuration is exported
- **THEN** the file holds exactly `simulationName`, `simulationSpeed`, `allMachines`, `machineKeys`, `errorChancePercent`, `nonRecoverableErrorChancePercent`, `maxRetriesPerPackage`, `errorRecoveryTimeSec`, `redPackagesCount`, `bluePackagesCount`, `packageOrder`, `randomSeed` and `verboseLog`

#### Scenario: A name with forbidden characters
- **WHEN** the run is named `a/b: c`
- **THEN** the file is named `a_b_ c.json` and the key `simulationName` still holds `a/b: c`

### Requirement: Values of an exported file
The exported values SHALL be those of the run: the seed the run actually used (never 0 for a run that drew one), the chances as whole percentages, the recovery time in whole seconds, `allMachines` true for a full run and false for a partial run, and `machineKeys` as the run was started (empty for a full run), the order as its name. Text values SHALL be escaped so that the file is valid JSON for any name.

#### Scenario: AC-12 export
- **WHEN** the configuration of the AC-6 run (partial `sortingLine` and `highBay`, 2 red, 3 blue, COLOR_SORTED, speed 10, recovery 10 s) is exported
- **THEN** the file holds its name, `simulationSpeed` 10, `allMachines` false, `machineKeys` `sortingLine,highBay`, the run's seed, `errorChancePercent` 0, `nonRecoverableErrorChancePercent` 0, `maxRetriesPerPackage` 2, `errorRecoveryTimeSec` 10, `redPackagesCount` 2, `bluePackagesCount` 3, `packageOrder` `COLOR_SORTED` and `verboseLog` false

#### Scenario: A drawn seed
- **WHEN** a run that started with seed 0 is exported
- **THEN** `randomSeed` holds the seed the run drew, not 0

#### Scenario: A quote in the name
- **WHEN** a run is named `say "hi"`
- **THEN** the exported text is valid JSON and reading it gives the name back

### Requirement: Import of a configuration
The simulation overview SHALL let the user pick a file and start a new run from it at once, with the values of the file, without a further step; the run appears in the list like any other.

#### Scenario: AC-12 import
- **WHEN** the file exported from the AC-6 run is picked
- **THEN** a new run starts that ends with the AC-6 results: 2 machines and 120 Wh

#### Scenario: A round trip
- **WHEN** a run's configuration is exported and the file is imported
- **THEN** the new run has the same name, speed, mode, machine keys, chances, retries, recovery time, workpieces, order, seed and verbose setting

### Requirement: Defaults of missing keys
A key that is missing from an imported file, or `null`, SHALL take its default: `maxRetriesPerPackage` 2, `redPackagesCount` 1, `bluePackagesCount` 1 and `packageOrder` `COLOR_SORTED`; every other key 0, false or empty. A missing name or speed therefore refuses the file. Keys that are not among the 13 SHALL be ignored.

#### Scenario: Only the required keys
- **WHEN** a file holds only a name and a speed of 100
- **THEN** a partial run with no machine is refused, and with `allMachines` true a full run starts with 2 retries, 1 red and 1 blue workpiece, COLOR_SORTED, seed 0 (a new one is drawn), no errors and recovery time 0

#### Scenario: Extra keys
- **WHEN** a file holds a key that is not one of the 13
- **THEN** it is ignored

### Requirement: Files that start nothing
A file SHALL start no run, and a message that names the problem SHALL be shown, when its text is not a JSON object, its name is empty, its speed is below 1, or its values fail the checks of the new-run form (SIM-1). A speed that is not one of the form's presets SHALL be accepted.

#### Scenario: Not JSON
- **WHEN** a text file that is not JSON is picked
- **THEN** no run is created and a message says the file is not a JSON object

#### Scenario: A JSON value that is not an object
- **WHEN** a file holds `[1, 2]` or `"text"`
- **THEN** no run is created and a message says the file is not a JSON object

#### Scenario: Refused values (the checks of the form)
- **WHEN** a file has an empty name, a speed of 0, an error chance of 120, no workpiece or the machine key `nowhere`
- **THEN** no run is created and the message names that problem

#### Scenario: A wrong type
- **WHEN** a file holds `"errorChancePercent": "ten"`
- **THEN** no run is created and the message names the error chance

#### Scenario: A speed outside the presets
- **WHEN** a file holds `simulationSpeed` 3
- **THEN** a run starts at speed 3

#### Scenario: Further refusals
- **WHEN** a file has a speed that is not a whole number, a non-recoverable share or retries or recovery time or seed that is not a whole number in its range, an order other than `COLOR_SORTED` or `RANDOM`, a partial run without a machine, or an `allMachines` that is not true or false
- **THEN** no run is created and the message names that problem
