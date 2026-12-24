# Proposal

## Why

A new schedule starts at 00:00 and stays unconfirmed until its time is fixed, but the user has no help in choosing a time that costs little production. SRS SCH-6 asks for a peak window, the daily throughput profile and up to two suggested maintenance slots in the editor, and SCH-5 lets a picked slot confirm the schedule. Step 16 already made the save take a "time was picked" flag; nothing sets it yet.

## What Changes

- The schedule editor shows a peak window (two times of day, default 08:00 and 16:00, not stored anywhere), the daily throughput profile as a line chart of 96 points (every 15 minutes) with the window, and up to two suggested slots, each with its time range and throughput depletion in whole percent.
- The suggestions follow SRS steps 1 to 4 exactly: the profile p is 100 % inside the window (which may wrap past midnight; start = end covers the whole day) and falls linearly to 0 % halfway between the window edges; candidates start every 15 minutes; a slot lasts the form's current duration in minutes (at most 1,440; 60 if the duration is invalid) and may wrap past midnight; the best slot has the least depletion, then the smallest distance to the window, then the earlier start; the alternative is the slot closest to the window among those at most 10 percentage points above the best (ties to the earlier start), shown only if it differs from the best.
- Picking a slot sets only the time of day of the start in the form; the save then carries the flag "time was picked", so the schedule is confirmed (SCH-5). Changing the time by hand afterwards withdraws the flag.
- Depletion is evaluated at the start of each minute and ranked unrounded; the UI shows whole percent, rounded half up (I-26).
- The suggestions follow the form: they change while the duration, its unit or the window change.

Out of scope: the transfer of maintenance dates to monitoring (step 18), the time-planning view (step 20).

## Capabilities

### New Capabilities

- `slot-suggestion-rules`: the throughput profile, the candidate slots, the best slot and the alternative.
- `slot-suggestion-editor`: the peak window, the profile chart and the suggested slots in the schedule editor, picking a slot and the "time was picked" flag.

### Modified Capabilities

None.

## Impact

- Frontend only: plain Java helper in `frontend/src/main/java/gui/logic` (the profile and the suggestions), constants in `UiConstants`, a change to `gui/scheduling/SchedulingOverview.gui` and its Java class (peak window entries, chart, slot buttons, the flag), styles if needed, tests in `frontend/src/test/java`. No model change: the save command already takes the flag.
