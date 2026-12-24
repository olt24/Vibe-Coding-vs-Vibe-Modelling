# Design

## Context

`SimulationEngine.machines()` already gives every machine's state, Table 4.2 state name, held package, heat level, overload and overheating counter. `RunService` publishes an immutable `RunStatus` every 100 ms on its own thread; `LiveBroadcaster` keeps the latest one and sends it as `run` every 200 ms, with every end in order. `ActivityHistory` keeps 60 samples per machine and is sampled once a second. In the UI, `LiveConnection` keeps the latest twins, activity and run status; the monitoring view, `MachineCardComponent` and `MachineDetailsComponent` take a `LiveTwin`, and the schematic uses only its name and state. PLAN.md I-7 and I-8 are binding. See proposal.md for motivation.

## Goals / Non-Goals

**Goals:**
- A card never shows one kind of twin with the other kind's values or activity, also at the moment a run starts or ends.
- The return to the live twins is immediate.

**Non-Goals:**
- Package tracking, progress and statistics (step 14). Animating packages along the edges: a transfer takes no time in the model.

## Decisions

### Machines in the run status
`RunStatus` gains `machines`, a list of records built from `engine.machines()` when the status is made, so it belongs to the same instant as the rest. It is part of the `run` message and of `GET /api/simulation` alike, whose shape the specs keep equal; before the first run it is null, and after an end it holds the values at the end.
Every package in the line is held by exactly one machine, because creation hands it to `SortingLine01`, transfers take no time and completion removes it. So the six held packages are all there is to draw, and no separate package list is sent.
Alternative: a separate message for the simulated twins — rejected: PLAN.md extends `run`, and one message cannot disagree with itself.

### Simulated activity
`LiveBroadcaster` keeps a second `ActivityHistory` for the simulated twins. The one sampling task samples the live twins always and, while the latest status says running, the simulated ones from that status. A status with a new run ID clears the simulated history, on the run thread under the broadcaster's lock. The `activity` message is made when it is sent: simulated if the latest status says running, else live. A simulated entry carries `runId`; a live entry is unchanged. When a status starts or ends a run, the next push also offers the activity.
The tag lets the UI keep the two apart whatever order messages arrive in.
Alternative: always sending both histories — rejected: twice the data every second, and the UI would still have to tell old runs from new.

### Connection service
`activity$` keeps only live samples; a new `simulatedActivity$` keeps the latest simulated ones with their `runId`. The UI shows them only if the ID is that of the active run, so samples of an earlier run never appear.

### Which twins are shown
One pure function in `monitoring/shown-twins.ts` turns the run status, live twins and both activities into what the view draws: whether it is simulated, the run ID, per machine its name, state, summary lines and samples, and the packages. Simulated while `run.running`; otherwise, also before the first status, live. So the card takes a shown machine and not a `LiveTwin`; cards stay tracked by machine name and are updated in place. Live twins keep being merged during a run, which makes the return immediate. While the connection is lost the last status stays, so the view stays simulated and marked as out of date.

### Schematic and legend
The schematic takes an extra input of packages. A package is a labelled tag with its ID on the top edge of its machine, filled red, blue or white with an outline that stands out on every state colour; its tooltip names it. The legend is an HTML list beside the picture, below it on a narrow screen, with a swatch, "Package 3", the colour as a word and the machine. It is shown only during a run. `VacuumGripper01` is drawn once, so both its visits appear there.

### Details
The dialog also follows `run$`. While running it shows the state badge from the simulated twin, then state name, held package, overload and overheating counter, and below them the attribute table captioned as live values of the real line. Otherwise it is as before.

### Tests
Backend: status contents against an engine, the two histories and the push at start and end with fake clients, and the existing real-WebSocket test extended. Karma: the pure function, connection, card, schematic with legend, details and view. Browser (`testApp`): the flow of "Done when", changing a live value during the run and finding it afterwards.

## Risks / Trade-offs

- [The `run` message grows by six small records, five times a second] → about 1 kB each; the push never delays a run, and slow clients still get only the latest.
- [At high s a package can cross several machines between two messages] → the view shows the latest positions, as PLAN.md I-6 allows for live values.
- [A run shorter than 200 ms is never seen as simulated] → nothing to show; its end is still reported.
