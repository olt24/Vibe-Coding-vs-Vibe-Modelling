# Tasks

## 1. The rules

- [x] 1.1 Add `SUGGESTION_STEP` and `SUBOPTIMAL_DEPLETION_GAP` to `UiConstants` and the helper `SlotSuggestions` in `gui/logic` (profile, slot length from the form's duration and unit, candidates, best slot, alternative, whole-percent text); verify with JVM tests for the default window, a wrapping window, start = end, AC-14's four slots and percentages, ties by distance and by start, the hidden alternative, blank, zero, hours and over-long durations, and rounding half up

## 2. The editor

- [x] 2.1 Add the peak window inputs, the 96-point profile chart and the suggestion buttons to the edit form of `SchedulingOverview` (page parameters for the window and the picked time, suggestions that follow the duration, its unit and the window, a message for an invalid window); verify with mock tests for the defaults, the suggestions following the form, an invalid window and that the build passes
- [x] 2.2 Make picking set only the time of day and the save carry the picked flag only while the form's time is the picked time; clear it on opening and cancelling; verify with mock tests for the AC-14 pick and save (the recorded command has the flag and the time 23:30), a pick at the stored time, a time typed afterwards and cancel

## 3. Acceptance in the browser

- [x] 3.1 Verify in the running application that AC-14 passes (120 minutes: 23:00-01:00 at 6 % and 00:15-02:15 at 16 %; 60 minutes: 23:30-00:30 at 3 % and 00:30-01:30 at 12 %; picking the best and saving gives a confirmed schedule on D at 23:30 for 60 minutes), that the chart shows the profile and the window, that changing the window changes the suggestions, and that the seven views open without browser errors and the backend log shows no new errors

## 4. Documentation

- [x] 4.1 Record the helper, the editor parameters and observed traps in the project notes of `AGENTS.md` and the state in `README.md`; verify only the editable section of `AGENTS.md` changes

## 5. Integration checks

- [x] 5.1 Verify a clean `gradle build -x testApp` passes and leaves every GUI source in place

## Workflow follow-up

- Verify the change with `/openspec-verify-change`, then archive it with `/openspec-archive-change`.
