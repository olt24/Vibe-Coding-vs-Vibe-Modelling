# Spec Delta

## ADDED Requirements

### Requirement: Internal faults
A run whose engine fails unexpectedly SHALL end as FAILED with the reason `Internal error`, with none of its slots left running.

#### Scenario: Fault while running
- **WHEN** an unexpected error occurs inside a running run
- **THEN** the run ends FAILED with `Internal error` and reports its end
