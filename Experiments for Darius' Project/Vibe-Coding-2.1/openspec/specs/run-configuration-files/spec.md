# run-configuration-files Specification

## Purpose

Defines the configuration file of a simulation run: how it is exported, what it holds and how a run is started from one.

## Requirements

### Requirement: Content of the file
`GET /api/simulations/{id}/export` SHALL answer pretty-printed UTF-8 JSON with exactly the keys of Table 3.3: `machineKeys` as started, `randomSeed` the run's actual seed, chances as integer percent and recovery in seconds (SIM-8). An unknown run SHALL be answered with 404.

#### Scenario: AC-12 export
- **WHEN** the AC-6 run is exported
- **THEN** the file holds its name, speed 10, `allMachines` false, `machineKeys` `sortingLine,highBay`, a seed other than 0, chances 0, 2 retries, recovery 10, 2 red, 3 blue, `COLOR_SORTED`, `verboseLog` false and nothing else

### Requirement: Name of the file
The file SHALL be served as an attachment named `<run name>.json`, with each of `\ / : * ? " < > |` and each control character replaced by `_`.

#### Scenario: Unusual name
- **WHEN** a run named `a/b: "ü"?` is exported
- **THEN** the file is named `a_b_ _ü__.json`

### Requirement: Importing starts a run
`POST /api/simulations/import` SHALL read the sent bytes as UTF-8, create a run from them, start it at once and answer 201 with it (SIM-9). Any speed of at least 1 SHALL be accepted and unknown keys ignored (I-9).

#### Scenario: AC-12 import
- **WHEN** the exported AC-6 file is imported
- **THEN** a new run with the same configuration and seed starts and ends with the AC-6 results

#### Scenario: Unlisted speed
- **WHEN** a file with speed 7 is imported
- **THEN** a run with speed 7 starts

### Requirement: Missing keys
A missing key SHALL default to 2 retries, 1 red and 1 blue workpiece and `COLOR_SORTED`; every other key to 0, false or empty, so recovery time 0, seed drawn and a partial run.

#### Scenario: Smallest file
- **WHEN** a file holds only a name, speed 1 and `allMachines` true
- **THEN** the run has recovery time 0, 2 retries, 1 red and 1 blue workpiece, no errors, `COLOR_SORTED` and a drawn seed

### Requirement: Refused files
A file SHALL start nothing and be answered with 400 and its reason when it is not JSON or no object, its name is empty, its speed is missing or below 1, it fails the checks of SIM-1 or has a value outside Table 3.3.

#### Scenario: Each refusal
- **WHEN** such a file is imported
- **THEN** the response names the problem and the number of runs is unchanged

### Requirement: Export from the details
The run details SHALL offer to export the configuration of the shown run.

#### Scenario: Download
- **WHEN** the export is used for a run named `Night shift`
- **THEN** the browser downloads `Night shift.json`

### Requirement: Import from the overview
The simulation overview SHALL let the user pick a file, send its content unchanged and show which run was started or why none was. The same file SHALL be pickable again.

#### Scenario: Round trip
- **WHEN** a downloaded configuration file is picked
- **THEN** a new run appears in the list without a reload

#### Scenario: Bad file
- **WHEN** a file that is not JSON is picked
- **THEN** a message gives the reason and no run is added
