# Design

## Context

The editor (`gui.scheduling.ScheduleEditor`) lives in a dialog and holds the fields as component state. `ScheduleInput.saveCommand` already takes a "time was picked" flag.

## Goals / Non-Goals

**Goals:** steps 1-4 as plain, testable Java; suggestions that follow the fields without a server round trip.

**Non-Goals:** storing the peak window; any backend or model change; suggestions when creating a schedule.

## Decisions

- **`gui.logic.SlotSuggestions` computes with whole numbers.** p is kept scaled by L, so a slot's depletion is an integer sum and ties and the 10-point limit are exact. Floating point means could separate slots that mirror each other and change which one wins.
- **Prefix sums over two days** give each of the 96 candidates in constant time, also for long durations; the helper runs often in the browser.
- **A component of its own, `gui.scheduling.SlotAdvisor`,** takes duration and unit from the editor, owns the window and reports a pick as an event with the time. It keeps the editor small. A child cannot hand state back through a parameter, hence the event.
- **Two fixed, guarded slot rows** instead of a loop: there are never more than two.
- **The chart data is cached per window.** Returning a new object on every evaluation would make the chart redraw all the time.
- **Series:** the profile and the window (100 inside, 0 outside), as the plan's Charts decision says.

## Risks / Trade-offs

- [A time typed after a pick still counts as picked] -> accepted: the SRS marks the save once a time was picked.
- [The chart library is large] -> the initial-bundle budget is already raised in `frontend/build.gradle`.
