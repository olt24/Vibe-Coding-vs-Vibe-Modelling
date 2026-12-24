# Tasks

## 1. Helper

- [x] 1.1 Implement `RunCharts` (shares, energy per package per machine, overheating maximum and machine names, hour labels, energy x labels) with JVM tests; verify the tests cover the AC-5 numbers 0, 1, 1, 5, 1, 1 (VacuumGripper01), a tie, all zero, N = 0, total energy 0, shares summing to 100 within 0.1, T = 300 against T = 301 for the label unit

## 2. Page

- [x] 2.1 Add the six charts and the machine table to `RunView.gui` and the chart data builders to `RunView.java` (data built once per loaded run, same object returned), add scss if needed; sync the GUI; verify the sync succeeds and the generated chart types resolve
- [x] 2.2 Add SimulatedGUI tests with a stored run of the AC-5 numbers: six overheating values 0, 1, 1, 5, 1, 1, shares sum to 100, VacuumGripper01 named, hour labels, the energy line labels for T = 150 and T = 600, the chart data object stays the same between two reads; verify they pass

## 3. Browser check

- [x] 3.1 Start backend and frontend (junction guard first), finish a default run, open its `RunView` and check all chart types and the table with screenshots; verify no console errors

## 4. Integration checks

- [x] 4.1 Run `gradle build -x testApp`, check `frontend/src` is intact and the standing greps; verify the build passes and the greps are clean

## Workflow follow-up
