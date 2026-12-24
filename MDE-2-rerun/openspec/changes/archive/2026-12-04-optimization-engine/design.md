# Design

## Context

`SharedRandom` is the one random generator (SIM-11). A `SimulationRun` stores its vector in seven attributes, its generated packages and total energy; its duration is in its parameters. Runs are written only by `RunStore`.

## Goals / Non-Goals

**Goals:** OPT-3, PER-4 and the service that step 22 builds on.

**Non-Goals:** any view (22).

## Decisions

**D1 – Pure computation in `ftdt.opt`.** `Optimizer`, `RunVector` and `RunIndex` know nothing of the database. `OptimizationStore` is the part that does: it fills the index and creates and removes requests.

**D2 – Vectors in whole tenths.** All values have one decimal. Distances are sums of squares of integer differences, so equal distances are equal and ties go by run ID as OPT-3 says; with decimal fractions in `double`, equal distances can differ in the last bit.

**D3 – Means in run-ID order.** Candidates that select the same runs then get identical predictions, and "ties go to the earlier candidate" is not decided by rounding.

**D4 – The index is kept by the writer.** `RunStore.createRun` and `finishRun` put the run into the index; at start-up it is filled by loading the runs one by one. A database observer, as the decision table of PLAN suggests, would see single attribute changes and have to reassemble the run. A stored run that cannot be indexed is logged and left out, so that it stops neither a run from being stored nor the backend from starting.

**D5 – `requestSuggestions` returns the request ID** (0 if the run is unknown), not nothing as PLAN had it: the view of step 22 has to know which request is its own to show and discard it, also when two users ask about the same run.

**D6 – The generator is handed in.** `Optimizer.suggest` takes the `SharedRandom`; the command passes the shared one, tests their own with a fixed seed.

## Risks / Trade-offs

- [Filling the index reads every stored run with its series at start-up] → measured: 20,000 finished runs in an H2 file add 11 s to the start of the backend, runs without results 1 s; a request then takes about 0.2 s. No requirement limits the start; with a database over the network it takes longer.
- [A run that is still running counts with no packages and no energy] → as OPT-3 says every run with a vector counts; its results replace the zeros when it ends.
- [Schema change] → set `backend/data/` aside.

## Open Questions

None.
