# Spec Delta

## ADDED Requirements

### Requirement: Stored data survives a restart
In the deployment the backend's database SHALL live in a Docker volume mounted at `/data`. Stored data MUST survive stopping, removing and recreating the containers, until the user removes the volumes. (DAT-1)

#### Scenario: Down and up
- **WHEN** the system is stopped with `docker compose down` and started again without the replay
- **THEN** the live twins have the state and attribute values they had before

#### Scenario: Volumes removed
- **WHEN** the system is stopped with `docker compose down -v` and started again without the replay
- **THEN** the live twins have their initial values
