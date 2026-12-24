# Proposal

## Why

While a run is active users must be able to follow the packages through the line (SRS SIM-8) and see them in the schematic (MON-2). The engine knows every package, but the UI only receives synchronised domain objects, so the packages have to be mirrored into such objects, bounded so that very long runs stay light.

## What Changes

- `models/Ftdt.umlp` gets `class SimPackage {long packageId; Colour colour; String machineName; int progressPercent; boolean completed;}`.
- A new plain-Java mirror, driven by run control every 250 ms, creates, updates and deletes `SimPackage` objects so that at most `MAX_PACKETS` (100) exist, always the packages with the highest IDs. Progress is the number of transfers ÷ 6 rounded (100 % when completed); the machine is the one holding the package, or `HighBay01` once completed. Only changed attributes are written. All `SimPackage` objects are deleted when a run starts and when the backend starts.
- New page `PackageTracking` (navigation entry "Packages") shown while a run is active: the last 100 packages with ID, colour, current machine and progress, plus packages per colour, average lead time and real throughput from the run status; otherwise the hint "No run active".
- `LineSchematic` draws a marker for each package in the line inside the box of its machine, in the package's colour, and a legend beside the schematic names each package (ID, colour) and the machine holding it, while a run is active; `Monitoring` passes the packages.
- Out of scope: simulated twins (step 17), result pages (step 18 and later).

## Capabilities

### New Capabilities
- `package-tracking`: the mirrored packages of an active run, the tracking page, and the package markers and legend in the schematic.

### Modified Capabilities

(none)

## Impact

- Model change (new class): the generated backend and frontend code and the schema change; the 63-byte schema check is re-run; the development database file is recreated.
- Backend: new `PackageMirror` and its production implementation, a small engine accessor, run control calls the mirror; tests.
- Frontend: new page and helper, changes to `LineSchematic`, `MachineBox`, `Monitoring` and `NavContainer`; tests.
- Covers SIM-8, MON-2.
