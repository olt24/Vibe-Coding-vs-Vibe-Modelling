# Proposal

## Why

The twin model exists but the database holds no twins. Message processing, persistence and monitoring all need exactly one live twin per machine to work on, and a shared definition of which machines and signals exist (PLAN.md step 02).

## What Changes

- On every backend start the system ensures exactly six live twins, one per machine of SRS Table 1.2, created in process order with the initial values of Table 3.1. Existing twins are kept; surplus twins are removed.
- A shared catalog states, for each machine, its type, its position in process order and the signal names Table 3.1 allows for that type.
- The start page lists the six live twins read-only with machine name, state and timestamp.

Not included: processing signals (step 03) and resuming twin values from snapshots (step 06).

## Capabilities

### New Capabilities

- `machine-catalog`: the six machines of the line, their types, process order and accepted signal names.
- `live-twins`: existence, initial values and visibility of the six live twins.

### Modified Capabilities

None. The start page requirement of `application-platform` still holds; the list is added below the existing text.

## Impact

- Backend: `ftdt.FtdtServerApplication`, new `ftdt.ingest.MachineCatalog`, backend tests and a test-only `database.properties`.
- Frontend: `gui/Start.gui`, new HWC `gui/Start.java`, GUI test.
- No model change, no new dependencies.
- SRS coverage: DAT-1.
