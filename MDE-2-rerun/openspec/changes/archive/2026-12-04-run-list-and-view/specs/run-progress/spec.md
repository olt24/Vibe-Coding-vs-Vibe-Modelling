# Spec Delta

## MODIFIED Requirements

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

## ADDED Requirements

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
