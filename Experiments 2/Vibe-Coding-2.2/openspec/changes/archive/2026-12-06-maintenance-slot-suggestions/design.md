# Design

## Context

The edit dialog (step 17) already sends `timePicked`, which the backend honours. `plotly.js-dist-min` 2.18.1 and a hand-written type declaration are part of the UI. The suggestions are pure arithmetic on minutes of the day.

## Goals / Non-Goals

- Goals: exact results for AC-14, integer arithmetic so ties are decided exactly, one implementation (backend), a chart that updates with the form.
- Non-Goals: the time-planning timeline and best hours (steps 21 to 22), storing the window.

## Decisions

1. **Profile.** Window `[start, end)` in minutes of the day, `L = 1440 - length` minutes outside it, where length is `(end - start) mod 1440` and 1440 when start equals end. Inside p = 100; outside p = 100 x |2u - L| / L with u the minutes since the window end. A whole-day window (L = 0) gives p = 100 everywhere.
2. **Exact comparison.** For a slot the numerator `N = sum over its minutes of (L inside the window, |2u - L| outside)`; the depletion is `100 x N / (L x duration)`. All slots share L and duration, so `N` orders depletion exactly. The alternative's rule "at most 10 percentage points above the best" is `10 x N <= 10 x bestN + L x duration`. For L = 0 every depletion is 100.
3. **Candidates and choice.** Slots start every 15 minutes from 00:00 to 23:45 and last the duration in minutes: at most 1440 (larger values are capped) and 60 if the duration is invalid (missing, not a whole number, below 1, or an unknown unit); `unit` is `minutes` (default) or `hours`. Distance is the smaller of the forward minutes from the slot end to the window start and from the window end to the slot start, modulo 1440. Best: least `N`, then smallest distance, then earliest start. Alternative: among slots within the gap, smallest distance, then earliest start; omitted if it is the best slot.
4. **API.** `windowStart` and `windowEnd` are `HH:mm`, default 08:00 and 16:00, invalid values answer 400. The answer holds `durationMinutes`, `windowStart`, `windowEnd`, `profile` (1440 values, percent with 2 decimals), `best` and `alternative` (or null), each `{start, end, depletionPercent, distance}` with `start` and `end` written `HH:mm`, the depletion with 2 decimals; the UI shows it rounded to whole percent.
5. **UI.** The edit dialog gets two time inputs for the window, a chart and the suggestions. They are fetched (after a short debounce) whenever the duration, its unit or the window in the form changes, so they always match the form. Plotly is imported on demand through an injection token, so tests use a fake. The chart draws the profile as a line, the window as shaded areas (two if it wraps past midnight) and the suggested slots as marked areas. Picking a suggestion sets the time input to the slot's start and remembers `timePicked`, sent on save even if the time is edited afterwards (I-19); the date stays.

## Risks / Trade-offs

- A fetch per form change is cheap (96 candidates); stale answers are dropped by switching to the newest request.
- A slot that runs past midnight is still proposed with the start's date; the schedule's date is not changed.
