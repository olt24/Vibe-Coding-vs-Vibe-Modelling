# Spec Delta

## Purpose

Defines the line-wide statistics record (health score and cumulative totals) that the backend stores and exposes to the UI.

## ADDED Requirements

### Requirement: Initial global statistics
At startup the backend SHALL hold exactly one global statistics record with `healthScore` -1 (unknown), `totalCo2Emissions` 0 and `totalEnergyConsumption` 0.

#### Scenario: Values after a fresh start
- **WHEN** the backend has just started
- **THEN** the record holds healthScore -1, totalCo2Emissions 0 and totalEnergyConsumption 0

### Requirement: Read global statistics
The backend SHALL answer `GET /api/stats` with HTTP 200 and a JSON object with the fields `healthScore`, `totalCo2Emissions` and `totalEnergyConsumption` taken from the stored record.

#### Scenario: Stats requested
- **WHEN** a client sends `GET /api/stats` without credentials
- **THEN** the response is 200 with `{"healthScore": -1, "totalCo2Emissions": 0, "totalEnergyConsumption": 0}`
