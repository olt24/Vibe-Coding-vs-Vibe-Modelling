# Proposal

## Why

Stored runs show how parameters performed, but a user has to guess which parameters to try next. OPT-3 defines how the backend suggests them.

## What Changes

- The computation of OPT-3: 1,000 candidates, predicted from the 5 stored runs nearest to each, and the best candidate for each of three goals.
- An in-memory index of the stored runs, so that a request reads no run (PER-4).
- A service that creates a request with its three suggestions for a run, returns the request's ID, and discards it again; leftover requests are removed at start-up.

## Capabilities

### New Capabilities
- `optimization`: parameter suggestions computed from the stored runs.

### Modified Capabilities

None.

## Impact

`models/Ftdt.umlp` (new entities and service; the local database has to be set aside), new package `ftdt.opt`, `RunStore`, `FtdtServerApplication`, two commands. No view yet.
