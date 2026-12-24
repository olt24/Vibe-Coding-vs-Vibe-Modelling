## Why

A run's configuration cannot be kept or passed on, and a configuration cannot be brought back without retyping it (SRS SIM-8, SIM-9). Separately, the workpiece counts have no upper limit although the engine builds each slot's batch in memory, so a very large count can exhaust the backend's memory.

## What Changes

- The run details offer an export that downloads `<simulationName>.json` with exactly the 13 keys of SRS Table 3.3.
- The simulation overview offers an import that picks a file and starts a run from it at once; missing keys take the stated defaults, and an unusable file starts nothing and shows a message.
- **BREAKING** (decision taken for this project): red and blue workpiece counts are limited to 100,000 each, in the form, in the import and in the start action. SRS Table 3.3 states no maximum.

## Capabilities

### New Capabilities

- `simulation-config-files`: exporting the configuration of a run to a file and starting a run from such a file.

### Modified Capabilities

- `simulation-runs`: the start action refuses more than 100,000 workpieces of a colour.
- `simulation-overview`: the form's range for the workpiece counts ends at 100,000.

## Impact

- New components `gui.common.FileDownloadButton` and `FileUploadButton` (GUI model with hand-written TypeScript), new plain Java in `gui/logic`, changes to the run details and the simulation overview.
- `dtps.runs.RunRequest` and the constants classes gain the limit.
- `PLAN.md` gets an interpretation recording the limit.
- No change to the domain model.
