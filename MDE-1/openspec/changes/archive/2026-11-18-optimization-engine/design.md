# Design

## Context

`SharedRandom` (step 10) is the single generator with the configurable seed. `RunStore` creates and finishes runs and stores the vector in `SimulationRun` (`vectorG`, `vectorM…`) and the parameters in `SimulationParameters`. Commands are backend HWC classes extending the generated command (see `StartRun`); lessons: backend plain classes carry `@jsweet.lang.Erased`, the generated delete needs an object that is loaded (load it first after a restart), `.gui`/frontend are not touched in this step. See proposal.md.

## Decisions

**D1: Plain classes in `ftdt.opt`.** `RunVector` (T days/hours/minutes, s, g, six m in process order), `IndexEntry` (run id, the vector in the optimizer order g, SL, CB, VG1, VG2, MP, HB, generated packages, total energy, T in hours), `RunIndex` (synchronized list; `shared()` instance), `SuggestionResult` (goal, T, s, g, six m in process order) and `Optimizer`. The goal enum of the model is generated; the plain code uses its own enum `Objective` and the command maps it.

**D2: Candidates.** Candidate `c` draws, in this order and only for parameters that are not fixed: g, then the six m in process order, each `1.0 + 4.0 × u` or `0.5 + 1.5 × u` rounded to one decimal with `Math.round(x × 10) / 10.0`. Fixed parameters consume no random number.

**D3: Nearest runs.** For each candidate the K = 5 smallest squared distances are kept in a small array by insertion (compared as `(distance, run id)`); with 20,000 entries this is 20 million distance evaluations, well inside the 10 seconds of PER-4 (measured by a test).

**D4: Predictions and best.** Means over the selected runs of `generated ÷ T` and `energy ÷ T`; the energy per package is `energy per hour ÷ packages per hour` or 0. Best per goal with strict comparisons, so ties keep the earlier candidate; with an empty index all predictions are 0 and all three goals return candidate 0.

**D5: Index.** `RunIndexLoader` (in `ftdt.service`, framework access) builds the index from all stored runs at start-up; `RunStore.createRun` adds an entry (generated 0, energy 0) and `RunStore.finishRun` updates it. The index is a cache of the store; the first start-up load is acceptable because it happens once.

**D6: Model.** `enum Goal`, `OptimizationRequest` (`runId`, `fixG`, six `fixM…` flags), `Suggestion` (goal, T, s, g, `machinePowerMultipliers` in process order), the composition `req → suggestions`, and the singleton `OptimizationService` with `requestSuggestions` and `discardRequest`. The generated commands `RequestSuggestions` and `DiscardRequest` get backend HWC classes; `doAction` is `@BackendOnly(THROW_ERROR)` because the frontend transpiles command classes.

**D7: Request store.** `OptimizationStore` (`ftdt.service`) checks that the run exists (an unknown run logs and creates nothing), builds the suggestions through the generated builders (the parts first, then the request), discards by loading and deleting the suggestions bottom-up and then the request, and deletes everything at start-up with the load-before-delete rule.

**D8: Tests.** Optimizer tests with a hand-made index of 6 runs and a fixed seed (reproducible, equal on two calls, AC-9, empty index, ties by run ID, fewer than K, fixed m), a regular test with 20,000 entries (PER-4), index tests (create and finish through `RunStore`), command tests on the mock manager (one request with three suggestions, unknown run, discard, start-up clean-up) and a restart test for the clean-up.

## Risks / Trade-offs

- [Loading all runs at start-up for the index] -> once per start; the list page uses windowed loading elsewhere.
- [Random draws depend on the order of draws] -> fixed by D2 and covered by the reproducibility test.
- [Schema change] -> schema check and deletion of the development database.
