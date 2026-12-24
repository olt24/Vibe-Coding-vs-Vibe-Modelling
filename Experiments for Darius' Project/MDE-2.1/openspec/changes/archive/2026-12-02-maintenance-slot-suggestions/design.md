# Design

## Context

See proposal.md. The "UI-only computations", "Charts" and "Date and time inputs" decisions of `PLAN.md` and Interpretation I-26 apply and are not repeated.

Observed:

- Step 16 gave the save command the flag `timePicked` (the page sends false) and the page the edit form (`edit…` entries, a dialog, own option lists, `saveEdit`). Nothing in the backend changes.
- The SRS steps 1 to 4 were checked by hand against AC-14: with the window 08:00 to 16:00 (L = 960), the 60-minute slot 23:30 to 00:30 has a mean |2u − L| of 30, so 3.125 % (3 %); 00:30 to 01:30 has 119, so 12.4 % (12 %) and is the closest to the window among the slots within 10 points (390 minutes, against 405 for 22:45 to 23:45, which has 12.5 %).
- Every candidate has the same number of minutes, so candidates can be ranked by the integer sum of |2u − L| without floating point; ties are then exact.
- The project has no chart yet. `GemLineChart` takes a data object whose builders extend their data type (no `.build().get()`); the `montigem-charts` skill describes the convention.

## Goals / Non-Goals

**Goals:**

- The profile and the suggestions as plain, JVM-tested Java with exact integer arithmetic.
- Suggestions that follow the form without any command.

**Non-Goals:**

- Storing the window, changing the backend, the monthly timeline of step 20.

## Decisions

**Arithmetic.** `SlotSuggestions` (plain Java in `gui/logic`) works in minutes of the day. The per-minute value v(m) is L inside the window and |2u − L| outside, where u = (m − windowEnd) mod 1440 and L = 1440 − window length (p = 100 × v ÷ L); for start = end, v = 1 and L = 1 (p = 100 everywhere). The depletion sum of a slot is the sum of v over its minutes (prefix sums over the doubled day, so a wrapping slot is a plain range); the depletion is 100 × sum ÷ (length × L). Slots are compared by the sum (same length), the gap rule is the integer comparison 100 × (sum − bestSum) ≤ 10 × length × L, and the shown percent is ⌊(200 × sum + length × L) ÷ (2 × length × L)⌋ (rounded half up). Constants `SUGGESTION_STEP` = 15 and `SUBOPTIMAL_DEPLETION_GAP` = 10 are in `UiConstants` under their SRS names.

**Distance and order.** distance = min((windowStart − slotEnd) mod 1440, (slotStart − windowEnd) mod 1440); "earlier start" is the earlier time of day, so candidates are scanned in ascending order and a later one wins only with a strictly better key. The best slot compares (sum, distance); the alternative is the minimum distance among the candidates within the gap, and is dropped if it is the best slot.

**Duration.** The form's duration is a text and its unit is hours or minutes. `SlotSuggestions.slotMinutes(durationText, unit)` gives the length: a positive whole number is multiplied by 60 for hours and clamped to 1,440; anything else gives 60 (assumption: "at most 1,440" clamps, "60 if invalid" covers blank, non-numeric, zero, negative and an unknown unit).

**Window input.** Two `GemTextInput`s of type time in the edit form hold the window as page parameters (`peakStartEntry`, `peakEndEntry`, `HH:mm` after `ScheduleForm.timeOf`), set to 08:00 and 16:00 when the editor opens, and never stored. A window that is not two real times of day gives no suggestions and a message line.

**Chart.** A `GemLineChart` with 96 points (labels `HH:mm` every 15 minutes) and two series, the profile (p at the start of each tick minute) and the window (100 inside, 0 outside); the data object is built in the page from the logic helper's number lists and handed on as the same instance while window and values are unchanged. If the chart cannot be shown in the dialog, the fallback is the numbers only; the browser check decides.

**Suggestions in the form.** `getSuggestionTexts()` is a list of at most two entries computed from the edit duration, its unit and the window; each entry is a `GemButton` whose label reads `23:30-00:30 (3 %)`. The entries are strings of the form `"<startMinutes>:<label>"` for the same reason as the calendar entries (a `.gui` iteration cannot name a plain Java type), and the helper that picks one reports the start. Picking sets `editTime` to the slot's start (`HH:mm`) and `pickedTime` to the same text.

**Picked flag.** `pickedTime` is a page parameter, cleared when the form is filled or cancelled. A save sends `timePicked = pickedTime equals the time in the form` (non-empty), so typing another time withdraws the flag without any listener, and picking a slot whose start equals the stored time still sends the flag.

**Tests.** Plain JVM tests: the profile at characteristic minutes for the default window, a wrapping window and start = end; AC-14's four slots and percentages; a tie on depletion decided by distance and then by start; the alternative hidden when it equals the best; an invalid, blank, hour and over-long duration; rounding half up. Mock tests of the page: defaults of the window, suggestions follow the duration and window, picking sets only the time, the save sends the flag (also at the stored time, and not after a time typed by hand), cancel clears it, an invalid window gives no suggestions. Browser check: AC-14 end to end.

## Risks / Trade-offs

- [The chart may not draw inside a dialog or may be heavy] → 96 points and two series are small; the browser check looks at it, with the numbers and buttons as the working fallback.
- [A component parameter set to a new list on every redraw would loop] → the lists and the data object stay the same instance while their inputs are the same.
- [A dropdown or time input in the dialog behaves differently from the page] → the form already proved the pattern in step 16; the window inputs are plain text inputs.
- [The reading of "at most 1,440" may differ from the SRS authors'] → recorded here; the observable difference is only for durations above one day.
