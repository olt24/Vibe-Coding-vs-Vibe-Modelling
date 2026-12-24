## Why

Nothing yet shows that the views stay quick when many runs are stored: PER-5 asks every view to be usable within 3 s with up to 20,000 of them. And a first-time analyst has to start a run and find its results without help (USE-1), while a run with the default settings takes 75 minutes and nothing says that it can be stopped.

## What Changes

- A browser test fills a database file with 20,000 runs, among them a run of 365 days with 525,600 package records, and measures how long each view takes to be visible and to respond. Whatever it finds too slow is made quicker, without changing what the views do.
- The simulation view says how long a run with the defaults takes, and that a run can be stopped at any time with its results kept.
- A browser test walks the path of USE-1 by visible labels only.
- A person who has not seen the application tries that path. (Not done, by the user's decision of 2026-11-29.)

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `web-application`: gains requirements that every view is usable within 3 s with many stored runs, and that a first-time analyst finds the way from the start page to the results of a run.
- `simulation-control`: gains a requirement for the hint about a run with the default settings.

## Impact

- Frontend: the hint on `/simulation`; what else changes depends on the measurements.
- Tests: `src/testApp` gains two tests and may use the run fixture of the unit tests, for which `build.gradle` changes.
- The defaults of the form, the API's behaviour and the stored data do not change.
- `README.md` describes the measurements and the first run.
