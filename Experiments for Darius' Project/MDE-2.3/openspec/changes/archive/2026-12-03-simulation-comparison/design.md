## Context

Runs, slots and results are domain data (`simulation-runs`) that change while a run executes. `gui.logic.RunList` and `RunDetailsFormat` already read out status, mode, slot keys and line order. A view method re-evaluates when a domain object changes that it receives or walks over in the component class; plain helpers register nothing, and the reactive functions pass on from one component method to another that takes a domain object.

## Goals / Non-Goals

**Goals:** the comparison view with totals and machine results.

**Non-Goals:** charts, more than two runs, any backend or model change.

## Decisions

### Page, side and machine
`SimulationComparison(List<Simulation> simulations, ?String leftRun, ?String rightRun)` holds the two choices as the identifiers of the runs. Each side is a `ComparisonSide(Simulation run)` that owns its "expanded" flag; each machine in it a `MachineResult(SimMachine slot)`.

### Choosing
A `GemDropdownInput` per side lists all runs, newest first, as "name (ID n)", with the identifier as value. The dropdowns have a fixed width, because MontiGem draws a mark beyond their right edge, which made the page scroll sideways at full width (seen in the browser).

### Values as labelled lines
Totals and machine results are lines of label and value, produced by plain helpers in `gui.logic.RunComparison`, so that two sides fit next to each other and the helpers are tested on the JVM.

### Following changes
The side collects the results of its slots in a component method, where the transpiled code registers every slot and result it reads, so that a change of any of them re-evaluates the values. This is checked in the browser, as is the live update.

### Aggregates and rounding
Average throughput is the mean of the stored throughputs, rounded half up to one decimal only for display; without a result it reads "-". Downtime is the sum of the milliseconds, shown in whole seconds, rounded down.

## Risks / Trade-offs

- [Browser reactivity differs from SimulatedGUI tests] → AC-5, AC-6 and a running run are checked in the running UI.
- [A dropdown whose options arrive after it is created] → checked in the running UI.
