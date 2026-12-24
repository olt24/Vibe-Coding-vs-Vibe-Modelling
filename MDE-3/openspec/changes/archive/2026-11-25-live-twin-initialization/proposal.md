# Proposal

## Why

The domain model of step 01 defines the twin types, but no twin instances exist. Every later capability (ingestion, live sync, monitoring) needs exactly one live twin per machine of SRS Table 1.2, with the Table 3.1 initial values, available after every backend start. Without a fixed, idempotent initialisation, restarts would duplicate or lose twins (DAT-1).

## What Changes

- After every backend start exactly six live twins exist, one per machine in process order, with `machineName` set, `state` IDLE and all Table 3.1 initial values (via the model defaults).
- Initialisation is idempotent: existing twins are kept, missing ones are created, duplicates by `machineName` are deleted.
- New pure helper `ftdt.ingest.MachineCatalog`: machine name → machine type, process order, and the allowed signal names per type from Table 3.1 (used by later steps).
- The `Start` page shows a read-only list of the six twins (machine name, state, timestamp).
- Resuming twin values from snapshots is **not** part of this change (step 06).

## Capabilities

### New Capabilities
- `live-twin-registry`: the guarantee that exactly one live twin per machine exists with Table 3.1 initial values after every start, and the machine catalog (names, types, process order, signals) that identifies them.

### Modified Capabilities

(none)

## Impact

- Backend: `FtdtServerApplication.initEntities()`, new classes in `ftdt.ingest`, new backend tests using the generated `FtdtMockTestSetup`.
- Frontend: `Start.gui` (read-only twin list) and, if needed, a small `Start` HWC class.
- No model change, so no schema change; the standing schema check is re-run only as a sanity check.
- Out of scope: MQTT, message processing, snapshots, activity samples.
