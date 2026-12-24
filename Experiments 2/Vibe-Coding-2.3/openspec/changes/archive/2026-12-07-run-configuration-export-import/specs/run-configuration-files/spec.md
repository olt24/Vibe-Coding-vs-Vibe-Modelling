# run-configuration-files Specification

## Purpose
Defines the file that holds a run configuration, how it is exported from a run and how a new run is started from such a file.

## ADDED Requirements

### Requirement: Exported keys
`GET /api/simulations/{id}/export` SHALL answer pretty-printed UTF-8 JSON with exactly the keys `simulationName`, `simulationSpeed`, `allMachines`, `machineKeys`, `errorChancePercent`, `nonRecoverableErrorChancePercent`, `maxRetriesPerPackage`, `errorRecoveryTimeSec`, `redPackagesCount`, `bluePackagesCount`, `packageOrder`, `randomSeed` and `verboseLog`. An unknown run SHALL answer 404.

#### Scenario: Acceptance export
- **WHEN** the partial run of sortingLine and highBay with 2 red, 3 blue and speed 10 is exported
- **THEN** the file holds its name, speed 10, `allMachines` false, `machineKeys` "sortingLine,highBay", chances 0, 2 retries, recovery 10, counts 2 and 3, "COLOR_SORTED" and `verboseLog` false

### Requirement: Exported values
The values SHALL be those of the run: `machineKeys` as started, chances as integer percentages, the recovery time in seconds and `randomSeed` the seed the run used, never 0.

#### Scenario: Drawn seed
- **WHEN** a run started with seed 0 is exported
- **THEN** `randomSeed` is the seed that was drawn for it

### Requirement: File name
The export SHALL be offered as a download named `<run name>.json`, with each of `\ / : * ? " < > |` and each control character replaced by `_`.

#### Scenario: Special characters
- **WHEN** a run named `a/b: "c"` is exported
- **THEN** the file name is `a_b_ _c_.json`

### Requirement: Import starts a run
`POST /api/simulations/import` with the content of a configuration file SHALL start a new run at once and answer 201 with it. Any integer speed of at least 1 SHALL be accepted and unknown keys SHALL be ignored. A seed of 0 SHALL draw a new one.

#### Scenario: Re-import
- **WHEN** an exported file is imported
- **THEN** a new run with the same name, parameters and seed starts and reaches the same results

#### Scenario: Speed outside the form presets
- **WHEN** a file has speed 3 and an unknown key
- **THEN** a run with speed 3 starts

### Requirement: Import defaults
A key missing from a file SHALL default to 2 for `maxRetriesPerPackage`, 1 for each workpiece count, "COLOR_SORTED" for `packageOrder`, and 0, false or empty for every other key.

#### Scenario: Minimal file
- **WHEN** a file holds only `simulationName`, `simulationSpeed` 5 and `allMachines` true
- **THEN** the run has 2 retries, 1 red, 1 blue, COLOR_SORTED, chances 0, recovery 0 and verbose off

#### Scenario: Missing speed
- **WHEN** a file has no `simulationSpeed`
- **THEN** it is rejected because the speed is below 1

### Requirement: Rejected files
A file SHALL be rejected with 400 and `{"message": ...}` naming the problem, and start nothing, when it is not JSON or not a single object, its name is empty, its speed is below 1, it has no workpiece, an error chance above 100 or a partial run without machines, or any value is outside Table 3.3, including null.

#### Scenario: Not an object
- **WHEN** the content is `hello`, `[1]`, empty or an object followed by other text
- **THEN** the answer is 400 and the number of runs is unchanged

#### Scenario: Bad value
- **WHEN** a file has a negative or fractional number, a wrong type, null, an unknown order or an unknown or repeated slot key
- **THEN** the answer is 400 naming it and the number of runs is unchanged

### Requirement: Export and import in the UI
The run details SHALL offer Export, which downloads the file. The simulation overview SHALL offer Import with a file picker; the picked file's content is sent unchanged. A started run appears in the list; a rejection is shown with its reason. The same file SHALL be pickable again.

#### Scenario: Export and import
- **WHEN** the user exports a run and then imports the downloaded file
- **THEN** a second run of the same name appears in the list

#### Scenario: Rejected file
- **WHEN** the user picks a file that is not JSON
- **THEN** a message with the reason is shown and no run is added
