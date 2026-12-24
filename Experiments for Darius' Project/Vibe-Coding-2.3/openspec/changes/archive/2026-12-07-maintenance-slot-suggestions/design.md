# Design

## Context

See proposal.md - Why. `PLAN.md` fixes the endpoint, that the calculation is in the backend on exact integers, and Plotly for the chart. `PUT /api/schedules/{id}` already honours `timePicked`. `plotly.js-dist-min` is a dependency with a hand-written declaration, not yet used.

## Goals / Non-Goals

**Goals:** exact, tie-safe slot choice; a chart that does not slow the application start.

**Non-Goals:** storing the peak window; the time-planning view (step 21).

## Decisions

- **Integers** (`SlotSuggestions`, pure): per minute the numerator is L inside the window and |2u - L| outside; a slot's sum S gives depletion S / (L x d). Slots are compared by S; the alternative qualifies when 10 S <= 10 S_best + L d. If L = 0 every p is 100 (numerator 1 over L = 1). Shown percentages are `(200 S + L d) / (2 L d)`, rounding half up.
- **Parameters**: duration and unit are lenient (anything invalid gives 60 minutes, as the SRS says); window times are strict `HH:mm`.
- **UI**: a `SlotSuggestionsComponent` inside the edit dialog takes duration and unit as inputs, owns the window fields, queries on every change (a newer request replaces an older one) and emits the picked start time. The dialog sets `form.time` and remembers `timePicked` for the rest of the edit (I-19).
- **Chart**: a `ProfileChartComponent` draws the profile as a line with the window and slots shaded, splitting ranges that wrap past midnight. Plotly is loaded on first use through an injectable loader, so it is a separate chunk and tests can replace it.

## Risks / Trade-offs

- [Plotly is large] → loaded only when the edit dialog is opened.
- [The chart library fails to load] → the slot buttons still work; the chart area stays empty.
