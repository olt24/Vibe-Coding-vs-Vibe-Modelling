# Proposal

## Why

Runs are the core of the simulation area, and every later simulation step builds on a model of the line
that produces the values of SRS chapter 7. That model can be built and tested on its own, before it is
connected to domain objects and views.

## What Changes

- The backend gets the simulation model of SRS chapter 4 as plain Java: the six slot processes, full and
  partial runs, errors with recovery, stop, results and action logs.
- A run executes on its own thread against a virtual plant clock and reports states, results, log lines
  and its end to an observer.
- Equal parameters with equal seeds give equal plant results at every speed.
- Nothing is visible yet: no domain objects, services or views change.

## Capabilities

### New Capabilities
- `simulation-engine`: how a run of the line model behaves, what it results in and what it logs.

### Modified Capabilities

## Impact

- New package `backend/src/main/java/dtps/simulation` with tests in
  `backend/src/test/java/dtps/simulation`.
- Constants of SRS Table 1.3 added to `dtps/DtpsConstants.java`.
- No new dependency, no change of the model or the UI.
- `README.md` state paragraph.
