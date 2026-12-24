# Spec Delta

## MODIFIED Requirements

### Requirement: Starting and stopping from the page
"Start run" SHALL start a run with the entered parameters and "Stop run and keep results" SHALL stop the active run, which is stored with its results. While a run is active "Start run" SHALL be disabled and the stop button enabled, and the page SHALL show the message of a rejected request.

#### Scenario: Starting
- **WHEN** a user changes parameters and starts a run
- **THEN** a run with exactly these parameters is stored and active

#### Scenario: A run is already active
- **WHEN** a start is requested although a run is active
- **THEN** the page shows that a run is already active and no further run starts

#### Scenario: Stopping
- **WHEN** a user stops the active run
- **THEN** the run ends and "Start run" is enabled again
