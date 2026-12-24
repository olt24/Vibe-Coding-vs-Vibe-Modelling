# run-progress Specification

## Purpose

Tells users on every page whether a simulation run is active, how far it has advanced, and when it has ended.

## Requirements

### Requirement: Active run on every page
While a run is active, every page SHALL show a banner saying that a run is active, and SHALL remove it when the run ends, without a reload.

#### Scenario: Run in progress
- **WHEN** a run is active and a user looks at the monitoring page or the simulation page
- **THEN** the banner says that the run is active

#### Scenario: No run
- **WHEN** no run is active
- **THEN** no page says that a run is active

### Requirement: Progress of the active run
The banner SHALL show elapsed and total simulated time in minutes and seconds, the percentage done as elapsed ÷ total × 100 rounded down, a progress bar of that length, expected, generated and completed packages and overheating events, following the run without a reload.

#### Scenario: Half way
- **WHEN** 150 s of 300 s have been simulated
- **THEN** the banner shows "2 min 30 s" of "5 min 0 s", 50 % and a half filled bar

#### Scenario: Just before the end
- **WHEN** 299 s of 300 s have been simulated
- **THEN** it shows 99 %

#### Scenario: Counts
- **WHEN** the run has generated, completed and overheated
- **THEN** the shown counts are those of the run

### Requirement: Progress on the simulation page
The simulation page SHALL additionally show the progress block in full size while a run is active.

#### Scenario: Watching a run
- **WHEN** a user starts a run on the simulation page
- **THEN** the page shows the progress block below the buttons until the run ends

### Requirement: Ended run
When no run is active and a run has ended, every page SHALL show a message naming the run that ended last, with a button "Open results" that opens the view of that run.

#### Scenario: A run ends
- **WHEN** the active run ends
- **THEN** the banner is replaced by a message that this run has ended

#### Scenario: Nothing has ended yet
- **WHEN** no run was ever ended
- **THEN** there is no such message

#### Scenario: Opening the results
- **WHEN** a user presses "Open results"
- **THEN** the view of the ended run opens

### Requirement: Results offered when a run ends
When a run that a user's application saw active ends, it SHALL offer once, in a dialog, to open the results of that run.

#### Scenario: Watching a run end
- **WHEN** the active run ends while the application is open
- **THEN** a dialog offers to open its results

#### Scenario: Offer answered
- **WHEN** the user opens the results or declines
- **THEN** the dialog does not come back for that run, also on other pages

#### Scenario: Run that ended before
- **WHEN** a user opens the application after a run has ended
- **THEN** no dialog appears
