# Spec Delta

## ADDED Requirements

### Requirement: Views are usable quickly with many runs
With up to 20,000 stored runs, every view SHALL be usable, its main content shown and responding, within 3 s of being opened with nothing cached in the browser: `/`, `/simulation`, `/tracking`, `/runs` (every page), `/runs/compare` and `/runs/<id>` with results and suggestion panel, also for a run of 365 days with 525,600 package records (PER-5). As in the SRS, this is for one host with 4 CPU cores and 8 GB that runs the whole system.

#### Scenario: Every view
- **WHEN** 20,000 runs are stored and each view is opened afresh
- **THEN** each shows its main content and responds within 3 s

#### Scenario: Large run
- **WHEN** the view of a run of 365 days with 525,600 package records is opened, also as the first view after the backend has started
- **THEN** its results with every chart, and the panel of suggestions, are shown and respond within 3 s

### Requirement: A first run without help
From the start page, the way to start a run with the default settings, to stop it and to open its results SHALL be given by visible, plain labels: the link "Simulation", the buttons "Start run" and "Stop run", and the "Open results" of the notice that appears when the run ends (USE-1, PLAN.md I-20).

#### Scenario: By the labels
- **WHEN** a user opens the start page and follows "Simulation", "Start run", "Stop run" and "Open results"
- **THEN** the results of the run that was stopped are shown

#### Scenario: First-time analyst
- **WHEN** a person who has not seen the application is asked to start a run with the default settings and look at its results, starting at the start page
- **THEN** they do so within 5 minutes without help
