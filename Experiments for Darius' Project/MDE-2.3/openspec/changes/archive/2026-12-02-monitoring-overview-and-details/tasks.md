# Tasks

## 1. Logic

- [x] 1.1 Add `gui.logic.MachineFormat`; verify `DtpsMockTestSetup` tests for line order and every readable-form rule of every machine type

## 2. Views

- [x] 2.1 Add `StateBadge` with state colours and `MachineDetails`; verify the GUI sync succeeds
- [x] 2.2 Build the monitoring overview with cards, rows and the details dialog; verify the generated routes stay unchanged and SimulatedGUI tests for line order, view switching, selection and a change arriving at an initialised page
- [x] 2.3 Document the overview in `README.md`; verify the text matches the running UI

## 3. Integration checks

- [x] 3.1 Verify `python .agents/skills/quiet-gradle/scripts/quiet-gradle.py build -x testApp` passes
- [x] 3.2 With the looping replay running, verify in a browser that cards, rows and the open details of VacuumGripper #1 change without reload
- [x] 3.3 With only the broker running, publish `{"value": true}` to ConveyorBelt01 `isExecuting`; verify the state changes in two open browser tabs within 1 s
- [x] 3.4 Verify backend and UI start and all seven views remain reachable

## Workflow follow-up

- Verify the change with `openspec-verify-change`.
- Archive the change with `openspec-archive-change`.
