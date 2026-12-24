## Why

While a run is active a user sees only counts. SRS SIM-8 asks for a view that follows the individual packages, and MON-2 for drawing them in the schematic of the line.

## What Changes

- The domain model gains `SimPackage`; the run mirrors the most recent `MAX_PACKETS` packages of its simulation into such objects.
- A new page "Packages" lists them with ID, colour, current machine and progress, with packages per colour, average lead time and real throughput; without an active run it says so.
- While a run is active, the schematic on the monitoring page marks each package in the box of its machine and shows a legend beside it.
- Out of scope: showing the simulated machine states instead of the live ones (step 17).

## Capabilities

### New Capabilities

- `package-tracking`: which packages of the active run can be followed, and how.

### Modified Capabilities

- `monitoring`: the line schematic shows the packages of an active run with a legend.

## Impact

- `models/Ftdt.umlp`: one class. The schema changes, so a local database in `backend/data/` has to be set aside.
- Backend: a mirror of the engine's packages, driven by the run controller; clean-up at start-up.
- Frontend: new page and navigation entry, `Monitoring`, `LineSchematic` and `LineMachineBox`; GUI tests.
