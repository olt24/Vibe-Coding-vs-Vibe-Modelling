# Design

## Context

Runs are stored through `RunStore` (generated builders only). The computation must not touch the database for each of 1000 candidates, so it works on an in-memory `RunIndex`. Plain backend classes live in `ftdt.opt` and carry `@jsweet.lang.Erased`, like `ftdt.sim`.

## Decisions

1. **Types.** `RunVector(days, hours, minutes, speed, g, m[6])` holds the parameters of a run; `m` is kept in the vector order of the SRS (SortingLine01, ConveyorBelt01, VacuumGripper01, VacuumGripper02, MultiProcessing01, HighBay01) and converted to the process order of Table 1.2 only for the result. The Euclidean distance does not depend on the order of its terms, so the order is a convention, not a behavior. `RunIndex.Entry(runId, double[7] vector, generated, totalEnergy, tHours)`. `OptimizationGoal` is a plain enum inside `ftdt.opt` (the generated `Goal` is a framework type that the plain package does not use). `Pick(goal, vector, predicted packages per hour, energy per hour, energy per package)` is one result.
2. **Random draws.** Candidate i draws g first (if not fixed) and then the non-fixed m in vector order, each as `lower + nextDouble() x (upper - lower)` rounded to one decimal with `Math.round(x x 10) / 10.0`. Fixed values draw nothing, so a fixed seed gives the same candidates for the same flags. The command creates a fresh `SharedRandom.fromEnvironment()` per request: with a fixed seed the same request gives the same suggestions.
3. **Nearest runs.** One pass over a snapshot of the index per candidate, keeping the K best in two small arrays by insertion; an entry replaces a kept one only if its squared distance is smaller, or equal with a lower ID. 1000 x 20,000 = 20 million distance evaluations of seven terms, well inside 10 s.
4. **Predictions.** Per selected run `generated / tHours` and `totalEnergy / tHours`; a run with `tHours <= 0` contributes 0 (cannot happen with valid parameters). Means divide by the number of selected runs; no runs gives 0.
5. **Best per goal.** One pass over the candidates with strict comparisons, so the earlier candidate wins ties.
6. **Index maintenance.** `RunIndex.instance()` is a synchronized singleton. `RunStore.createRun` adds an entry and `finishRun` updates generated packages and total energy (a missing entry is added from the run). `OptimizationStore.loadIndex(RunIndex)` rebuilds it from `FtdtManager.getSimulationRunList()` at start-up from a Spring component `OptimizationStartup` (`ApplicationReadyEvent`), which also deletes all leftover requests. Tests that need a defined index call `clear()` first, because the index is process-wide.
7. **Model.** `enum Goal`, `OptimizationRequest` (runId, fixG, six fixM flags with the names from the plan), `Suggestion`, `composition [1] OptimizationRequest (req) -> (suggestions) Suggestion [*]`, and the singleton `OptimizationService` with the two methods. Commands `RequestSuggestions` and `DiscardRequest` are backend HWC commands (`@BackendOnly`) that call `OptimizationStore` in `ftdt.opt`; it creates and deletes through the generated builders and delete methods only. An unknown run ID makes the command reply with an error result and log a warning.
8. **Discard order.** Suggestions are deleted first, then the request (bottom-up), so that no suggestion row is left behind; a DB-backed test confirms it.

## Risks

- A singleton without attributes was accepted by the generator (checked), so none was added.
- The index is process-wide; tests that use it must clear it.
