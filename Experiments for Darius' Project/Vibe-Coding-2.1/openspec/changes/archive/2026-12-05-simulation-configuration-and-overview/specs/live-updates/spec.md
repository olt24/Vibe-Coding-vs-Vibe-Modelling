# Spec Delta

## ADDED Requirements

### Requirement: Runs are kept current
The UI SHALL load all runs after each connect and apply `simulation` messages on top, over the same connection as machines and statistics.

#### Scenario: Run started elsewhere
- **WHEN** a run is started through the API while the overview is open
- **THEN** it appears in the list without a reload

#### Scenario: Backend restarted
- **WHEN** the backend is restarted
- **THEN** the UI shows the runs of the restarted backend
