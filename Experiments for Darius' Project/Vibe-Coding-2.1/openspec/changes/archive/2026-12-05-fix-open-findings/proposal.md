# Proposal

## Why

Two flaws were noted in earlier verifications: in the run details the status summary scrolls out of sight while the logs are read, and the path for an unexpected failure of a slot was untested. Looking at it shows that such a slot does not end in ERROR.

## What Changes

- The status summary stays visible while the rest of the run details scrolls.
- A slot that fails unexpectedly ends in ERROR like any permanent failure, and the path is tested.

## Capabilities

### New Capabilities

None.

### Modified Capabilities
- `simulation-run-details`: the summary stays visible.
- `simulation-runs`: what an unexpected failure of a slot does.

## Impact

- `SlotExecution` and the details dialog, with tests. No API change.
