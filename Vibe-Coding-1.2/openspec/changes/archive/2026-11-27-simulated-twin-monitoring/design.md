# Design

## Context

`RunService` renews a `RunStatus` every 100 ms on the run thread; `SimulationEngine.machines()` already gives each machine's state, state name, overheating, held package, heat level and counter. `LivePush` sends the status in `run`, and samples the live twins into `ActivityHistory` every second. In the frontend the monitoring view, its cards, schematic and dialog take live `Twin` objects.

## Goals / Non-Goals

**Goals:** show the simulation in the existing view without a second view; switching never mixes the two sources; live delivery stays as it is.

**Non-Goals:** engine changes, HTTP API changes, animation between machines, package tracking.

## Decisions

**One report for status and machines.** `RunService` keeps one volatile reference to a report holding the status and the six simulated machines, replaced as a whole, so both always describe the same instant. `status()` stays what the API returns; `report()` is what the push reads. A machine is a small immutable record taken from `MachineView`; the engine is still touched by the run thread only. Alternative: adding the machines to `RunStatus`, which would change `GET /api/simulation` too.

**The `run` message stays flat**: the status fields plus `machines`, by unwrapping the status into the message record, so the status fields cannot drift apart from the API's. A test compares them, including that `1.0` stays `1.0`.

**Simulated activity lives next to the live history**: `ActivityHistory` keeps, apart from the live samples, those of one run with its ID. The existing one-second sampler records the live twins always and, if the report shows a run, the simulated machines; a new run ID starts an empty history. An `activity` message takes the report once and adds the samples only if the history belongs to the run in it.

**Both sample sets in every `activity` message** (`running` live, `simulated` with `runId`). The view picks by the run it shows, using simulated samples only if their run ID matches. Alternative: replacing the samples during a run. Then, since `run` and `activity` are separate messages, a card could chart simulated samples under the live label for up to a second after a run, or the previous run's under the next. With both, live charts are complete the moment a run ends.

**The `run` message alone decides what is shown.** The monitoring view derives one value from `twins$` and `run$`: the shown twins and whether they are simulated. Cards, schematic and label all come from it, so they cannot disagree. The live connection delivers simulated samples as a stream of their own, so the live ones keep their shape and identity.

**Cards stay.** They are tracked by machine name and accept either kind of twin; a type guard on `stateName` picks the summary. Switching changes their content only.

**Packages in the schematic.** Every node gets a third row: a dot in the package colour with "Package n". A machine holds at most one package (MOD-1), so one row suffices, and an ID of six digits still fits. Nodes are this tall also for live twins, so nothing jumps on switching. White gets a dark outline like the others. The legend is a list beside the drawing from a window width of 1024 px, wrapping below it in a narrower window; it lists packages in the process order of their machines.

**Details dialog**: the same dialog gains a simulated section above the attributes. During a run the live `state` is listed first in the live section, since `state` is a Table 3.1 attribute too; it is not one of the attribute rows, which stay as they are.

## Risks / Trade-offs

- [At s = 500 a package passes a machine within a fraction of a real second] → the view shows the state every 200 ms; short stays may never be drawn, as PLAN.md I-6 accepts for values.
- [A run shorter than 1 s may have no activity sample] → its charts say that there are none yet.
- [Simulated samples are taken once a real second, whatever s is] → PLAN.md I-7 fixes this; at high s the chart is a coarse sample.
- [Before the first `run` message after connecting, the view shows live twins] → it follows the twins by a few milliseconds.
