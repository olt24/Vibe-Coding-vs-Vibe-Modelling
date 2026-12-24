# Proposal

## Why

The cards show each machine on its own and only a short summary of it. A production analyst cannot see how the machines are arranged along the package path, nor read every value of one machine. PLAN.md step 07 adds both for the live twins. Covers the live parts of SRS MON-2 and MON-3.

## What Changes

- The monitoring view shows a schematic of the line: the six machines connected along the package path as in SRS Figure 2, `VacuumGripper01` drawn once, each coloured by its state and with the state written as text. It updates by itself.
- Clicking a machine card opens a dialog with the machine's name, state and every Table 3.1 attribute of its type with its current value. The dialog updates while open and can be opened with the keyboard.
- An open dialog says when its values may be out of date because the connection is lost.
- Fix found while checking this step: after a window resize, activity charts of step 06 could lose their height and be covered by the next row of cards.

Not included: packages and their legend in the schematic, overload and overheating counter in the details, and simulated twins (all step 13). No backend change: the pushed twins already carry every value.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `monitoring-view`: gains the schematic and the machine details; the lost-connection requirement also covers an open details dialog.

## Impact

- Frontend only: a schematic component, a details dialog, and a way to open it from the card. Uses Angular Material's dialog, so no new dependency.
- Tests: new Karma tests and browser tests.
- Documentation: `README.md`.
