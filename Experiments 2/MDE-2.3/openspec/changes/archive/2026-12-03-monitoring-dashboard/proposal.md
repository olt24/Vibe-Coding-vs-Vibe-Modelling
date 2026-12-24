# Proposal

## Why

The home dashboard still shows only a heading, although the backend already derives the health score and the CO2 and energy totals. Build step 07 of `PLAN.md` makes it the summary of the line.

## What Changes

- The dashboard shows the health score, distinguishing its bands, and the CO2 and energy totals.
- A strip shows the six machines in line order, marks running ones and opens their details.
- A preview shows the first three machines in registration order and links to the monitoring overview.
- All values update by themselves.
- Fix: the frontend task `setupFrontend` no longer deletes hand-written GUI sources.

## Capabilities

### New Capabilities

- `home-dashboard`: what the home dashboard shows of the line's global metrics and machines.

### Modified Capabilities

None.

## Impact

- Covers SRS requirements MON-1, AC-2 and AC-4.
- Changed: `frontend/build.gradle`, `frontend/src/main/gui/`, `frontend/src/main/java/gui/`, `frontend/config/src/styles.scss`, frontend tests, `README.md`.
- No model or backend change.
