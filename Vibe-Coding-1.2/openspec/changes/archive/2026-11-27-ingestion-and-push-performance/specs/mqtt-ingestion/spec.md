# Spec Delta

## ADDED Requirements

### Requirement: Sustained load
On one host with 4 CPU cores and 8 GB of memory that runs the whole system, the backend SHALL process at least 500 line messages per second for 10 minutes without losing one (PER-1).

#### Scenario: Ten minutes at 500 per second
- **WHEN** 300,000 line messages are published at 500 per second to the bundled broker, with the replay off and up to 5 monitoring views open
- **THEN** the backend's count of received messages rises by exactly 300,000
