# Design

## Context

`TimePlanning` is an empty page. Schedules and their wording exist (`ScheduleText`, `ScheduleMachines`). The application uses one chart so far.

## Goals / Non-Goals

**Goals:**
- The timeline as plain Java giving the same numbers on the JVM and in the browser.

**Non-Goals:**
- Real throughput, creating schedules from a draft, other months, several drafts.

## Decisions

**Generator** as fixed in `PLAN.md`: Park-Miller in `double`, seed from the machine's line position, year and month; the first draw gives the offset, then two draws per hour. `gui.logic.Timeline` holds the values, the scores and the two best hours; `gui.logic.TimelineChart` builds the chart data. "Today" is the browser's local date from one overridable method.

**View.** `TimePlanner(schedules)` on the page holds the chosen machine (the first of the line to begin with) and the draft as component state, so both end with the page. A `GemTimeSeriesChart` without the live toggle shows the throughput; its serialisers are registered in `app.component.ts`. `PLAN.md` asks for `chartType="line"`, which this version of the component does not have: it always draws an area, whose fill the stylesheet removes. The draft is a line of text; applying another hour replaces it. `PlanningSchedule` shows one schedule, reading its values by path.

## Risks / Trade-offs

- How the chart reads the date-times is only shown by the browser.
- Applying calls no command by construction; a test and the browser compare the export before and after.
