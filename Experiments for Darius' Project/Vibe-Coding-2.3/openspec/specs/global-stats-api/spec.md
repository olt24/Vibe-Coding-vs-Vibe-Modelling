# global-stats-api Specification

## Purpose
Defines the line-wide statistics record (health score and cumulative totals) that the backend stores and exposes to the UI.

## Requirements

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

### Requirement: Live statistics
`GET /api/stats` SHALL return the current `healthScore`, `totalCo2Emissions` and `totalEnergyConsumption`, so that totals and health score changes caused by messages and maintenance dates are visible.

#### Scenario: After a recorded pass
- **WHEN** one pass of the recorded line data has been processed into freshly started machines
- **THEN** the response holds `totalCo2Emissions` 41000.0, `totalEnergyConsumption` 109.21 and `healthScore` -1

#### Scenario: After maintenance dates
- **WHEN** maintenance dates giving a score of 50 are applied to the only participating machine
- **THEN** the response holds `healthScore` 50
