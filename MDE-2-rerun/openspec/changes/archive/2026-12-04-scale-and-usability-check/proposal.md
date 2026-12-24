# Proposal

## Why

Several quality requirements can only be judged on the complete system: speed with many stored runs, the way of a first-time user to results, the behaviour on a bad message while data flows, and the acceptance criteria as a whole.

## What Changes

- One slow test that seeds 20,000 stored runs and measures the optimization request, the run list, the comparison and the view of a run; it replaces the two partial tests.
- The button that stops a run says that the results are kept: a run with the default parameters lasts 75 minutes, so a first-time user gets results quickly only by stopping.
- Checks of the whole system: no hand-written SQL, configuration from the environment, the way of a first-time user, invalid messages during the replay, and the acceptance criteria. Code changes only where a check fails.

## Capabilities

### New Capabilities
- `system-quality`: speed with many stored runs, first use and robustness of the complete system.

### Modified Capabilities
- `simulation-setup`: the label of the stop button.

## Impact

A test, one label on the simulation page; fixes only as the checks require.
