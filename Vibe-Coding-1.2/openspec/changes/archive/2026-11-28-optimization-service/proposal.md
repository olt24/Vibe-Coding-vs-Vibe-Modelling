# Proposal

## Why

An analyst can look at stored runs, but nothing yet tells them which parameters to try next. SRS OPT-3 defines how FT-DT suggests parameters from the stored runs. This change builds that computation and its request, before step 18 adds the panel that uses it.

## What Changes

- `POST /api/runs/{id}/optimize` with `{"fixG": boolean, "fixedMachines": [machine names]}` answers, for the goals most packages per hour, least energy per hour and least energy per package, with the suggested full parameter set and its three predictions.
- The suggestions follow OPT-3 steps 1 to 4: 1000 random candidates, the 5 nearest stored runs of each, means over them, and the best candidate of each goal.
- A reusable test fixture bulk-inserts synthetic complete runs, to test the 10 s limit of PER-4 with 20,000 stored runs and, in step 21, PER-5.

## Capabilities

### New Capabilities
- `optimization-service`: suggestions of run parameters from the stored runs, and the request that gives them.

### Modified Capabilities

## Impact

- New package `optimization/`, a controller in `web/`, and one new kind of read of the database. No schema change, nothing stored.
- The shared random generator gains a second user (PLAN.md "Random numbers").
- `build.gradle` gets Gradle's built-in `java-test-fixtures` plugin, so that unit and browser tests can share the fixture. No new library.
- No change to the user interface.
