# package-tracking Specification

## Purpose

Defines how a user follows the packages of the active simulation run and sees how the line performs, in the view at `/tracking`.

## Requirements

### Requirement: Tracking only during a run
Without an active run the view at `/tracking` SHALL say that package tracking is available during a run, with a link to the simulation view, and SHALL show no packages and no statistics. It SHALL switch by itself when a run starts or ends anywhere.

#### Scenario: No run
- **WHEN** a user opens `/tracking` and no run is active
- **THEN** it says that tracking is available during a run and shows no table

#### Scenario: Run starts and ends
- **WHEN** a run starts while the view is open, and later ends
- **THEN** the view shows that run's packages and statistics, then says again that tracking is available during a run

#### Scenario: Next run
- **WHEN** a run ends and another starts
- **THEN** nothing of the earlier run is shown as the new one's

### Requirement: List of the latest packages
During a run the view SHALL list the last `MAX_PACKETS` = 100 created packages, fewer while fewer exist, newest first, each with its ID (counted from 0), colour written out, current machine and progress along the package path (SIM-8). The list SHALL follow the run by itself.

#### Scenario: More than 100 packages
- **WHEN** a run has created 101 packages or more
- **THEN** exactly the 100 with the highest IDs are listed, and the view says how many were created

#### Scenario: Completed package
- **WHEN** a listed package has been completed
- **THEN** it stays listed with the machine "completed" and a progress of 100 %

### Requirement: Progress along the package path
The path SHALL have 7 positions: SortingLine01, VacuumGripper02, ConveyorBelt01, VacuumGripper01 (first), MultiProcessing01, VacuumGripper01 (second), HighBay01. A package's progress SHALL be its position's index (0 to 6) ÷ 7 as a percentage, and 100 % once completed (PLAN.md I-19). The view SHALL show it with one decimal.

#### Scenario: First visit to VacuumGripper01
- **WHEN** VacuumGripper01 holds a package that has not been to MultiProcessing01
- **THEN** its machine is VacuumGripper01 and its progress 42.9 %

#### Scenario: Second visit to VacuumGripper01
- **WHEN** VacuumGripper01 holds a package that has come back from MultiProcessing01
- **THEN** its machine is VacuumGripper01 and its progress 71.4 %

#### Scenario: Ends of the path
- **WHEN** a package is at SortingLine01, or at HighBay01 and not yet completed
- **THEN** its progress is 0.0 % or 85.7 %

### Requirement: Statistics over all packages
During a run the view SHALL show, over all packages of the run, not only the listed ones: the number of packages of each colour; the average lead time in simulated seconds, from creation to completion over the completed packages; and the real throughput N ÷ (T ÷ 60) in packages/h to two decimals, with N the packages created and T the configured duration in minutes (Table 4.3, PLAN.md I-19). It SHALL say that the throughput is over the whole duration T.

#### Scenario: More packages than listed
- **WHEN** a run has created more than 100 packages
- **THEN** the colour counts add up to all of them, and the lead time includes completed packages that are no longer listed

#### Scenario: No completion yet
- **WHEN** no package has been completed
- **THEN** the average lead time shows "—"

#### Scenario: Throughput
- **WHEN** a run with T = 600 min has created 130 packages
- **THEN** the real throughput shows 13.00 packages/h

#### Scenario: Agreement with the results
- **WHEN** a run ends
- **THEN** the figures at that moment equal the same figures of its results

### Requirement: Tracking while the connection is lost
While the connection is lost, the view SHALL keep what it shows of a run, say that it may be outdated, and show current figures again after reconnecting.

#### Scenario: Connection lost
- **WHEN** the connection is lost during a run
- **THEN** the table and statistics stay, marked as possibly outdated
