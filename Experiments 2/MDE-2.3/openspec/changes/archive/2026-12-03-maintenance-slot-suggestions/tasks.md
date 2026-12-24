# Tasks

## 1. Logic

- [x] 1.1 `gui.logic.SlotSuggestions`: window, profile, slot length, best and alternative slot, texts; verify with `SlotSuggestionsTest` (AC-14's four slots and percentages, wrapping window, start = end, invalid duration, cap at 1,440, rounding)

## 2. User interface

- [x] 2.1 Component `SlotAdvisor` with window inputs, `GemLineChart` and the two slots, serialisers registered in the application component; verify with a component test and the build
- [x] 2.2 Editor shows the advisor and a pick sets the time of day and marks the save; verify with tests for pick and save (AC-14), unchanged time and cancel

## 3. Verification

- [x] 3.1 `gradle build -x testApp` passes with the broker up
- [x] 3.2 AC-14 passes in the running UI, including chart, window changes and the saved schedule
- [x] 3.3 README states build step 17; backend, JSweet and implementation reviews done
