# Proposal

## Why

A production analyst wants to know which parameters to try next. SRS OPT-3 defines how suggestions are computed from the stored runs, and the backend cannot compute them yet. The panel that shows them (step 18) needs this service first.

## What Changes

- New request `POST /api/runs/{id}/optimize` with `{"fixG": boolean, "fixedMachines": [machine names]}`.
- It computes, in one request, a suggestion for each of three goals: most packages per hour, least energy per hour and least energy per package. Each is a full parameter set with its three predictions.
- The computation follows OPT-3 steps 1 to 4, as PLAN.md I-14 reads them: 1,000 random candidates, each predicted from its 5 nearest stored runs.
- Candidates are drawn from the application's one random generator.
- A test fixture that bulk-inserts synthetic complete runs, and a test that a request over 20,000 stored runs finishes within 10 s (PER-4).

No UI, and no change to the database schema or to stored data.

## Capabilities

### New Capabilities
- `run-optimization`: parameter suggestions for a run, predicted from the stored runs.

### Modified Capabilities

None.

## Impact

- New backend package `optimization/`.
- `RunParameters` (package `simulation/run`): the order of the parameter vector and the API form of the parameters become readable from other packages. Their behaviour does not change.
- The shared random generator gets a second user, as PLAN.md Decision "Random numbers" intends.
- New API path, described in the README.
- Tests of steps 15 and 16: two browser checks no longer depend on timing (a view just opened can ask for an unknown run twice, which is intended). The app behaves as before; one comment and one Karma test of the frontend are added.
- No new dependencies.
