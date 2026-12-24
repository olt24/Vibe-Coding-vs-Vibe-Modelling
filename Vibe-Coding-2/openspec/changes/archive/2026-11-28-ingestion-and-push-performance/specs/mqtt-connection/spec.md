# Spec Delta

## ADDED Requirements

### Requirement: Sustained load without loss
On a host with 4 CPU cores and 8 GB of memory that runs the system, the backend SHALL process at least 500 MQTT messages per second for 10 minutes without losing one (PER-1).

#### Scenario: Ten minutes at 500 per second
- **WHEN** the broker receives 300,000 messages at 500 per second while nothing else publishes
- **THEN** the backend's received count rises by exactly 300,000
