# Tasks

## 1. The estimate

- [x] 1.1 Add the 10-minute limit to `UiConstants` and `RunEstimate` in `gui/logic` (plant and real estimate, swaps, the cycle and transitions of the largest selected slot, the empty cases, the long-run flag and the seconds text); verify with JVM tests for AC-11's two estimates, each swap case, the largest cycle, the tie between sorting line and conveyor belt, no sorting line, 0 % and 100 % error chance, the flag just below and above 10 minutes, the empty cases, the text and huge values, and that the table equals the backend's `SlotKey`

## 2. The form

- [x] 2.1 Show the plant time, the real time, the flag and the note in the new-run form of `SimulationOverview`, updating with the form; verify with mock tests for the defaults (the note) and a full run (89 s and 89 s), the second AC-11 configuration (420 s and 4.2 s), a changed speed, the flag, no machine and no workpiece, and that the build passes

## 3. Acceptance in the browser

- [x] 3.1 Verify AC-11 in the running application: the AC-5 run at speed 1 shows 89 s plant and 89 s real, a partial run of multiProcessing with 10 red and 10 blue, RANDOM, error chance 10 %, recovery 10 s and speed 100 shows 420 s and 4.2 s, a long run shows the flag, no machine shows the note; the seven views open without browser errors and the backend log shows no new errors

## 4. Documentation

- [x] 4.1 Record the helper, the form lines and observed traps in the project notes of `AGENTS.md` and the state in `README.md`; verify only the editable section of `AGENTS.md` changes

## 5. Integration checks

- [x] 5.1 Verify a clean `gradle build -x testApp` passes and leaves every GUI source in place

## Workflow follow-up

- Verify the change with `/openspec-verify-change`, then archive it with `/openspec-archive-change`.
