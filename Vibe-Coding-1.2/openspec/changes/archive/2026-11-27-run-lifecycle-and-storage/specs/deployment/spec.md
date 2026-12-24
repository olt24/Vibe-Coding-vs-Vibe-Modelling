# Spec Delta

## ADDED Requirements

### Requirement: Time to store a run when stopping
When the system is stopped, the deployment SHALL give the backend at least 2 minutes to finish before it is killed, so that an active run, however large, can be stored.

#### Scenario: Down during a run
- **WHEN** `docker compose down` stops the system while a run is active, and the system is started again
- **THEN** the run is stored with its end time and results
