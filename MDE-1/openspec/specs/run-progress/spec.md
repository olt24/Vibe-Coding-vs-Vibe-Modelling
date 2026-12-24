# run-progress Specification

## Purpose

Defines how the state and the progress of a simulation run are shown: a banner on every page that says a run is active or has ended, and a progress block with the figures of SIM-7, also shown in full size on the Simulation page.

## Requirements

### Requirement: Banner on every page
The application SHALL show a run banner on every page, in the navigation container, while a simulation run is active.

#### Scenario: Run active
- **WHEN** a run is active and the user is on the Monitoring page or on the Simulation page
- **THEN** the banner says that a run is active and shows its progress

#### Scenario: No run
- **WHEN** no run is active and no run has ended
- **THEN** the banner shows nothing

### Requirement: Progress figures
The progress SHALL show the elapsed and the total simulated time in minutes and seconds, the percentage done, the expected, generated and completed packages, and the overheating events, together with a bar that fills with the percentage.

#### Scenario: Half way
- **WHEN** a run is active with 150 of 300 simulated seconds elapsed
- **THEN** the progress shows 50 %, elapsed 02:30 and total 05:00 and a bar filled to half

#### Scenario: Package figures
- **WHEN** the singleton reports 10 expected, 7 generated and 5 completed packages and 2 overheating events
- **THEN** the progress shows these four figures

### Requirement: Percentage rounded down
The percentage SHALL be the elapsed simulated seconds divided by the total simulated seconds times 100, rounded down, 0 if the total is 0 and never above 100.

#### Scenario: Rounding
- **WHEN** 1 of 3 simulated seconds have elapsed
- **THEN** the percentage is 33

### Requirement: Progress on the Simulation page
The Simulation page SHALL show the same progress in full size while a run is active.

#### Scenario: Full size block
- **WHEN** a run is active and the Simulation page is open
- **THEN** the page shows the progress block with the same figures as the banner

### Requirement: Banner after a run ended
When a run has ended the banner SHALL say which run ended, using the status message of the service, until a new run starts, and SHALL offer a button "Open results" that opens `gui/RunView/<lastEndedRunId>`.

#### Scenario: Run ended
- **WHEN** a run has ended and no run is active
- **THEN** the banner says that run `<lastEndedRunId>` ended, shows no progress and shows the button "Open results"

#### Scenario: Button opens the run
- **WHEN** the user presses "Open results" in the banner
- **THEN** the page `gui/RunView/<lastEndedRunId>` of the ended run is opened

### Requirement: Offer when a run ends
When a run that was seen active ends, every page SHALL show a dialog once that offers to open the results of that run; it SHALL not appear again for the same run after it was closed or used, and not for a run that had already ended before the page was opened.

#### Scenario: Run ends
- **WHEN** a run that was active while the page was open ends
- **THEN** a dialog offers to open the results of that run

#### Scenario: Dialog closed
- **WHEN** the user closes the dialog
- **THEN** it does not appear again for that run

#### Scenario: Page opened after the end
- **WHEN** a page is opened while no run is active and an earlier run has ended
- **THEN** no dialog is shown
