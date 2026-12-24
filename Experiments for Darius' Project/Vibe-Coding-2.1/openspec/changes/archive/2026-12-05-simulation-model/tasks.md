# Tasks

## 1. Parameters and batch

- [x] 1.1 Add parameters, colours, order, workpiece and batch with tests for validation, numbering, shuffle and equal seeds; verify `gradle test` passes

## 2. Processes

- [x] 2.1 Add slot types, states, transitions and the five machine types with tests for keys, names, every transition and duration, cycles and counts; verify `gradle test` passes
- [x] 2.2 Add internal attribute effects, resets and extra times with tests after each transition; verify `gradle test` passes

## 3. Processor

- [x] 3.1 Add the pacer, the processor without errors and the results with tests for every row of Table 7.2 and the slot values of AC-6; verify they pass
- [x] 3.2 Add the error model and permanent failure with tests for AC-7, AC-8, retries, draw order and I-1; verify they pass
- [x] 3.3 Add stopping and reproducibility with tests; verify they pass

## 4. Integration check

- [x] 4.1 Verify `gradle build` passes and `gradle bootRun` still starts
