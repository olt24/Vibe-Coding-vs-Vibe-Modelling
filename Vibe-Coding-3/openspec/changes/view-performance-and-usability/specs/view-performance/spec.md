# Spec Delta

## Purpose

States how soon each view of the UI is usable, also when many simulation runs are stored.

## ADDED Requirements

### Requirement: Views usable with many runs
With 20,000 stored runs, every view SHALL be usable within 3 s of opening it in a fresh page: its main content is visible and reacts to the user. The views are `/`, `/simulation`, `/tracking`, `/runs`, `/runs/compare` and `/runs/:id` with its optimization panel. (PER-5)

#### Scenario: Every view
- **WHEN** a user opens any of these views in a fresh page with 20,000 stored runs
- **THEN** within 3 s its main content is visible and reacts to the user

#### Scenario: First and last list page
- **WHEN** a user opens the first or the last page of the run list
- **THEN** it is usable within 3 s

#### Scenario: A year-long run
- **WHEN** a user opens a run of 365 days with 525,600 package records among them
- **THEN** its results, charts and optimization panel are usable within 3 s
