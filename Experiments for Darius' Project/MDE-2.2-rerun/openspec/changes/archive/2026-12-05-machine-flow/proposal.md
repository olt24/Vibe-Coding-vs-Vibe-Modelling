# Proposal

## Why

The machine flow view (SRS 1.3, MON-4) is still an empty page with only a heading. Operators need to see how a workpiece moves through the line and which machine is in which state.

## What Changes

- The machine flow view draws the six machines of the line as a connected flow with six directed connectors; VacuumGripper #2 appears once with two inputs and two outputs.
- Each machine is coloured by its state, one colour per state value, in light and dark mode, and follows state changes without reload.
- Selecting a machine opens its details dialog.
- A line machine that the configuration does not list keeps its place in the drawing and reads as not configured.
- Fix: a build step could delete GUI sources through a link in `frontend/build/app` (it happened once before and again during this step). The frontend build now prevents it; the project notes explain it and the stylesheet test covers the new stylesheets.

## Capabilities

### New Capabilities
- `machine-flow`: the drawing of the production line, its connectors, the colouring by state and the selection of a machine.

### Modified Capabilities

## Impact

- Frontend GUI and its hand-written Java under `frontend/src/main/`; frontend tests; `frontend/build.gradle`.
- `README.md` and the editable project context of `AGENTS.md`.
- No change to the domain model, the backend or any API.
