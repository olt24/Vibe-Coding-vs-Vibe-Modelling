# Proposal

## Why

Nothing yet shows that the views stay usable when many runs are stored (SRS PER-5), and a first-time analyst is not told that a run with the default parameters takes 75 minutes and can be stopped without losing its results (SRS USE-1, PLAN.md I-20).

## What Changes

- A browser test that stores 20,000 runs and one run of 365 days with 525,600 package records in a database file, opens every view in a fresh page, and fails unless its main content is visible and interactive within 3 s.
- A short hint on `/simulation`: the defaults take 75 minutes, and a run can be stopped at any time with its results kept. The defaults stay as they are.
- A browser test that takes the path of USE-1 using only visible labels: from the start page to the simulation view, a start with the prefilled defaults, a stop, and the results from the offer at the end.
- The usability check with a person who has not seen the application.

PLAN.md asks to fix what fails PER-5. Measured before this change with this amount of data, every view was usable within 1.2 s, so no view, query or delivery changes. The navigation and the actions of USE-1 already have plain labels (**Simulation**, **Start run**, **Stop run**, **Open results**) and keep them.

## Capabilities

### New Capabilities
- `view-performance`: how soon every view is usable with many stored runs.
- `first-time-use`: what lets an analyst who has never seen the application run a simulation and see its results.

### Modified Capabilities

None.

## Impact

- Frontend: a hint in the simulation view.
- Browser tests: two new ones. The browser tests get the compiled backend test classes, to use the fixture of step 17, but not the backend tests' resource files.
- The fixture of step 17 gains a run of 365 days.
- README: the hint and the measured times.
- No change to the backend, its API or the database schema. No new dependencies.
