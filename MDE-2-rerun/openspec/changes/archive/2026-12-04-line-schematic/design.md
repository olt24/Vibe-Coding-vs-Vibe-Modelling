## Context

`Monitoring.gui` shows six cards fed by the page's lists of live twins. PLAN step 08 fixes the building blocks: component `gui.LineSchematic`, `GemRow`/`GemColumn`/`GemGrid` with instance names, one co-located `.scss` using theme custom properties, three `@guard` variants per box instead of a colour parameter, and six machine states as parameters.

The installed theme (`@umlp/theme` 7.9.0, included through `montigem-theme()`) defines no colour custom properties, although the `montigem-styling` skill lists names such as `--color-success`.

## Goals / Non-Goals

**Goals:** a schematic that matches SRS Figure 2, state colours that follow the live twins, a component that does not care whether the states are live or simulated.

**Non-Goals:** package markers and legend (step 16), switching to simulated twins (step 17), drawing the sorting branches or any physical geometry.

## Decisions

**D1 – One box component, used six times.** `gui.LineMachineBox(String machineName, MachineState state)` holds the three `@guard` variants (`idleBox`, `runningBox`, `overheatedBox`), each showing name and state. Writing the 18 variants out in `LineSchematic.gui` was the alternative; it repeats the same block and invites copy errors. Styling stays in the single `LineSchematic.scss`, which reaches the boxes through `:host ::ng-deep`.

**D2 – Parameters are named after the machines.** `LineSchematic(MachineState sortingLine01State, vacuumGripper02State, conveyorBelt01State, vacuumGripper01State, multiProcessing01State, highBay01State)`, in process order. Passing twin objects was rejected: simulated twins (step 17) are a different class.

**D3 – Layout is a `GemGrid` that follows Figure 2.**

```
 SortingLine01                     HighBay01
       |                               ^
       v                               |
 VacuumGripper02                       |
       |                               |
       v                               |
 ConveyorBelt01  ------------>  VacuumGripper01
                                    |     ^
                                    v     |
                                MultiProcessing01
```

Arrows are plain `GemText` characters in their own grid cells. A chart or network-graph component was rejected: it brings its own layout and colouring and cannot be tested through the bindings.

**D4 – Colours come from custom properties with fallbacks.** The scss defines `--line-idle`, `--line-running` and `--line-overheated` on the host from `--text-muted`, `--color-success` and `--color-error`, each with a hex fallback, which is what the current theme renders. A theme that defines those names recolours the schematic without further change. Fixed hex values alone would ignore PLAN; theme names without fallback would render nothing.

**D5 – The state name is written in each box.** Colour alone is not readable for everyone, and the text makes a wrong colour obvious.

**D6 – States are read through a method with a domain parameter.** One helper per machine (`getHighBay01State(highBays)` and so on) passes the twins of its type to the shared, non-generic `findState`, which returns `stateOf(MachineData)`, following the existing `detailsOf` pattern so that the page observes the twin whose state it passes on. A single `getMachineState(name, …)` is not possible: the GUI generator reports calls of one helper with different literal arguments as unsupported overloading (`0x0001D`). A machine without a twin (data not loaded yet) is `IDLE`. The first version of `findState` was generic (`<T extends MachineData>`); JSweet dropped its loop without any error, so every box stayed grey in the browser while all JVM tests passed.

**D7 – Placement.** Between the header and the cards: it is the overview, the cards are the detail.

## Risks / Trade-offs

- [A state change might not reach the nested component in the browser even though the JVM test passes] → check with the replay in a real browser and compare box colours with the cards.
- [JVM tests do not render child components or CSS] → the test follows the page's bindings into a box and asserts which guard variant applies; the colours themselves are checked in the browser.
- [Removing links before builds] → GUI files are new here; follow the junction precaution of the project context for every Gradle run.

## Open Questions

None.
