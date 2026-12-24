# Design

## Context

The time-planning route and its navigation entry exist since step 1; `TimePlanning.gui` holds only a heading. The scheduling overview already shows the patterns this view reuses: schedules read in plain Java and watched with a `ScheduleAllObserver` per schedule (the page hands on a fresh copy of `DtpsManager.getScheduleList()` when one changes or `notifyScheduleAdded/Deleted` fires), `GemDropdownInput` with the chosen entry first in the option list, "today" from the browser through a `@jsweet.lang.Replace` body, and plain Java in `frontend/src/main/java/gui/logic` that must be JSweet-safe. PLAN fixes the generator (Park-Miller in `double`, seed, order of draws), the chart (`GemTimeSeriesChart`, live toggle hidden) and I-27 (error rate in percent, score uses a fraction, ties to the earlier hour).

## Goals / Non-Goals

**Goals:**
- Timeline, scores and best hours as plain Java with fixed expected values testable on the JVM, giving identical numbers in the browser.
- A view that reads schedules only and holds the draft as page parameters.

**Non-Goals:**
- Storing a draft, creating a schedule from it, or any command.
- Choosing another month; the month is the current one, read once from the browser date.

## Decisions

1. **`gui.logic.TimelineRandom`** (Park-Miller): `double state`; `next()` sets `state = (state * 48271) % 2147483647` and returns it. All products stay below 2^53 (2147483647 × 48271 ≈ 1.04e14), so `double` is exact and the JVM and JavaScript agree. `%` on non-negative doubles is exact, so no `long` division is needed (long division is floating point in JSweet).
2. **`gui.logic.MaintenanceTimeline`**: `compute(lineIndex, year, month)` returns the points as parallel arrays (`throughput` as `int[]`/`double[]`, `errorRate` in percent as `double[]`) plus offset; the hour index `h` gives day `h / 24 + 1` and hour `h mod 24`. Error rates are computed as `base + 0.1 × (offset mod 5) + noise` with the noise `(s mod 1001) / 1000 − 0.5` percentage points; scores use `throughput × (1 + rate / 100)`. Doubles are compared directly; equal scores go to the earlier hour by scanning in order with strict `<`. Best and second-best come from one scan keeping two minima.
3. **"Month number" = calendar month 1 to 12** (the SRS gives no other definition; a running count since year 0 would swamp the base values and break the night-hours rule of AC-16). Recorded as an interpretation in the design and the AGENTS.md note.
4. **Texts** in `gui.logic.TimelineText`: the hour range `HH:00-HH+1:00` (`23:00-24:00` for 23), date `yyyy-MM-dd`, throughput as a whole number, error rate with two decimals, the schedule line (machine name, description, start, duration, interval) built from existing `ScheduleCalendar`/`ScheduleForm` helpers, and the draft line. Texts are plain Java so tests need no page.
5. **Page** `gui.scheduling.TimePlanning`: parameters `machineEntry` (the chosen machine key, a `String`) and `draftText` (the draft line naming machine, date and range; empty when none). The page recomputes the timeline only when the machine entry changes (cached per machine key) and returns the same chart data object while the machine is unchanged. The chart is `GemTimeSeriesChart(hideLiveDataToggle = true)` (MontiGem 7.9.0 has no `chartType` parameter, so the default area style is drawn, a deviation from the PLAN wording "line") with one series (throughput) built with `TimeSeriesBuilder`/`TimeSeriesDataPointBuilder` and `LocalDateTime` timestamps (zone-less, drawn as local time); the chart's data builders extend the data types, so no `.build().get()`. Series creation needs no overlap guard because the data is built once per machine.
6. **Suggestions list**: two rows, best and second-best, each a text and an `Apply` `GemButton`. Applying only sets the `draftText` page parameter through its setter (no service call, no `SchedulingService`, no manager write). A `Clear draft` button resets them. Switching the machine keeps the draft (its text names its machine).
7. **Schedules read-only**: a `GemTable` fails on live changes in this project (known trap), so the list is `GemRow`s of texts built by an iteration over **strings** (`"<id>:<text>"` convention is not needed: only the text is shown). The page keeps a `ScheduleAllObserver` per schedule and `notifyScheduleAdded/Deleted` as in the overview, handing on a copy of `DtpsManager.getScheduleList()`; the lines are in creation order (`ScheduleCsv.inCreationOrder`).
8. **Test seams**: `todayText()` is a `@jsweet.lang.Replace` method like the overview's and is overridden in tests so the month under test is fixed.
9. **Tests**: JVM tests of `TimelineRandom` (first values for a known seed by hand-computed arithmetic), `MaintenanceTimeline` (point counts for 28/29/30/31 days, value ranges, all six machines times several months for the night rule and best ≤ second, recomputation, fixed expected values of one machine and month), `TimelineText`, and `SimulatedGUI` page tests (default machine, machine change, apply draft changes no schedule and calls no handler via a recording `SchedulingCommands.Handler`, schedules listed and following creation/deletion).

## Risks / Trade-offs

- [The night-hours rule of AC-16 depends on the random values] → the tests check all six machines and twelve months of a year; if a seed ever breaks the rule the generator rules are PLAN decisions and the failure is reported, not hidden.
- [Doubles in scores could differ in the last digit between JVM and JavaScript] → both are IEEE doubles with the same operations in the same order; a fixed-values test pins them, and the rates use only `+`, `×`, `/` by 1000.
- [The chart redraws on every change detection] → the data object is cached and returned unchanged while the machine is unchanged.
- [JSweet `int` casts become `|0`] → no casts of large numbers; seeds stay `double`.
