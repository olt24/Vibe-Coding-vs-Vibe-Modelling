# Proposal

## Why

The run list shows one number for a run's consumption and nothing about how runs differ in throughput, downtime or errors, so the user cannot tell whether a configuration is better than another. SRS SIM-10 and AC-5 ask for a comparison view where two runs are placed side by side with their aggregated results and, on request, each machine's results (SRS Table 4.3). The view is an empty page today.

## What Changes

- The comparison view lets the user choose two runs, one for each side.
- It shows for each side, row by row so the two align: status, mode, duration (s), total consumption (Wh), average consumption per machine (Wh), average throughput (pkg/h, one decimal), total downtime (s), processed workpieces, errors, and the number of simulated machines.
- Average throughput is the unrounded mean over the run's machines that have a result; downtime, processed workpieces and errors are summed over those machines.
- Each side can be expanded to a table of every machine's results: slot key, processed, errors, downtime, plant duration (ms), real duration in ms and in s, consumption (Wh) and throughput (pkg/h).
- The values follow a running run live, and a finished run keeps its values.
- The aggregates, the choice of runs and the texts are plain Java helpers on the frontend, tested on the JVM with the values of AC-5 and AC-6.

Out of scope: more than two runs, charts, sorting or filtering the choice of runs, schedule features (steps 15 to 20).

## Capabilities

### New Capabilities

- `simulation-comparison`: choosing two runs and comparing their aggregated and per-machine results.

### Modified Capabilities

None.

## Impact

- Frontend: `gui/simulation/SimulationComparison.gui` with its Java class, a reusable component for a side's machine results, a helper class in `frontend/src/main/java/gui/logic`, tests in `frontend/src/test/java`.
- No model or backend change: the comparison reads the data of step 10.
