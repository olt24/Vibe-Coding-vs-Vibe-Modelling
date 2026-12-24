# Proposal

## Why

The monitoring view shows six separate cards. It does not show how the machines are connected along the package path (MON-2), and a card only summarises its machine, so some attributes of SRS Table 3.1 cannot be read anywhere (MON-3).

## What Changes

- The monitoring view gets a schematic of the line: the six machines and the six transfer edges of the SRS package path, `VacuumGripper01` drawn once. Each machine is coloured by its state, with the state also written as text, and follows the live twins. No packages are drawn.
- Clicking a machine card opens a details dialog with the machine name, its state and every attribute of Table 3.1 for its type with the current value, including false, 0 and "none". The dialog updates while it is open.
- While the connection to the backend is lost, the schematic and an open dialog are marked as possibly outdated, like the cards.
- The parts of MON-2 and MON-3 that apply only during a run (packages and legend, overload and overheating counter) are not part of this change.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `monitoring-view`: adds the line schematic and the machine details; the connection status now also covers both.

## Impact

- Frontend only: `frontend/src/app/monitoring/` gets a schematic and a details dialog; the machine card becomes clickable and usable by keyboard.
- Uses the Angular Material dialog, which is already a dependency. No new libraries.
- No change to the backend, to `/ws` or to stored data.
- Browser test in `src/testApp/` and the README are extended.
