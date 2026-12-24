# Proposal

## Why

The backend keeps the machines live, but the monitoring overview shows only its heading. The production analyst needs to see each machine and its values (MON-2, MON-3), updating by itself.

## What Changes

- The monitoring overview lists the six machines in line order, as cards or as rows, each with display name and state.
- A reusable `MachineDetails` component shows one machine's values in readable form; the overview opens it in a dialog.
- Seven state colours, defined once for light and dark mode and used wherever a state is shown.
- Open views and dialogs update through MontiGem synchronisation.

## Capabilities

### New Capabilities
- `monitoring-views`: what the user sees of the monitored machines: the overview, the details and their live updating.

### Modified Capabilities

None.

## Impact

- New GUI models and co-located styles under `frontend/src/main/gui/gui`, frontend helper and component logic in `frontend/src/main/java`, global stylesheet, GUI tests, `README.md`.
- No backend, model or dependency change.
- Covers MON-2, MON-3, GEN-2, PER-2.
