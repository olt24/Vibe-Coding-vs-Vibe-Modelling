# Spec Delta

## ADDED Requirements

### Requirement: Changes of schedules are announced
After every change of a schedule a `schedules` message without data SHALL be pushed, and open views of schedules SHALL load them again, as they SHALL after a reconnect.

#### Scenario: Created elsewhere
- **WHEN** a schedule is created through the API while the calendar is open
- **THEN** it appears without a reload
