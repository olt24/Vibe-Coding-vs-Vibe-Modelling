# Proposal

## Why

A user configuring a run cannot tell whether it will take seconds or hours. SIM-2 asks the form to show the estimated plant time and real time (MOD-9) and to flag long runs.

## What Changes

- The new-run form shows the estimated plant time and real time, updating while the user edits, and flags an estimated real time above 10 minutes.
- No backend change.

## Capabilities

### New Capabilities
<!-- none -->

### Modified Capabilities
- `simulation-configuration`: the new-run form also shows an estimate of the run's duration.

## Impact

- Frontend: new `simulation/estimate.ts`, the simulation overview form, tests and README.
