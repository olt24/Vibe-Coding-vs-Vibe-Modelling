# Design

## Context

`gui.scheduling.TimePlanning` is an empty page. `gui.logic` holds the calendar arithmetic and the machine names of the schedule keys.

## Goals / Non-Goals

**Goals:** a timeline computed in plain Java that gives the same numbers on the JVM and in the browser.

**Non-Goals:** real production data; storing drafts or turning them into schedules; choosing another month.

## Decisions

- **`gui.logic.Timeline`** computes a month for a machine. The generator runs in `double` arithmetic, in which its products are exact.
- **Whole numbers for the values:** the error rate is kept in thousandths of a percent and the score as throughput times (100000 plus that), so that ties are exact (I-27).
- **The month is page state set from `now()`**, which tests replace, as on the scheduling overview.
- **`GemTimeSeriesChart`** with the live toggle hidden. The plan asks for `chartType="line"`, but the chart library of this project (7.9.0) has no such parameter and always draws an area under its line. With a single series that reads the same, so the chart is used as it is; changing the framework version for it was rejected. The data object is cached per machine and month, because handing over a new one redraws the chart.
- **Drafts are one text of the page**, a line each. The view reacts to page parameters, not to fields, and nothing about a draft leaves the page.
- **The schedule list is part of the page**, as only a page is told about created and deleted schedules.

## Risks / Trade-offs

- [Chart libraries read date-times in different ways] -> the browser check compares the first and last point of the chart with the month.
- [Many points slow the view] -> at most 744, computed once per machine and month.
