# Proposal

## Why

The live twins are the current record of each machine. Every later capability (message processing, synchronisation to the UI, snapshots, monitoring) assumes that exactly one live twin per machine exists from the first moment the backend runs. Nothing creates them yet, and the application has no visible output.

## What Changes

- After every backend start exactly six live twins exist, one per machine of SRS Table 1.2 in process order, with the Table 3.1 initial values and `machineName` set. Starting again keeps the existing twins (no duplicates) and removes duplicates by `machineName`.
- A pure helper `ftdt.ingest.MachineCatalog` maps a machine name to its machine type, gives the machines in process order and the allowed signal names per type (Table 3.1) for later steps.
- The `Start` page shows a read-only list of the six twins (machine name, state, timestamp).

## Capabilities

### New Capabilities
- `live-twins`: existence, initial values and uniqueness of the six live twins, the machine catalog they are derived from, and their read-only display on the start page.

### Modified Capabilities

None. (The Purpose text of the two step-01 main specs is completed in passing; no requirement changes.)

## Impact

- `backend/src/main/java/ftdt`: `FtdtServerApplication.initEntities()`, new `ftdt.service.LiveTwinInitializer`, new `ftdt.ingest.MachineCatalog`.
- `backend/src/test/java/ftdt`: tests for the initializer and the catalog.
- `frontend/src/main/gui/gui/Start.gui` (+ HWC if a helper is needed).
- No model change, so no schema change.
