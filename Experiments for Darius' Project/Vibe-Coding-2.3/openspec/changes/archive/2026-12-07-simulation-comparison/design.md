# Design

## Context

See proposal.md - Why. The run list has no machine results; `GET /api/simulations/{id}` and the pushed `simulation` message (`LiveDataService.runMessages$`) carry them. `run-details.ts` already has `mergeRun`, which keeps late answers from undoing newer data.

## Goals / Non-Goals

**Goals:** two live sides; aggregations as pure, tested functions.

**Non-Goals:** charts, comparing more than two runs, remembering the choice across navigation.

## Decisions

- **Aggregations** (`simulation/comparison.ts`): `aggregate(run)` returns average throughput (mean of `result.throughput` over slots with a result, 0 if none), downtime in whole seconds (sum of ms, rounded down, as I-15 does for durations), processed and errors. Total and average consumption, duration and machine count come from the run itself.
- **Side state**: the component holds two sides `{id, run, expanded}`. Choosing a run loads it; pushed runs with a side's id are merged with `mergeRun`; a later `connected$` true reloads both. An answer for a run that is no longer chosen is dropped. The same run may be chosen on both sides.
- **Choices**: the selects list `simulations$` newest first as "#id name".
- **Layout**: two cards next to each other (stacked on narrow screens); the machine table scrolls horizontally inside its card.
- **Tests**: Karma for the aggregations and the component; Playwright compares the AC-5 run with a still running AC-6 run against the real backend.

## Risks / Trade-offs

- [Backend throughput values are unrounded or rounded differently] → the view rounds only for display, with one decimal; AC-5's 548.6 is asserted end to end.
