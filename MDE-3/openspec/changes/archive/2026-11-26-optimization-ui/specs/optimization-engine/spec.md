# Spec Delta

## MODIFIED Requirements

### Requirement: Model
The model SHALL contain `enum Goal` (MAX_PACKAGES_PER_HOUR, MIN_ENERGY_PER_HOUR, MIN_ENERGY_PER_PACKAGE), the class `OptimizationRequest` (runId and the flags fixG and fixM per machine), the class `Suggestion` (goal, T as days/hours/minutes, speedMultiplier, packageGenerationInterval, the six machinePowerMultipliers in process order and the requestId of the request it belongs to), a composition from the request to its suggestions, and the singleton `OptimizationService` with the attribute lastRequestId, the ID of the request that the latest successful `requestSuggestions` call created (0 if none), and the methods `requestSuggestions` and `discardRequest`.

#### Scenario: Generated types
- **WHEN** the backend is built
- **THEN** the commands `RequestSuggestions` and `DiscardRequest` and the types of the model exist and the schema check prints nothing

### Requirement: Request command
`requestSuggestions` SHALL create one `OptimizationRequest` with exactly three `Suggestion`s, one per goal, set the requestId of each suggestion to the ID of the request and set lastRequestId of the singleton to that ID. A request for an unknown run ID SHALL create nothing, SHALL leave lastRequestId unchanged and SHALL log.

#### Scenario: Request
- **WHEN** `requestSuggestions` is called for a stored run
- **THEN** one `OptimizationRequest` with three `Suggestion`s exists, one per goal, each suggestion's requestId and the singleton's lastRequestId are the ID of the request

#### Scenario: Unknown run
- **WHEN** `requestSuggestions` is called with an unknown run ID
- **THEN** nothing is created and lastRequestId is unchanged
