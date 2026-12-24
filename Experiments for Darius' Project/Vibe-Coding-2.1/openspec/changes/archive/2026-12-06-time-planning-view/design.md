## Context

`SlotSuggestions`, `ScheduleController` and `ScheduleService` hold the scheduling logic; `ScheduleMachine` lists the machines in line order. The frontend has `app-plot` (Plotly, loaded on demand), `ScheduleData` (schedules, kept current) and the machine list of the scheduling views. `/scheduling/time-planning` exists as a title.

## Goals / Non-Goals

**Goals:** a deterministic timeline per machine and month; a read-only view with drafts in memory. **Non-Goals:** storing drafts, changing schedules, using real measurements.

## Decisions

- **`Timeline` in the scheduling package**, a pure class: `of(machine, year, month)` builds the points with the seeded `Random` in the order the PLAN fixes (offset first, then per hour throughput noise and error noise). The line index is the machine's position in `ScheduleMachine`, 0 to 5.
- **Whole-number throughput, error rate as a double.** The score uses the error rate as a fraction; hours are ranked by it with ties to the earlier hour. A stable sort on the score does that.
- **Endpoint answers** `{ machine, year, month, points: [{ time, throughput, errorRate }], best, secondBest }` where the two hours repeat the point with its one-hour end. Time is `yyyy-MM-dd'T'HH:mm` like other schedule times.
- **The month comes from the clock**, so tests with a fixed clock get a fixed month; a missing or unknown `machine` is an `InvalidRequestException`.
- **View state in the component only.** Picked machine, loaded timeline and the drafts are fields; nothing is sent when applying, so drafts vanish with the component.
- **Chart** is a line of throughput with the two suggested hours marked; a helper in the scheduling folder builds data and layout, tested apart from Plotly.
- **Schedules** reuse `ScheduleData` and the machine labels as a read-only table.

## Risks / Trade-offs

- [Best hours outside 00:00–05:59 for some machine or month] → the formula is fixed by the SRS; the tests check all machines in all twelve months so this shows at once.
- [Plotly in tests] → the chart is replaced by a stub in component tests, as for the slot suggestions.
