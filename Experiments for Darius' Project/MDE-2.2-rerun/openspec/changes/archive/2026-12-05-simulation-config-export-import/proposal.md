# Proposal

## Why

A run's configuration cannot leave DTPS or come back: to repeat a run elsewhere or after a restart of the backend the user has to type it again.

## What Changes

- A run's details export its configuration as a JSON file named after the run.
- The simulation overview imports such a file and starts a run from it at once, or says why the file starts nothing.
- Two small components for downloading and picking a file, written in TypeScript because MontiGem has none.

## Capabilities

### New Capabilities
- `simulation-config-files`: the content of an exported configuration and how an imported file becomes a run.

### Modified Capabilities

## Impact

- Frontend GUI, hand-written Java and the first hand-written TypeScript under `frontend/src/main/`; frontend tests.
- No change to the model or the backend.
