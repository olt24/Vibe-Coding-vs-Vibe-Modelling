# Spec Delta

## ADDED Requirements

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

## REMOVED Requirements

### Requirement: Message after a run ended
**Reason**: The results page exists now, so the button is no longer hidden; the behaviour is restated as "Banner after a run ended".
**Migration**: Use the requirement "Banner after a run ended".
