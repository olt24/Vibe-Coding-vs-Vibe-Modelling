# Design

## Context

`LiveDataService` (step 07) delivers machines in line order and the statistics (`healthScore` -1 means unknown); `MachineDetailsDialogComponent.open` is reusable; `machine.registrationIndex` is in the API. See proposal.md for scope.

## Goals / Non-Goals

**Goals:** two live views using the existing data and dialog, with their rules in small tested helpers.
**Non-Goals:** backend changes, editing maintenance dates (step 18), animation.

## Decisions

- **Helpers** (`shared`): `health.ts` (`healthBand`, `formatHealth`), `state-colors.ts` (`STATES`, `STATE_COLORS`, `stateColor`, `stateTextColor`). Pure functions, so the SRS rules are plain Karma tests. Bands: unknown below 0, bad below 50, warn below 80, good otherwise.
- **Dashboard**: standalone component; `toSignal` of `machines$` and `stats$`; strip sorted by line order (already so), preview computed by sorting a copy by `registrationIndex` and taking 3. Totals formatted with `toFixed(2)`. The strip entries are buttons that open the dialog; the preview entries are plain items, as MON-1 asks only for state and a link.
- **Flow**: standalone component with a static topology (positions and six edges) and a single SVG (`viewBox 0 0 1100 360`). Edges are `path` elements with an arrowhead marker; the two connections between VacuumGripper #2 and multi-processing are two separate curved paths, so the gripper visibly has two inputs and two outputs. Nodes are `g` elements (`role="button"`, `tabindex="0"`, click and Enter/Space) filled with `stateColor(state)`. A node is drawn when its machine is loaded; edges are always drawn.
- **Colours**: seven distinct hex values; text colour per state for contrast (dark text on light fills).
- **Tests**: Karma for helpers, dashboard and flow (fake socket as in the overview spec); Playwright for both views against the MQTT-off backend; throwaway scripts for the live checks with replay.

## Risks / Trade-offs

- [SVG text can overflow a node] -> 180 px wide nodes, long names fit at 13 px.
- [Playwright cannot change states] -> live behaviour covered by Karma pushes and the live script.
