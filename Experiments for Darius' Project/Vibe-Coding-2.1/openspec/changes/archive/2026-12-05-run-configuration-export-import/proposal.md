# Proposal

## Why

A run's configuration cannot be kept or shared: to repeat it elsewhere or after a restart of the backend, every value has to be typed in again.

## What Changes

- `GET /api/simulations/{id}/export` downloads a run's configuration as `<run name>.json` with exactly the keys of Table 3.3.
- `POST /api/simulations/import` takes the text of such a file, checks it and starts a new run at once.
- The run details offer the export; the simulation overview lets the user pick a file to import and shows why one was refused.
- `README.md` documents both.

## Capabilities

### New Capabilities
- `run-configuration-files`: the configuration file of a run, its export and its import.

### Modified Capabilities

None. Runs, the overview and the details keep their behaviour.

## Impact

- Backend: two endpoints in `simulation/`; the request reader gains the defaults of a file.
- Frontend: an export action in the details, an import control in the overview, browser tests.
- Covers SRS SIM-8, SIM-9 and AC-12.
