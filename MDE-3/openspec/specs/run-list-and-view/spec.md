# run-list-and-view Specification

## Purpose
Lets users browse the stored simulation runs and read the parameters and results of one run, and offers the results of a run that has just ended.

## Requirements

### Requirement: Run list
The application SHALL have a page "Runs", reachable from the navigation, that lists the stored runs newest first (highest ID first) with name, start time, real duration and a parameter summary of the form "s = 20, g = 1.5, 2 machines with m ≠ 1.0", where s is the speed multiplier, g the package generation interval and the number counts the machines whose multiplier is not 1.0.

#### Scenario: Newest first
- **WHEN** three runs are stored
- **THEN** the list shows them with the highest ID first

#### Scenario: Parameter summary
- **WHEN** a run has speed 20, interval 1.5 and only VacuumGripper01 at 2.0
- **THEN** its summary reads "s = 20, g = 1.5, 1 machines with m ≠ 1.0"

### Requirement: Paged loading
The run list SHALL show 50 runs at a time and a "Show more" button SHALL add 50 more; it SHALL load only the runs of the shown window and never all runs, and it SHALL be usable within 3 seconds with 20,000 stored runs.

#### Scenario: First page
- **WHEN** 120 runs are stored and the page opens
- **THEN** 50 runs are shown and "Show more" is offered

#### Scenario: Show more
- **WHEN** "Show more" is pressed
- **THEN** 100 runs are shown, and after another press all 120 and no "Show more"

#### Scenario: Many runs
- **WHEN** 20,000 runs are stored
- **THEN** the first page is available within 3 seconds

### Requirement: Opening a run
Selecting a run in the list SHALL open its results page at `gui/RunView/<id>`.

#### Scenario: Selection
- **WHEN** the run with ID 7 is selected
- **THEN** the page `gui/RunView/7` is opened

### Requirement: Run parameters
The results page of a run SHALL show the run's parameters: T in minutes, the speed multiplier, the package generation interval and the six machine multipliers by machine name in process order.

#### Scenario: Parameters
- **WHEN** the page of a run with T = 150 minutes, speed 2, interval 1.0 and VacuumGripper01 at 2.0 is opened
- **THEN** it shows these values with the machine names

### Requirement: Run results
The results page of a run SHALL show its stored results: expected and generated packages, estimated and real throughput, estimated and real time per package, packages per hour, total energy, energy per package (total divided by generated, 0 if none) and for each machine its energy, overheating counter and processed steps. It SHALL state that completed packages, packages per colour and lead time are not available for finished runs.

#### Scenario: Results
- **WHEN** the page of a finished run is opened
- **THEN** it shows its stored results and the note about the unavailable figures

#### Scenario: Energy per package
- **WHEN** a run generated 0 packages
- **THEN** its energy per package is 0

### Requirement: Run not found
For a run ID that does not exist the results page SHALL show the message "Run not found" and SHALL NOT fail.

#### Scenario: Unknown run
- **WHEN** the page `gui/RunView/999999` is opened and no such run exists
- **THEN** it shows "Run not found"

### Requirement: Running run
While a run is still running its results page SHALL say so.

#### Scenario: Active run
- **WHEN** the page of a run that is still running is opened
- **THEN** it says that the run is still running

### Requirement: Offer to open the results
The "Open results" button of the run banner SHALL be shown for the last ended run and open its results page, and when a run ends while a page is open the application SHALL offer once, in a dialog, to open its results.

#### Scenario: Banner button
- **WHEN** run 7 was the last to end
- **THEN** the banner shows "Open results" and it opens `gui/RunView/7`

#### Scenario: Dialog
- **WHEN** a run ends while a page is open
- **THEN** a dialog offers to open its results once, and closing it does not show it again for that run
