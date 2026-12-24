# Proposal

## Why

The cards show each machine on its own, but not how the machines hang together, and only a summary of each. This change adds a picture of the line along the package path and a view with every attribute of a machine (PLAN.md step 07).

## What Changes

- Add a schematic of the line to the monitoring view: the six machines and the six transfer edges of SRS Figure 2, with `VacuumGripper01` drawn once, each machine coloured by its state with the state also written, updating live. No packages are drawn for live data.
- Open a machine's details by clicking its card: name, state and every attribute of SRS Table 3.1 for its type with the current value, updating while open.

Out of scope: packages and their legend, overload and overheating values, and simulated twins (step 13). The backend does not change.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `live-monitoring`: adds the requirements for the schematic and for the machine details. The existing requirements stay as they are.

## Impact

- Code: `frontend/` only (new components in the monitoring view), plus browser tests.
- No API or dependency changes; Angular Material's dialog is already part of the stack.
- Covers: MON-2 and MON-3, for live data.
