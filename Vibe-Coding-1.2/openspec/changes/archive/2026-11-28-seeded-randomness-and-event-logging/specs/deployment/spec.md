# Spec Delta

## ADDED Requirements

### Requirement: Random seed through Compose
`compose.yaml` SHALL pass `FTDT_RANDOM_SEED`, from the environment or `.env`, to the backend. Without it the backend SHALL start with a random seed.

#### Scenario: Seed set
- **WHEN** `FTDT_RANDOM_SEED` is set and the system is started
- **THEN** the backend uses that seed

#### Scenario: Not set
- **WHEN** the variable is not set
- **THEN** the backend starts with a random seed
