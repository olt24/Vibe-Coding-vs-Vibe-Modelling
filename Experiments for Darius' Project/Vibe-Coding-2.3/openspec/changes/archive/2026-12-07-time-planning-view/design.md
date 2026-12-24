# Design

## Context

See proposal.md - Why. `PLAN.md` fixes the endpoint, the generator and Plotly. A lazy Plotly loader (`shared/plotly.ts`) exists from the slot suggestions.

## Decisions

- **`Timeline`** (pure): `java.util.Random(lineIndex * 1000000 + year * 100 + month)`; `nextInt(30)` is the offset, then per hour `nextInt(101) - 50` and `nextDouble() - 0.5`, in that order. The call order is part of the contract: changing it changes every value.
- **Times** are local date-times without zone (I-17), so a month always has 24 points per day; the UI passes them to the chart as text.
- **Suggestions** are chosen in the backend with a stable scan, so a tie keeps the earlier hour.
- **View**: the component holds the picked machine, the answer and the drafts in memory, so drafts vanish with the component (I-22). It only reads (`timeline`, schedule list); schedules refresh on `schedulesChanged$`. Applying the same hour twice adds one draft. A newer machine choice replaces an unanswered request.
- **Chart**: a line of throughput with the two suggested hours as markers; the error rate is in the hover text.

## Risks / Trade-offs

- [Users could take the generated numbers for measurements] → the view says it is a prototype with generated values.
