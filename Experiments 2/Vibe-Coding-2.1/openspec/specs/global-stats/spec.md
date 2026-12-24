# global-stats Specification

## Purpose

Holds the single global statistics record of the production site (health score, total CO2 emissions and total energy consumption) and makes it readable over the API.

## Requirements

### Requirement: Single global statistics record
The backend SHALL hold exactly one global statistics record with a unique system-generated identifier and the attributes `healthScore` (-1 when unknown), `totalCo2Emissions` (g) and `totalEnergyConsumption` (kWh) (DAT-1, Table 5.1).

#### Scenario: Initial values
- **WHEN** the backend has just started
- **THEN** exactly one record exists with `healthScore` -1, `totalCo2Emissions` 0 and `totalEnergyConsumption` 0

### Requirement: Global statistics are readable
The backend SHALL answer `GET /api/stats` with HTTP 200 and a JSON object with the fields `healthScore`, `totalCo2Emissions` and `totalEnergyConsumption` holding the persisted values.

#### Scenario: Read after start
- **WHEN** `GET /api/stats` is called without credentials right after start
- **THEN** the response is HTTP 200 with `healthScore` -1, `totalCo2Emissions` 0 and `totalEnergyConsumption` 0

#### Scenario: Persisted values are served
- **WHEN** the stored record changes and `GET /api/stats` is called
- **THEN** the response shows the stored values
