# Spec Delta

## ADDED Requirements

### Requirement: Simulated states on the monitoring page during a run
While a run is active, the schematic on the monitoring page SHALL colour the boxes by the states of the simulated twins instead of the live twins; when no run is active it SHALL show the live states again.

#### Scenario: Run active
- **WHEN** a run is active and the simulated twin of a machine is OVERHEATED while its live twin is IDLE
- **THEN** the box of the machine has the colour of OVERHEATED
