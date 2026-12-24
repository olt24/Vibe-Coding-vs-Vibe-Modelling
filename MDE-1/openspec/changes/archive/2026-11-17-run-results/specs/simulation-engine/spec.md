# Spec Delta

## ADDED Requirements

### Requirement: Energy at every minute
The engine SHALL record its cumulative total energy over all machines at every full simulated minute (the value at minute 0 being 0), and SHALL expose the number of recorded minutes and the cumulative total at any recorded minute. Recording SHALL not change any other result of the engine.

#### Scenario: Cumulative and monotone
- **WHEN** the engine has been advanced past several minutes
- **THEN** the recorded totals do not decrease from minute to minute and the last one does not exceed the total energy

#### Scenario: Same as a shorter run
- **WHEN** the total recorded at minute m is compared with the total energy of an engine advanced to exactly m minutes
- **THEN** the two are equal

#### Scenario: Out of range
- **WHEN** a minute beyond the recorded minutes is requested
- **THEN** the request is rejected
