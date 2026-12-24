# Spec Delta

## ADDED Requirements

### Requirement: Live statistics
`GET /api/stats` SHALL return the current `healthScore`, `totalCo2Emissions` and `totalEnergyConsumption`, so that totals and health score changes caused by messages and maintenance dates are visible.

#### Scenario: After a recorded pass
- **WHEN** one pass of the recorded line data has been processed into freshly started machines
- **THEN** the response holds `totalCo2Emissions` 41000.0, `totalEnergyConsumption` 109.21 and `healthScore` -1

#### Scenario: After maintenance dates
- **WHEN** maintenance dates giving a score of 50 are applied to the only participating machine
- **THEN** the response holds `healthScore` 50
