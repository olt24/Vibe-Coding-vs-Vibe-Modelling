# package-tracking Specification

## Purpose

Lets a user follow the packages of the active simulation run: where each one is, how far it has come, and how the run is doing in packages.

## Requirements

### Requirement: Tracked packages
While a run is active, the system SHALL keep the most recent `MAX_PACKETS` packages of the run, by ID, each with its colour, the machine holding it, its progress and whether it is completed, updated at least every 300 ms. A completed package is shown at `HighBay01`.

#### Scenario: More packages than are tracked
- **WHEN** a run has generated 150 packages
- **THEN** exactly 100 are tracked, the ones with the highest IDs

#### Scenario: Progress
- **WHEN** a package has moved along 2 of the 6 edges
- **THEN** its progress is 33 %

#### Scenario: Completed package
- **WHEN** a package has been completed
- **THEN** its progress is 100 % and its machine is `HighBay01`

### Requirement: Packages of one run only
Tracked packages SHALL belong to the current run: they are removed when a run starts and when the backend starts.

#### Scenario: Next run
- **WHEN** a run is started after another one
- **THEN** only packages of the new run are tracked

#### Scenario: Backend start
- **WHEN** the backend starts
- **THEN** no package is tracked

### Requirement: Package tracking view
A page SHALL list, while a run is active, the tracked packages with ID, colour, current machine and progress, newest first, and show the packages per colour, the average lead time and the real throughput of the run, following the run without a reload. Without an active run it SHALL say that no run is active.

#### Scenario: A package appears
- **WHEN** a package is created in the active run
- **THEN** a row with its ID, colour, machine and progress appears

#### Scenario: Statistics
- **WHEN** a run is active
- **THEN** the page shows the numbers of red, blue and white packages, the average lead time in seconds and the throughput in packages per hour

#### Scenario: No run
- **WHEN** no run is active
- **THEN** the page shows the hint "no run active" and neither list nor statistics
