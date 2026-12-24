# Proposal

## Why

A run's configuration cannot leave the application or come back into it: to repeat a configuration the user has to type it again, and to share one there is nothing to hand over. SRS SIM-8, SIM-9 and AC-12 ask for the configuration of a run as a JSON file named after the run, and for starting a new run from such a file.

## What Changes

- The run details get an **Export** action that downloads the run's configuration as `<simulationName>.json`, holding exactly the 13 keys of SRS Table 3.3, with the run's actual seed, integer percentages, the recovery time in seconds, `allMachines` true for a full run and `machineKeys` as the run was started.
- The simulation overview gets an **Import** action: the user picks a file and a new run starts from it at once. Missing keys take the defaults of SIM-9 (2 retries, 1 red, 1 blue workpiece, COLOR_SORTED; every other key 0, false or empty). A file that is not a JSON object, has an empty name, a speed below 1 or fails the SIM-1 checks starts nothing and shows a message naming the problem.
- Two reusable components for the browser's file access (a download button and an upload button), implemented in TypeScript as the project decided.
- The export text, the file name, the defaults and every check are plain Java helpers on the frontend, tested on the JVM, including an export–import round trip.

Out of scope: schedule export (CSV, step 15), comparison (step 14), a list of recently imported files.

## Capabilities

### New Capabilities

- `simulation-config-files`: exporting a run's configuration as a JSON file and starting a run from such a file.

### Modified Capabilities

None.

## Impact

- Frontend: two components in `gui.common` with TypeScript code, a helper class in `frontend/src/main/java/gui/logic`, changes to `RunDetails` and `SimulationOverview`, tests in `frontend/src/test/java`.
- No model or backend change: an import starts a run with the existing `startSimulation` command.
