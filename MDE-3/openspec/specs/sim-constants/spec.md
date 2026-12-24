# sim-constants Specification

## Purpose
Provides the SRS constants and the machine names in process order under their exact SRS identifiers, so that simulation, ingestion and UI code share one source of truth.

## Requirements

### Requirement: SRS constants
The system SHALL provide the constants of SRS Table 1.3 under the exact names `IDLE_ENERGY_USAGE` (24), `ACTIVE_ENERGY_USAGE` (120), `RESTART_ENERGY_USAGE` (60), `HEAT_THRESHOLD` (20), `COOLING_INTERVAL_MS` (180000), `OVERHEAT_TIMEOUT` (30000), `RESTART_TIME` (5000), `MAX_PACKETS` (100), `K` (5) and `PREDICTION_RANDOM_SAMPLES` (1000).

#### Scenario: Constant values
- **WHEN** a constant is read
- **THEN** it has the value of Table 1.3, with simulated-time constants in milliseconds

### Requirement: Machine names in process order
The system SHALL provide the six machine names `SortingLine01`, `VacuumGripper02`, `ConveyorBelt01`, `VacuumGripper01`, `MultiProcessing01`, `HighBay01` in exactly this order.

#### Scenario: Process order
- **WHEN** the machine list is read
- **THEN** it contains the six names in the order of SRS Table 1.2
