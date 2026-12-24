# Proposal

## Why

A user who has seen the results of a run wants parameter values that should do better (SRS OPT-3). The suggestions are computed from the stored runs: random candidate parameter sets are rated by what the nearest stored runs achieved. This step builds the computation and the commands; the screens follow in step 22.

## What Changes

- New plain-Java package `ftdt.opt` (backend only): `RunVector` (T, s, g and the six multipliers of a run), `RunIndex` (in-memory list of run ID, vector, generated packages, total energy and T in hours, loaded at start-up and updated by `RunStore.createRun` / `finishRun`), and `Optimizer.suggest(run, index, fixG, fixM)`.
- `Optimizer` draws `PREDICTION_RANDOM_SAMPLES` = 1000 candidates (T and s copied from the run; g uniform in [1.0, 5.0] and each m uniform in [0.5, 2.0], rounded to one decimal, unless fixed), predicts each candidate from its `K` = 5 nearest stored runs (Euclidean distance over g and the six m, ties by ascending run ID) and returns the best candidate for each of three goals: most packages per hour, least energy per hour, least energy per package. The random numbers come from `SharedRandom` (SIM-11).
- Model `models/Ftdt.umlp`: `enum Goal`, classes `OptimizationRequest` and `Suggestion`, a composition between them, and the singleton `OptimizationService` with `requestSuggestions` and `discardRequest`.
- Backend commands `RequestSuggestions` and `DiscardRequest`: a request creates one `OptimizationRequest` with exactly three `Suggestion`s (one per goal); discarding deletes the suggestions and then the request; start-up deletes all leftover requests. An unknown run ID creates nothing and logs.
- Out of scope: the screens, the Simulation hand-over and the `RunView` section (step 22).

## Capabilities

### New Capabilities
- `optimization-engine`: the suggestion computation, the run index and the request/discard commands.

### Modified Capabilities

(none)

## Impact

- Backend: new package `ftdt.opt`, two HWC commands, one Spring start-up component, hooks in `RunStore`, model addition, tests. The frontend is regenerated but gets no hand-written change.
- Covers OPT-3, SIM-11, PER-4, AC-9.
