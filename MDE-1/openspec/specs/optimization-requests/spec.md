# optimization-requests Specification

## Purpose

Defines the stored optimization requests with their suggestions and the commands that create and discard them.

## Requirements

### Requirement: Request with three suggestions
The service SHALL provide `requestSuggestions(runId, fixG, fixM…)` with the six flags in process order; it SHALL create exactly one `OptimizationRequest` for the run with exactly three `Suggestion` objects, one per goal, each with the goal, T (days, hours, minutes), the speed multiplier, g and the six multipliers in process order.

#### Scenario: Request
- **WHEN** suggestions are requested for an existing run
- **THEN** one request with three suggestions, one for each goal, exists

### Requirement: Unknown run
For a run ID that does not exist the command SHALL create nothing and SHALL log the request.

#### Scenario: Unknown run
- **WHEN** suggestions are requested for an unknown run ID
- **THEN** no request and no suggestion is created

### Requirement: Discard
`discardRequest(requestId)` SHALL delete the suggestions of the request first and then the request itself, and SHALL ignore an unknown ID.

#### Scenario: Discard
- **WHEN** a request is discarded
- **THEN** neither the request nor its suggestions exist any more

### Requirement: Start-up clean-up
At start-up all leftover requests and suggestions SHALL be deleted, also after a restart in which they are not loaded.

#### Scenario: Restart
- **WHEN** the application starts and requests exist
- **THEN** they are deleted
