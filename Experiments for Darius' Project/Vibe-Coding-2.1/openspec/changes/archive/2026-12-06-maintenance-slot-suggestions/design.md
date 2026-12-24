# Design

## Context

`scheduling/` holds schedules, and `PUT` already confirms an update with `timePicked`. The edit dialog fills a form once and sends `timePicked` false. Plotly is in the stack with a hand-written type declaration but is not used yet. `PLAN.md` fixes the integer calculation. See proposal.md for motivation.

## Goals / Non-Goals

**Goals:**
- A calculation without floating-point ties; a chart component the time-planning view can reuse.

**Non-Goals:**
- Storing the peak window; suggestions outside the edit dialog; the time-planning view.

## Decisions

**Calculation.** `SlotSuggestions` is a pure class on integers: the numerator of a minute is L inside the window and |2u − L| outside, a slot's sum S is compared directly, and the alternative qualifies when 10·S ≤ 10·S_best + L·duration. With L = 0 every minute counts as 100 %. Only the answer is rounded.

**Parameters.** Anything that is not a whole number of at least 1 with unit `minutes` or `hours` is an invalid duration and gives 60, as the SRS asks; a malformed window is refused.

**Profile in the answer.** All 1440 values are sent, so the chart shows exactly what was computed.

**Chart.** `shared/plot` loads Plotly on first use, so the other views do not carry it. It imports a module of the application on demand, which imports the package statically: the development server of Angular 17 breaks on a dynamic import of a package when the project path holds an apostrophe, as it does here. It and draws with `react`, purging on destroy. A pure function builds the trace and the shaded window and slots, a window or slot over midnight as two parts.

**Dialog.** A `SlotSuggestions` component takes the form's duration and unit, holds the window, asks anew on every change and emits the picked start. The dialog sets the time and remembers that a time was picked until it closes.

## Risks / Trade-offs

- [Plotly is a large download on first use] -> Loaded only with the edit dialog.
