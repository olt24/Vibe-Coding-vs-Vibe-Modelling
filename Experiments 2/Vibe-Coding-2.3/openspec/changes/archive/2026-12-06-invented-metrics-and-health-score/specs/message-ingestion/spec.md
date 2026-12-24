# Spec Delta

## ADDED Requirements

### Requirement: Throughput without loss
The backend SHALL process messages at least as fast as the recorded line produces them at its peak, 416 messages per second, without losing any accepted message.

#### Scenario: Full recorded pass at speed
- **WHEN** all 31,911 recorded messages are submitted as fast as possible
- **THEN** every message is processed, the per-machine counters match the recorded counts, and the rate is well above 416 messages per second
