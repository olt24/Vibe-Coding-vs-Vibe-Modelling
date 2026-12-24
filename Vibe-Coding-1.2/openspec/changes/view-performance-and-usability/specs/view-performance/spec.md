# Spec Delta

## Purpose

Defines how soon each view of FT-DT can be used when many runs are stored (SRS PER-5).

## ADDED Requirements

### Requirement: Views usable within 3 seconds
With 20,000 stored runs, every view SHALL be usable within 3 s of being opened: its main content visible, and it SHALL respond to the user within that time. This holds for a browser that has nothing of FT-DT cached, also for the first view opened after FT-DT has started.

#### Scenario: Every view
- **WHEN** `/`, `/simulation`, `/tracking`, `/runs` or `/runs/compare` is opened
- **THEN** it shows its content and responds within 3 s

#### Scenario: First and last page of the run list
- **WHEN** the first or the last page of the 20,000 runs is opened
- **THEN** its runs are shown and one of them can be opened within 3 s

#### Scenario: A stored run
- **WHEN** the view of a stored run is opened
- **THEN** within 3 s its parameters, results, charts and table are shown and a value can be ticked in its suggestion panel

#### Scenario: The largest run
- **WHEN** the view of a stored run of 365 days with 525,600 packages is opened
- **THEN** the same holds within 3 s
