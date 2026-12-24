# Design

## Context

`MachineFlow.gui` holds only a heading. `MachineEntry` (monitoring overview and dashboard) is a card button with display name and `StateBadge` that owns a `GemDialog` with `MachineDetails`. `StateBadge` selects one of seven distinctly named instances by `@guard`; the seven colours exist as `--state-*` properties with `light-dark()`. Line machines keep the fixed line positions 0 to 5 (I-14), also when one of them is not configured.

## Goals / Non-Goals

**Goals:**
- The drawing of `PLAN.md` (Machine flow drawing) from MontiGem components only, reusing the entry and dialog that exist.

**Non-Goals:**
- Animation of workpieces, a general graph layout, drawing machines outside the six of the line.
- Changes to model or backend.

## Decisions

**Grid.** `GemGrid` with `GemGridCell`s, nine columns and three rows:

```
 col: 1     2    3     4    5      6    7       8    9
 r1:  SL    -->  VG1   -->  Belt   -->  VG2     -->  HighBay
 r2:                                    v   ^
 r3:                                    MultiP
```

The two connectors between gripper #2 and MultiProcessing sit side by side in one cell, so their directions read separately. The drawing scrolls sideways in a narrow window instead of squeezing the machines.

**Node = existing entry.** A component `FlowNode(machines, linePosition)` shows `MachineEntry(machine, asRow = false)` for the machine at that line position. That gives the clickable `GemButton`, the state name, the dialog and its live content without a second implementation.

**Node colour.** `FlowNode.scss` colours border and background of the entry's button with `:has(.stateX)` on the instance that `StateBadge` selected. The colour is thus chosen by `@guard` branches with distinct instance names, as decided. Alternative rejected: seven guarded copies of the button in the node; a state change would re-create the entry and close its open dialog. The state name stays visible, so colour is not the only carrier.

**Picking machines.** `FlowNode`'s hand-written Java finds the machine at its line position. A missing machine yields a "not configured" text in its cell. The page needs no hand-written Java.

**Connectors.** One named `GemIcon` per connector (`arrow_forward`, `arrow_downward`, `arrow_upward`).

**Fix: sources deleted by a build.** While this step was applied, a start of the UI deleted three just-edited files from `frontend/src/main/gui`. Reproduced with a throwaway file: `setupFrontend` of the MontiGem plugin is incremental with `frontend/build/app` as output, that directory holds the junction `app/hwc`, a source edited since Gradle last looked at it is booked as output of the task at one rerun and removed at the next. `frontend/build.gradle` now removes the link (the link only) before `setupFrontend` and lets `createSymlink` restore it; the same reproduction then keeps the file. Alternative rejected: `doNotTrackState`, because the task needs tracked inputs and fails.

**Notes.** The junction hazard and other project specifics are written into the editable project context of `AGENTS.md` and into `README.md`; `StylesheetsTest` also requires the flow's stylesheets.

## Risks / Trade-offs

- `GemIcon` hands the name to Angular's `fontIcon`; it was unclear whether that draws a ligature. Measured in the browser: it does. The icon element fills its host, so the stylesheet sizes it to keep the arrows level with the machines.
- While `setupFrontend` runs, `app/hwc` is absent for a moment; a UI that is running during a build may report errors until the link is back.
- The icon font is loaded from Google Fonts by the existing `index.html`; offline the arrows would show their names. Accepted, unchanged from the template.
- `:has()` couples the node's colour to `StateBadge`'s instance names. Mitigation: the stylesheet test names all seven.
