# Proposal

## Why

The live twins now follow the line, but the UI only shows a bare list of names and states. Users need the monitoring view of SRS 3.2: a card per machine with its values and recent activity, and its full details (PLAN.md step 07).

## What Changes

- A monitoring page replaces the start page and is what the application opens on.
- It shows one card per machine in process order with state, a short attribute summary and a chart of recent activity, and labels the data source "Live".
- Clicking a card opens a dialog with every attribute of SRS Table 3.1 for that machine.
- All of it updates by itself.
- **BREAKING**: the start page `gui/Start` and its twin list are removed.

Not included: the line schematic (step 08) and anything about simulation runs.

## Capabilities

### New Capabilities

- `monitoring`: the monitoring view of the machines, their details and how they update.

### Modified Capabilities

- `application-platform`: the application opens on the monitoring page instead of a start page.
- `live-twins`: the read-only twin list is removed; the monitoring view takes its place.

## Impact

- Frontend: new page `gui/Monitoring` with Java HWC and styles, navigation and routing, removal of `gui/Start`, GUI tests.
- No backend, model or dependency change.
- SRS coverage: MON-1, MON-3, MON-4, PER-2.
