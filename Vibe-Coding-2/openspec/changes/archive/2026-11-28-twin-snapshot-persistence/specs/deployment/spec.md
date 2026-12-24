# Spec Delta

## ADDED Requirements

### Requirement: Stored data survives restarts
The backend of the Compose system SHALL keep its database in a named volume mounted at `/data`. `docker compose down` SHALL keep the data, so that the next start resumes from it; `docker compose down -v` SHALL delete it. `README.md` SHALL say so.

#### Scenario: Restart
- **WHEN** the system is stopped with `docker compose down` and started again without the replay source
- **THEN** `GET /api/twins` shows the state and attribute values it showed before

#### Scenario: Start from empty
- **WHEN** the system is stopped with `docker compose down -v` and started again
- **THEN** the twins start with their initial values
