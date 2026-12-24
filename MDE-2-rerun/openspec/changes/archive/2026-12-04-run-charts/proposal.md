# Proposal

## Why

The view of a run lists numbers only. A user cannot see at a glance where overheating and energy lie, how the packages spread over time, or how far a run stayed from its expectation (ANA-4, ANA-5).

## What Changes

- Charts in the run view: overheating events per machine, packages per simulated hour, estimated against real throughput, estimated against real time per package, total energy over simulated time, and energy per machine.
- The per-machine rows become a table with energy, share of the total, energy per generated package, overheating events and processed steps, with a line naming the machine or machines that overheated most.

## Capabilities

### New Capabilities

None.

### Modified Capabilities
- `run-analysis`: charts and the machine table in the view of a finished run.

## Impact

`gui.RunView` and a new helper for its charts. No change of stored data or of the backend.
