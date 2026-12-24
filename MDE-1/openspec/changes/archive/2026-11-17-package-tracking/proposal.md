# Proposal

## Why

While a run is active, a user can see only counts (step 15). SRS SIM-8 asks for a package tracking view that lists the most recent packages with ID, colour, current machine and progress along the package path, plus packages per colour, average lead time and real throughput, and MON-2 asks the line schematic to draw the packages in the line with a legend that names each package and the machine holding it. The engine of step 12 already knows every package; nothing makes them visible to the user interface yet.

## What Changes

- Model: new persistent class `SimPackage` (`packageId`, `colour`, `machineName`, `progressPercent`, `completed`).
- Backend: the run controller mirrors the engine's packages into `SimPackage` objects with every progress push (about every 250 ms): it creates, updates and deletes so that at most `MAX_PACKETS` (100) remain, the ones with the highest identifiers. All `SimPackage` objects are deleted at the start of a run and at start-up. Progress is transfers ÷ 6 rounded down, 100 % when completed; the machine is the one holding the package, `HighBay01` once completed. The plain class `PackageSnapshot` selects and describes the packages; the singleton sink writes them.
- Frontend: new component `gui.PackageTracking` on the Simulation page, listing the packages (newest first) with the statistics of the singleton (packages per colour, average lead time, real throughput) while a run is active, otherwise the hint "No run active".
- Frontend: `LineSchematic` draws a marker per package in the box of its machine while a run is active and shows a legend beside the schematic naming each package (ID, colour) and its machine; `Monitoring` passes the packages and the run state.

## Capabilities

### New Capabilities
- `package-tracking`: mirroring of the engine's packages into persistent objects (at most 100) and the tracking view with its statistics.

### Modified Capabilities
- `line-schematic`: markers of the packages in the boxes and the legend while a run is active.

## Impact

- `models/Ftdt.umlp` (new class; schema check required, the development database must be deleted because the schema is never migrated).
- Backend: `PackageSnapshot`, `RunSession`, `RunStatusSink`, `SingletonRunStatusSink`, `RunController`, `FtdtServerApplication` (clean-up at start-up).
- Frontend: `PackageTracking`, `LineSchematic`, `Monitoring`, `Simulation` (`.gui`, `.java`, `.scss`).
- Covers SIM-8 and MON-2.
