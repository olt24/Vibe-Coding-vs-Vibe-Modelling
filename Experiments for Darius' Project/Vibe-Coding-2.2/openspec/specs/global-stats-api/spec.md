# global-stats-api Specification

## Purpose
Defines the persisted global statistics of the production line and the GET /api/stats endpoint that serves them.

## Requirements

### Requirement: Global statistics persisted
The system SHALL keep exactly one `global_stats` row in H2, created at startup from `schema.sql`, with `healthScore` -1 (unknown), `totalCo2Emissions` 0 and `totalEnergyConsumption` 0.

#### Scenario: Initial row
- **WHEN** the backend has just started
- **THEN** the table `global_stats` holds one row with those initial values

### Requirement: Stats endpoint
The system SHALL serve `GET /api/stats` as JSON with the fields `healthScore`, `totalCo2Emissions` and `totalEnergyConsumption`, read from the persisted row.

#### Scenario: Fresh start
- **WHEN** `GET /api/stats` is requested without credentials after startup
- **THEN** the response is 200 with `healthScore` -1, `totalCo2Emissions` 0 and `totalEnergyConsumption` 0
