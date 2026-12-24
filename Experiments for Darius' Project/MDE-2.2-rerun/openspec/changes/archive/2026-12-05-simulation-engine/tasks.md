# Tasks

## 1. Model data

- [x] 1.1 Constants of Table 1.3 used by the engine; run settings and snapshot types
- [x] 1.2 Process table of Table 4.1 (states, durations, effects, resets, surcharges, slot and process names) and error messages of Table 4.2
- [x] 1.3 Workpiece batch with numbering and seeded shuffle
- [x] 1.4 Action log with the line limit

## 2. Engine

- [x] 2.1 Event loop with virtual plant clock, full and partial runs and observer
- [x] 2.2 Errors, recovery, retries, permanent failure and result formulas
- [x] 2.3 Stop

## 3. Tests

- [x] 3.1 Batch, process table and action log
- [x] 3.2 AC-5 with Table 7.2, AC-6, AC-7 and AC-8 within the tolerances of chapter 7
- [x] 3.3 Equal seeds at speed 1,000 and 10,000, full and partial, with errors
- [x] 3.4 1,000 gripper workpieces at speed 10,000 under 3 s; stop at speed 1 and 10,000 within 1 s; stop log, stopped results and stop during recovery; verbose log limit

## 4. Verification

- [x] 4.1 `gradle build -x testApp` passes, the log shows no transpiler error and the GUI sources are intact
- [x] 4.2 Backend and UI start
- [x] 4.3 Run the backend-reviewer and implementation-reviewer checks over the changed files
