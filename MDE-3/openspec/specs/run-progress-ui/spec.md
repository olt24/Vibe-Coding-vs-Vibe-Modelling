# run-progress-ui Specification

## Purpose
Shows an active simulation run, its progress and its end on every page of the application.

## Requirements

### Requirement: Run banner on every page
While a run is active, every page SHALL show a banner saying that a run is active, with the run's progress, without the user opening any particular page.

#### Scenario: Banner on pages
- **WHEN** a run is active
- **THEN** the banner is visible on the Monitoring page and on the Simulation page

#### Scenario: No run
- **WHEN** no run is active and none has ended
- **THEN** no banner is shown

### Requirement: Progress details
The progress SHALL show the elapsed and the total simulated time in minutes and seconds, the percentage done as elapsed divided by total times 100 rounded down, the expected, generated and completed packages and the number of overheating events.

#### Scenario: Half way
- **WHEN** a run with a total of 600 simulated seconds has 300 elapsed
- **THEN** the progress shows 5 min 0 s of 10 min 0 s and 50 %

#### Scenario: Rounded down
- **WHEN** 2 of 3 simulated seconds have elapsed
- **THEN** the percentage is 66

#### Scenario: Package figures
- **WHEN** the run has 24 expected, 12 generated and 10 completed packages and 2 overheating events
- **THEN** the progress shows these four numbers

### Requirement: Progress bar
The progress SHALL include a bar that fills in proportion to the percentage and grows while the run advances.

#### Scenario: Growing bar
- **WHEN** the percentage rises from 25 to 75
- **THEN** the filled part of the bar grows accordingly

### Requirement: Full-size progress on the Simulation page
The Simulation page SHALL show the same progress block as the banner in full size.

#### Scenario: Simulation page
- **WHEN** a run is active and the Simulation page is open
- **THEN** it shows the progress block with the same figures as the banner

### Requirement: Run ended message
When a run has ended and none is active, the banner SHALL say which run ended and offer to dismiss the message and, once a results page exists, a button "Open results" that opens the results of the last ended run at `gui/RunView/<id>`. Until the results page exists the button SHALL be hidden.

#### Scenario: Ended
- **WHEN** a run ends
- **THEN** the banner says that run has ended and can be dismissed

#### Scenario: Results link
- **WHEN** the results page is available and run 7 was the last to end
- **THEN** the button opens `gui/RunView/7`

#### Scenario: Button hidden for now
- **WHEN** the results page does not exist yet
- **THEN** the button is not shown

### Requirement: Live updates
The banner and the progress SHALL follow the status of the run control without reloading the page.

#### Scenario: Update
- **WHEN** the status of the run control changes
- **THEN** the displayed figures change with it
