# Design

## Context

The new-run form keeps its values in a signal (`RunForm`, numbers `null` when empty or not a number). The cycle times and transition counts of the six slots are fixed by Table 4.1 and are modelling constants of the backend model.

## Goals / Non-Goals

- Goals: exact MOD-9 arithmetic without floating-point noise, a pure testable function, an estimate that follows every edit.
- Non-Goals: predicting colour surcharges (not part of the estimate), exactness for runs with errors (it is an expectation), any backend change.

## Decisions

1. **Function.** `estimateRun(form)` returns `{ plantMs, realMs, realSeconds }` or `null`. It lives in `simulation/run-estimate.ts` with the slot table (`sortingLine` 4,000 ms and 4 transitions; `vacuumGripper-1` 7,000 and 6; `conveyorBelt` 4,000 and 3; `vacuumGripper-2` 7,000 and 6; `multiProcessing` 12,000 and 9; `highBay` 10,000 and 8).
2. **Plant time.** `N x cycle` with N = red + blue; the cycle is 44,000 ms for a full run and the largest cycle among the selected slots for a partial run. If the sorting line takes part (always in a full run) add `500 ms x swaps`: floor(N / 2) + 1 for RANDOM, 2 for COLOR_SORTED with both colours present, otherwise 1. Add `N x transitions x error chance x recovery time`: 36 transitions for a full run, otherwise those of the slot with the chosen cycle (on a tie the sorting line's). The error term is computed in integers (`N x transitions x percent x seconds x 10` ms), so 20 x 9 x 10 % x 10 s is exactly 180,000 ms.
3. **Real time.** Plant time divided by the speed (the SRS text says "x speed modifier", which would make faster runs longer; the model and AC-11 use the division).
4. **No estimate.** `null` for no workpiece (red + blue < 1), a partial run without a machine, or an invalid number: a red, blue, error chance, recovery time or speed that is empty, not a whole number, negative, or an error chance above 100. The name and seed do not matter.
5. **Display.** Under the fields of the form: "Estimated plant time ... s, real time ... s", seconds with one decimal unless whole; from 120 s on the minutes follow in brackets. If the real time is above 600 s a warning says so. The text updates with every change of the form, because it is computed from the form signal.

## Risks / Trade-offs

- The estimate ignores random error timing and colour surcharges, so a real run can differ; it says "estimated".
- The slot constants are duplicated from the backend model; a test pins the sum 44,000 ms.
