# optimization-service Specification

## Purpose

Defines how FT-DT suggests simulation parameters for three goals from the stored runs (SRS OPT-3), and the request that returns the suggestions.

## Requirements

### Requirement: Optimization request
`POST /api/runs/{id}/optimize` with `{"fixG": boolean, "fixedMachines": [machine names]}` SHALL answer with the run's `runId` and, under `suggestions`, one entry for each of `MAX_PACKAGES_PER_HOUR`, `MIN_ENERGY_PER_HOUR` and `MIN_ENERGY_PER_PACKAGE`, all computed in this one request. Any stored run SHALL do as the basis, and the request SHALL store nothing.

#### Scenario: Acceptance case AC-9
- **WHEN** at least one run is stored and suggestions are requested with g fixed
- **THEN** there are three suggestions, each with T, s and g of the run, and every m in [0.5, 2.0] with one decimal

#### Scenario: Run without results
- **WHEN** suggestions are requested from an active or interrupted run
- **THEN** they are given

### Requirement: Contents of a suggestion
Each suggestion SHALL hold the full `parameters` in the form a run is started with, and `predictedPackagesPerHour`, `predictedEnergyPerHour` (Wh) and `predictedEnergyPerPackage` (Wh).

#### Scenario: Suggestion can start a run
- **WHEN** the parameters of a suggestion are sent to start a run
- **THEN** they are accepted

### Requirement: Refused requests
An ID that no run has, also one that is not a whole number, SHALL be answered with 404 `{"message": "Run not found"}`. A body that is not exactly such an object, or names an unknown machine, SHALL be answered with 400, and a body not sent as JSON with 415, each with a `message`. A request of a page of another origin SHALL be refused with 403.

#### Scenario: Unknown run
- **WHEN** suggestions are requested for run 999999 or `abc`
- **THEN** the answer is 404 with "Run not found"

#### Scenario: Unknown machine
- **WHEN** `fixedMachines` names `Oven01`
- **THEN** the answer is 400 with a message

#### Scenario: Malformed body
- **WHEN** a field is missing, unknown or of another type
- **THEN** the answer is 400 with a message

### Requirement: Candidates
For each request FT-DT SHALL create 1000 candidates (`PREDICTION_RANDOM_SAMPLES`). Each SHALL copy T, as days, hours and minutes, and s of the run. g if `fixG`, and the m of each machine in `fixedMachines`, SHALL be the run's.

#### Scenario: Fixed values
- **WHEN** g and two machines are fixed
- **THEN** every candidate has the run's three values, and T and s of the run

### Requirement: Free values
Every value that is not fixed SHALL be drawn uniformly, g from [1.0, 5.0] and m from [0.5, 2.0], and rounded to one decimal. Draws SHALL come from the one shared random generator, candidate after candidate, in the order g, SortingLine01, ConveyorBelt01, VacuumGripper01, VacuumGripper02, MultiProcessing01, HighBay01, with none for a fixed value.

#### Scenario: Ranges
- **WHEN** two machines are fixed
- **THEN** g and the other four m vary over their whole ranges and no further, with one decimal

#### Scenario: Draw order
- **WHEN** the generator gives known numbers
- **THEN** they become the free values in that order

#### Scenario: Everything fixed
- **WHEN** g and all six machines are fixed
- **THEN** every suggestion has the run's parameters, and no number is drawn

### Requirement: Nearest runs
For each candidate FT-DT SHALL select the 5 stored runs (`K`) whose parameter vector has the smallest Euclidean distance to the candidate's, or all runs if there are fewer. Every stored run counts, whether or not it ran to the end. Distances SHALL be compared exactly, on whole tenths, and of equally distant runs the one with the lower ID comes first (PLAN.md I-14).

#### Scenario: Hand-computed neighbours
- **WHEN** more than 5 runs are stored at known distances from a candidate
- **THEN** its prediction is over exactly the 5 nearest

#### Scenario: Equal distances
- **WHEN** two runs at the same distance compete for the fifth place
- **THEN** the one with the lower ID is selected

#### Scenario: Fewer than five
- **WHEN** only 2 runs are stored
- **THEN** every prediction is over both

### Requirement: Predictions
Predicted packages per hour SHALL be the mean over the selected runs of generated packages ÷ T, and predicted energy per hour the mean of total energy ÷ T, with each run's own configured T in hours. Predicted energy per package SHALL be predicted energy per hour ÷ predicted packages per hour, or 0 if that is 0.

#### Scenario: Each run's own duration
- **WHEN** the neighbours are a run of T = 60 min with 30 packages and one of T = 120 min with 120
- **THEN** predicted packages per hour is 45

#### Scenario: Stopped run
- **WHEN** a neighbour of T = 600 min was stopped early with 50 packages
- **THEN** it counts with 5 packages per hour

### Requirement: Predictions without results
A selected run without results SHALL count as 0 packages and 0 energy (PLAN.md I-14). Without a stored run all predictions SHALL be 0.

#### Scenario: Run without results
- **WHEN** a neighbour is active or interrupted
- **THEN** it counts as 0 packages and 0 energy per hour

#### Scenario: No stored run
- **WHEN** there is no stored run to select from
- **THEN** all predictions are 0

### Requirement: Best candidate per goal
For each goal FT-DT SHALL return the candidate with the most predicted packages per hour, the least predicted energy per hour, or the least predicted energy per package. Predictions SHALL be compared without rounding, and of candidates with an equal prediction the earlier one wins.

#### Scenario: Best of each goal
- **WHEN** the candidates' predictions differ
- **THEN** each goal gets the candidate that is best for it

#### Scenario: Tie
- **WHEN** several candidates share the best prediction of a goal
- **THEN** the goal gets the first of them

#### Scenario: Equal means of different figures
- **WHEN** one candidate's neighbours of T = 150 min have 80, 80, 80, 80 and 84 packages, and a later one's 80, 81, 81, 81 and 81
- **THEN** their predictions are equal, and the earlier candidate wins

### Requirement: Optimization time
A request SHALL complete within 10 s with 20,000 stored runs (PER-4). It SHALL read the stored runs with one query, however many there are, keeping per candidate only the 5 nearest while reading.

#### Scenario: 20,000 runs
- **WHEN** suggestions are requested with 20,000 stored runs
- **THEN** the answer arrives within 10 s
