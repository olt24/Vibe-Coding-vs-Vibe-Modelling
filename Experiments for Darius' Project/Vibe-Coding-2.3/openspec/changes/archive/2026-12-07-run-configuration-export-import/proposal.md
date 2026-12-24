# Proposal

## Why

A run's configuration cannot be saved or reused outside the application. SIM-8 and SIM-9 ask for exporting a run's configuration as a JSON file and starting a new run from such a file.

## What Changes

- New `GET /api/simulations/{id}/export`: a downloadable `<run name>.json` with exactly the thirteen keys of Table 3.3.
- New `POST /api/simulations/import`: takes the file's content, applies the SIM-9 defaults and checks, and starts a new run at once, or answers 400 with the reason and starts nothing.
- The run details offer Export; the simulation overview offers Import with a file picker and shows why a file was rejected.

## Capabilities

### New Capabilities
- `run-configuration-files`: the format of an exported run configuration, and starting runs from such files.

### Modified Capabilities
<!-- none: the existing start request keeps its own defaults -->

## Impact

- Backend: `simulation/run` (controller, service, request parser).
- Frontend: `core/live-data.service.ts`, the run details dialog, the simulation overview.
- Tests (JUnit, Karma, Playwright) and README. No database change, no new dependency.
