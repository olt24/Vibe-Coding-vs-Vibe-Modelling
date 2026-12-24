# Design

## Context

`MachineFlow` is an empty page inside `NavContainer`. The dialog with `MachineDetails`, the helper
`MachineFormat` and one colour variable per state in `styles.scss` exist from earlier steps. A component
carries one CSS class, its instance name.

## Goals / Non-Goals

**Goals:**
- The drawing of MON-4 built from MontiGem components, readable at a window width of 1280 pixels.

**Non-Goals:**
- A switch between light and dark mode.
- A drawing generated from the configuration, or machines outside SRS Table 1.2.

## Decisions

### Grid
`GemGrid` with nine columns and three rows, each element placed by a `GemGridCell`:

```
[Sorting] -> [Gripper 1] -> [Belt] -> [Gripper 2] -> [HighBay]
                                        |   ^
                                        v   |
                                    [MultiProcessing]
```

The six connectors are `GemIcon` arrows: four to the right in row 1, one down and one up side by side in
row 2 below gripper #2.

### Which machine goes where
By the machine ID, the last segment of the topic, not by `lineIndex`: the line index is a rank among the
configured machines and shifts when a machine of Table 1.2 is missing. The IDs are constants of a new
helper `FlowLayout`; a missing machine leaves its cell empty, and further configured machines are not
drawn. The page has one helper per position, each returning a list of none or one to iterate over.

### Node
A node is a `GemButton` of the page whose content is a new component `FlowNode(name, state)`. `FlowNode`
has one guard per state with its own instance name, which the stylesheet fills with the variable of that
state. The text is set in the page's background colour (`Canvas`), which is the contrast to the fill in
both modes. The name of the state stays on the node, so that colour is not the only information.

### Light and dark mode
The state variables already carry both values with `light-dark()`. The MontiGem theme of this version
declares no `color-scheme`, so the application renders light unless something sets the scheme. This change
does not add a switch; the dark values are checked in the running UI by setting the scheme.

### Details
As on the overview: page variables `detailsOpen` and `selectedId`, one `GemDialog` with `MachineDetails`.

## Risks / Trade-offs

- `GemIcon` draws the arrows with the Material Icons font that `index.html` loads from Google Fonts. Without
  internet access the icon names appear as words instead. They still tell the direction.
- The layout is fixed. A narrower window scrolls the grid sideways.
