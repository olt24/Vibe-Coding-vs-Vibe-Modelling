# Tasks

## 1. Model

- [x] 1.1 Add the constants of Table 1.3 to `DtpsConstants`
- [x] 1.2 Add the slot types with their transitions, effects and resets, and the internal attributes
- [x] 1.3 Add run parameters, workpieces and batch building
- [x] 1.4 Add results and the action log with its 400 line limit

## 2. Execution

- [x] 2.1 Add `SlotRun`: transitions, extra times, errors, recovery, retries, log lines and results
- [x] 2.2 Add `SimulationEngine` with observer: full and partial runs, timing, stop and run totals

## 3. Tests and check

- [x] 3.1 Test the processes, batch and action log
- [x] 3.2 Test AC-5 with Table 7.2, AC-6, AC-7 and AC-8 including real durations
- [x] 3.3 Test equal seeds at speeds 1,000 and 10,000, PER-4, stop at speed 1 and 10,000, and a verbose run's log limit
- [x] 3.4 Update the state paragraph of `README.md`
- [x] 3.5 `gradle build -x testApp` passes, backend and UI start
