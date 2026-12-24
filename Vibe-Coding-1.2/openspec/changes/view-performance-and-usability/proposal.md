# Proposal

## Why

Every view has to stay usable with many stored runs (SRS PER-5), and a production analyst who has never seen FT-DT has to manage a first run alone (USE-1). Neither has been measured or checked yet.

## What Changes

- A browser test fills a database file with 20,000 runs and one run of 365 days, and requires every view to be visible and responding within 3 s of being opened.
- Whatever that test finds too slow is made faster, without changing what the views do.
- The buttons that start and stop a run say so: **Start run** and **Stop run**. A hint on `/simulation` says how long the defaults take and that a run can be stopped with its results kept. The defaults stay.
- A browser test walks the first-time path using only what is written on the page.

## Capabilities

### New Capabilities
- `view-performance`: how soon each view is usable with many stored runs.

### Modified Capabilities
- `simulation-view`: adds the guidance for a first run.

## Impact

- Frontend labels and one hint; existing browser tests follow the new button names.
- Any speed fix depends on what the measurement shows.
- Two new browser tests. They run with `gradle build`, not in the CI job.
