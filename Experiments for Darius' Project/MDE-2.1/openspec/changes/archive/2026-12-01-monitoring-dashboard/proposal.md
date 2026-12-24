# Proposal

## Why

The home view only shows a heading. DTPS already keeps the line's health score and its CO2 and energy totals, but no view shows them (SRS MON-1), so there is no place to see at a glance how the line is doing.

## What Changes

- The home dashboard shows the health score as a percentage, or N/A while it is unknown, and tells the bands 80 and above, 50 to 79 and below 50 apart.
- It shows the CO2 total in g and the energy total in kWh with two decimals.
- It shows a strip of the machines in line order with name and state, marks running machines as active, and opens the machine details dialog for a selected machine.
- It shows a preview of the first three machines in registration order with their state, and a link to the monitoring overview.
- Everything updates by itself.
- The two-decimal formatting also handles large numbers: as it is, it would show a wrong CO2 total after about a day and a half of a looping replay.

## Capabilities

### New Capabilities

- `monitoring-dashboard`: the home dashboard with the line's health score and totals, the machine strip with its details dialog, the preview list, and that they stay current.

### Modified Capabilities

None. The requirements of `monitoring-views` stay as they are; its details dialog and state colours are reused.

## Impact

- Frontend only: `gui.dashboard.Dashboard` with hand-written logic and styles, new plain logic in `gui/logic`, a fix in its number formatting, health band colours in `styles.scss`.
- The machine details component and the state badge of step 06 are reused unchanged; the overview shares the new "machine of the dialog" logic.
- Shared styles: the look of "a whole entry is a button" moves from the overview's style file to `styles.scss`, and no view's content can squeeze the navigation any more (found on a narrow window).
- Build safety, found while applying: `frontend/build.gradle` restores GUI sources that a build deletes (see design.md).
- No change to the model or the backend.
