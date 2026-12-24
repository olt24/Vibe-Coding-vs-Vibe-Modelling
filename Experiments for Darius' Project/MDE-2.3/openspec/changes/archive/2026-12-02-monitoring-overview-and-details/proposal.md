# Proposal

## Why

The monitored machines follow the line, but the UI shows only headings. Build step 06 of `PLAN.md` makes the machines visible: an overview of all six and their details, updating by themselves.

## What Changes

- The monitoring overview lists the six machines in line order, as a grid of cards or a list of rows, each with display name and state.
- Selecting a machine opens a dialog with its details in readable form.
- A reusable machine details component and state badge, with one colour per state, for this and later views.
- Open views and the open dialog follow changes without reload.

## Capabilities

### New Capabilities

- `monitoring-views`: what the UI shows of the monitored machines, how it presents their values and that it follows changes by itself.

### Modified Capabilities

None. `application-shell` keeps its requirements.

## Impact

- Covers SRS requirements MON-2, MON-3, GEN-2 and PER-2.
- Changed: `frontend/src/main/gui/`, new `frontend/src/main/java/gui/`, `frontend/config/src/styles.scss`, frontend tests, `README.md`.
- No model or backend change expected.
