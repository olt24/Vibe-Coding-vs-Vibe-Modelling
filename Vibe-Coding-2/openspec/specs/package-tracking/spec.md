# package-tracking Specification

## Purpose

Lets a production analyst follow the packages of the active simulation run: where each of the latest ones is and how far it has come, and statistics over all of them.

## Requirements

### Requirement: Tracking view
The UI SHALL offer a view at `/tracking`, reachable from the navigation. While no run is active it SHALL say that package tracking is available during a simulation run, with a link to the simulation view, and show no packages or statistics. While a run is active it SHALL name the run and show its packages and statistics, updating by itself (SIM-8).

#### Scenario: No run
- **WHEN** a user opens `/tracking` while no run is active
- **THEN** the view says that tracking is available during a run, and lists nothing

#### Scenario: Run starts and ends while open
- **WHEN** a run starts and later ends while the view is open
- **THEN** the view shows that run's packages without a reload, and afterwards says again that tracking is available during a run

#### Scenario: Next run
- **WHEN** a new run is active
- **THEN** the view shows nothing of an earlier run

### Requirement: Latest packages
The view SHALL list the last 100 created packages of the run (MAX_PACKETS), newest first, each with its ID, which counts from 0, its colour as a word, its current machine and its progress. It SHALL never list more than 100, and SHALL say how many of the run's packages it lists.

#### Scenario: Few packages
- **WHEN** a run has created 3 packages
- **THEN** the list holds packages 2, 1 and 0

#### Scenario: More than 100
- **WHEN** a run has created 150 packages
- **THEN** the list holds exactly packages 149 down to 50, completed ones among them, and says that it shows 100 of 150

### Requirement: Progress along the package path
A package's progress SHALL be its position among the 7 of the path, SortingLine01, VacuumGripper02, ConveyorBelt01, VacuumGripper01, MultiProcessing01, VacuumGripper01, HighBay01, counted from 0, divided by 7, as a percentage. A completed package SHALL have 100 % and the machine "completed" (PLAN.md I-19).

#### Scenario: First pass of VacuumGripper01
- **WHEN** VacuumGripper01 holds a package that has not been to MultiProcessing01
- **THEN** its progress is 3 ÷ 7, shown as 43 %

#### Scenario: Second pass of VacuumGripper01
- **WHEN** VacuumGripper01 holds a package that comes from MultiProcessing01
- **THEN** its progress is 5 ÷ 7, shown as 71 %

#### Scenario: Ends of the path
- **WHEN** a package has just been created, is in the high bay, or is completed
- **THEN** its progress reads 0 %, 86 % or 100 %, the last with the machine "completed"

### Requirement: Statistics over all packages
The view SHALL show, over every package of the run and not only those listed (SRS Table 4.3): the packages per colour; the average lead time from creation to completion over the completed packages, in simulated seconds; and the real throughput N ÷ (T ÷ 60) in packages/h, with N the packages created and T the configured duration in minutes. Lead time and throughput SHALL have two decimals.

#### Scenario: More packages than listed
- **WHEN** a run has more than 100 packages
- **THEN** the colour counts add up to all of them, and the lead time includes completed packages that are no longer listed

#### Scenario: Before the first completion
- **WHEN** no package has been completed
- **THEN** the average lead time reads "—"

#### Scenario: Throughput
- **WHEN** a run with T = 150 minutes has created 86 packages
- **THEN** the real throughput reads 34.40 packages/h

### Requirement: Tracking without a connection
While the UI has no connection to the backend, the view SHALL say so and mark what it shows of a run as possibly out of date. Once connected again it SHALL show the current state.

#### Scenario: Connection lost during a run
- **WHEN** the connection is lost while packages are shown
- **THEN** they stay, marked as possibly out of date, until current data or the end of the run arrives
