# package-tracking Specification

## Purpose

Defines the view that follows the packages of the active simulation run: the latest ones one by one, and statistics over all of them.

## Requirements

### Requirement: Tracking view
The view at `/tracking`, reachable from the navigation, SHALL show the data of the active run only. Without an active run it MUST say that tracking is available during a run, and show no packages or statistics. It updates by itself. While the connection to the backend is lost, what it shows MUST be marked as possibly out of date. (SIM-8)

#### Scenario: No run
- **WHEN** a user opens the view while no run is active
- **THEN** it says that tracking is available during a run and leads to the simulation view

#### Scenario: Run starts and ends
- **WHEN** a run starts and later ends while the view is open
- **THEN** without a reload the view shows its packages and statistics, and afterwards again says that tracking is available during a run

#### Scenario: A new run
- **WHEN** a new run starts after another
- **THEN** the view never shows packages or statistics of the earlier run

#### Scenario: Connection lost
- **WHEN** the connection to the backend is lost during a run
- **THEN** the view says that what it shows may be out of date

### Requirement: Package list
During a run the view SHALL list at most the 100 packages created last, newest first, each with its ID, its colour in words, its current machine and its progress along the package path as a percentage. A completed package MUST be listed with machine `completed` and 100 %. (SIM-8, I-19)

#### Scenario: A package row
- **WHEN** a package is at the second visit of `VacuumGripper01`
- **THEN** its row shows its ID, colour, `VacuumGripper01` and 71 %

#### Scenario: Limit
- **WHEN** a run has created more than 100 packages
- **THEN** the view lists 100 rows, those of the packages created last

### Requirement: Package statistics
During a run the view SHALL show the packages per colour, the average lead time in simulated seconds and the real throughput in packages per hour, each over all packages of the run. Lead time and throughput MUST have two decimals, and the lead time shows `—` before the first completion. (SIM-8)

#### Scenario: Statistics over all packages
- **WHEN** more packages have been created than are listed
- **THEN** the colour counts add up to all packages created

#### Scenario: No completion yet
- **WHEN** no package is completed
- **THEN** the average lead time shows `—`
