# Spec Delta

## ADDED Requirements

### Requirement: Data survives restarts
The deployed backend SHALL keep its database in a volume, so that its data survives stopping, removing and recreating the containers. Only an explicit removal of the volumes, such as `docker compose down -v`, SHALL delete it.

#### Scenario: Down and up again
- **WHEN** the operator runs `docker compose down` and later starts the system again
- **THEN** the live twins have the states and attribute values of their latest snapshots

#### Scenario: Removing the volumes
- **WHEN** the operator runs `docker compose down -v` and starts the system without the replay
- **THEN** the live twins have their initial values
