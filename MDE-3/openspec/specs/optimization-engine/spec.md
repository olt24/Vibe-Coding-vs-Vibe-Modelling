# optimization-engine Specification

## Purpose
Computes suggested simulation parameters from the stored runs and offers them through request and discard commands.

## Requirements

### Requirement: Candidates
`Optimizer.suggest` SHALL create `PREDICTION_RANDOM_SAMPLES` = 1000 candidates. Each candidate SHALL copy T (days, hours, minutes) and s of the run. g SHALL be the run's value if fixed, otherwise uniform in [1.0, 5.0] rounded to one decimal; each machine multiplier m SHALL likewise be the run's value if fixed, otherwise uniform in [0.5, 2.0] rounded to one decimal. The random numbers SHALL come from `SharedRandom`.

#### Scenario: Fixed g
- **WHEN** g is fixed
- **THEN** every suggestion has the g of the run, the T and s of the run, and six m in [0.5, 2.0] with one decimal

#### Scenario: Reproducible
- **WHEN** two calls use a random source with the same fixed seed and the same index
- **THEN** both return the same suggestions

### Requirement: Nearest runs
For each candidate the optimizer SHALL select the `K` = 5 stored runs whose vector (g and the multipliers of SortingLine01, ConveyorBelt01, VacuumGripper01, VacuumGripper02, MultiProcessing01, HighBay01) has the smallest Euclidean distance to the candidate; ties SHALL go to the lower run ID. Every stored run with a vector SHALL count, finished or not. With fewer than K runs all of them SHALL be used.

#### Scenario: Ties
- **WHEN** two stored runs have the same distance and only one more place is free
- **THEN** the run with the lower ID is selected

#### Scenario: Few runs
- **WHEN** only three runs are indexed
- **THEN** all three are used for every candidate

### Requirement: Predictions
The predicted packages per hour and energy per hour of a candidate SHALL be the means over its selected runs of generatedPackages / T and totalEnergy / T, with T in hours as configured for each run. The predicted energy per package SHALL be the energy per hour divided by the packages per hour, or 0 if the packages per hour are 0. With no stored run all predictions SHALL be 0.

#### Scenario: Two runs
- **WHEN** the selected runs generated 60 packages in 3 hours and 45 packages in 1.5 hours
- **THEN** the predicted packages per hour are 25 (the mean of 20 and 30)

#### Scenario: No runs
- **WHEN** the index is empty
- **THEN** all predictions are 0

### Requirement: Best candidate per goal
The optimizer SHALL return one suggestion per goal: the candidate with the most predicted packages per hour, the least predicted energy per hour and the least predicted energy per package. Ties SHALL go to the earlier candidate.

#### Scenario: Empty index
- **WHEN** the index is empty
- **THEN** all three goals return the first candidate

### Requirement: Run index
`RunIndex` SHALL hold, for every stored run, its ID, vector, generated packages, total energy and T in hours. It SHALL be loaded from the stored runs at start-up and updated when `RunStore.createRun` creates a run (generated packages 0, total energy 0) and when `RunStore.finishRun` completes it.

#### Scenario: Run created and finished
- **WHEN** a run is created and then finished with 86 generated packages and 731.1 Wh
- **THEN** the index holds one entry for it, first with 0 and 0, then with 86 and 731.1

#### Scenario: Start-up
- **WHEN** the index is loaded from a database with three stored runs
- **THEN** it holds three entries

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

### Requirement: Discard and clean-up
`discardRequest` SHALL delete the suggestions of the request and then the request. At start-up all leftover requests SHALL be deleted.

#### Scenario: Discard
- **WHEN** the request is discarded
- **THEN** neither the request nor its suggestions exist any more

#### Scenario: Start-up
- **WHEN** the application starts with two leftover requests
- **THEN** no request and no suggestion exists afterwards

### Requirement: Speed with many runs
With 20,000 entries in the index `Optimizer.suggest` SHALL complete within 10 seconds.

#### Scenario: Scale
- **WHEN** the index holds 20,000 entries
- **THEN** `suggest` returns in under 10 seconds
