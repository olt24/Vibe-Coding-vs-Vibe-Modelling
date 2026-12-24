# Spec Delta

## Purpose

Suggests run parameters that are predicted, from the stored runs, to give the most packages per hour, the least energy per hour or the least energy per package.

## ADDED Requirements

### Requirement: Candidates
For a run the system SHALL create `PREDICTION_RANDOM_SAMPLES` (1000) candidate parameter sets. Each copies the duration and speed multiplier of the run. Its g is the run's value if kept fixed, else drawn uniformly from [1.0, 5.0] and rounded to one decimal; each machine multiplier is the run's value if fixed, else drawn from [0.5, 2.0] likewise. The draws come from the shared random generator.

#### Scenario: Fixed interval
- **WHEN** suggestions are computed with g kept fixed
- **THEN** every suggestion has the run's g, T and s, and six multipliers in [0.5, 2.0] with one decimal

#### Scenario: Fixed seed
- **WHEN** the same computation is made twice with generators of the same fixed seed
- **THEN** both give the same suggestions

### Requirement: Nearest stored runs
For each candidate the system SHALL select the `K` (5) stored runs whose vector (g, multipliers of `SortingLine01`, `ConveyorBelt01`, `VacuumGripper01`, `VacuumGripper02`, `MultiProcessing01`, `HighBay01`) has the smallest Euclidean distance to the candidate's, equal distances by ascending run ID, and all of them if fewer are stored. Every stored run counts, whether or not it ran to the end.

#### Scenario: Equal distances
- **WHEN** more runs lie at the same distance than there are places left among the K
- **THEN** those with the lower IDs are taken

### Requirement: Predictions
The system SHALL predict packages per hour and energy per hour as the means over the selected runs of generated packages ÷ T and total energy ÷ T, T in hours as configured for each run, and energy per package as their quotient, 0 if no packages are predicted. Without stored runs all predictions are 0.

#### Scenario: Mean of the selected runs
- **WHEN** a candidate selects a run with 30 packages in 1 h and one with 60 packages in 2 h
- **THEN** 30 packages per hour are predicted

#### Scenario: No stored run
- **WHEN** no run is stored
- **THEN** all predictions are 0

### Requirement: Best candidate per goal
The system SHALL suggest for each goal (most packages per hour, least energy per hour, least energy per package) the candidate with the best prediction, the earlier one among equals.

#### Scenario: All equal
- **WHEN** all candidates have the same predictions
- **THEN** all three goals suggest the first candidate

### Requirement: Index of the stored runs
The system SHALL keep an index of all stored runs in memory, complete after a start of the backend and current when a run is created or finished, and compute suggestions from it without reading runs from the database.

#### Scenario: After a restart
- **WHEN** the backend has started with stored runs
- **THEN** all of them are in the index

#### Scenario: A run finishes
- **WHEN** a run is finished
- **THEN** the next computation uses its results

#### Scenario: Many runs
- **WHEN** 20,000 runs are in the index
- **THEN** a computation takes less than 10 s

### Requirement: Suggestion requests
A request for suggestions for a stored run SHALL create one request holding the run's ID, what was kept fixed and exactly three suggestions, one per goal, and return the request's ID. Discarding a request removes it with its suggestions, and a start of the backend removes all of them. For a run that does not exist nothing is created and the request is logged.

#### Scenario: Requesting
- **WHEN** suggestions are requested for a stored run
- **THEN** one request with three suggestions exists and its ID is returned

#### Scenario: Unknown run
- **WHEN** suggestions are requested for a run ID that does not exist
- **THEN** nothing is created and 0 is returned

#### Scenario: Discarding
- **WHEN** a request is discarded
- **THEN** neither it nor its suggestions exist

#### Scenario: Leftovers
- **WHEN** the backend starts
- **THEN** no request and no suggestion is left
