# Tasks

## 1. Engine support

- [x] 1.1 Add `creationIntervalMs()` and the energy-series boundaries (cumulative total energy at each interval boundary, interval 1 min for T ≤ 300 min else 1 h) to `SimulationEngine`; verify engine tests still pass and a new test shows the boundaries sum to the total

## 2. Results

- [x] 2.1 Implement `RunResults` (counts, throughputs, times per package, packages per hour, colours, lead time, energy, series, machine values, `toStoredValues()`); verify unit tests of every Table 4.3 formula including the rejection of a zero duration and the rounding of expected packages
- [x] 2.2 Add the acceptance tests for AC-2 to AC-6 (all Table 4.3 values within the tolerances of chapter 7, hourly lists `[36]` and `[36, 34, 16]`, real throughput 36.00 and real time per package 1.67 for AC-4) and the stopped-early series; verify they pass

## 3. Integration checks

- [x] 3.1 Run `gradle build -x testApp` and the standing greps; verify the build passes and the greps are clean

## Workflow follow-up

- Run `backend-reviewer`, `jsweet-reviewer`, `implementation-reviewer`, then `/openspec-verify-change` and `/openspec-archive-change`.
