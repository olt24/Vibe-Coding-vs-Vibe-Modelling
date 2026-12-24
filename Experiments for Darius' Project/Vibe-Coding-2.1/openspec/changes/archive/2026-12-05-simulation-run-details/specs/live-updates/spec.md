# Spec Delta

## ADDED Requirements

### Requirement: Log windows reach the views
The UI SHALL pass every pushed `simulationLog` window on to the open views, and SHALL let them load a run again after each reconnect.

#### Scenario: Reconnect
- **WHEN** the connection is made again while run details are open
- **THEN** their logs are loaded again
