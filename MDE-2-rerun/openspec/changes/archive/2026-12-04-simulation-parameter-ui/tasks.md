## 1. Form

- [x] 1.1 `gui.RunInput`: defaults, parsing, ranges, T and real duration (D3, D4)
- [x] 1.2 `SimulationParameterForm.gui` with its Java class and styles: eleven inputs, messages, duration, "Restore defaults" (D1, D2, D4); `gui2java2ts` sync

## 2. Page

- [x] 2.1 `Simulation.gui` with its Java class: values, form, start and stop, status message (D1, D5, D6)
- [x] 2.2 Navigation entry (D7)

## 3. Tests and verification

- [x] 3.1 Tests for the parser and ranges
- [x] 3.2 SimulatedGUI tests: defaults show 150 min and 4500 s, minutes 31 show 151 min and 4530 s, restore brings back all eleven values, invalid entries block starting, a second start while a run is active shows the rejection, stopping
- [x] 3.3 `gradle build -x testApp` passes
- [x] 3.4 In a real browser: navigate to the page, type values, see the duration follow, restore defaults, start a run with changed parameters and find them stored, see the buttons and the rejection, stop
