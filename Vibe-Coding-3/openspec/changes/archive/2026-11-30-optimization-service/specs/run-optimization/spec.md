# Spec Delta

## Purpose

Suggests simulation parameters for a stored run, predicted from the results of the stored runs.

## ADDED Requirements

### Requirement: Optimization API
`POST /api/runs/{id}/optimize` with `{"fixG": boolean, "fixedMachines": [machine names]}` SHALL answer with `suggestions`: one for each of the goals `MAX_PACKAGES_PER_HOUR`, `MIN_ENERGY_PER_HOUR` and `MIN_ENERGY_PER_PACKAGE`, in this order. Each MUST hold its `goal`, the full `parameters` as a start takes them, and the `predictions` `packagesPerHour`, `energyPerHourWh` and `energyPerPackageWh`. The request changes no stored data. (OPT-3)

#### Scenario: Three suggestions
- **WHEN** suggestions are requested for a stored run
- **THEN** the answer holds the three goals, each with parameters that a start accepts and with three predictions

#### Scenario: Nothing changes
- **WHEN** suggestions have been computed
- **THEN** the stored runs are as before

### Requirement: Unusable optimization requests
An ID that is no stored run's, also one that is not a number, MUST be answered 404 with `{"message": "Run not found"}`. A body that is not a JSON object with exactly a boolean `fixG` and an array `fixedMachines` of machine names MUST be answered 400 with a message, and so MUST an unknown machine name. A request that is not `application/json` is refused.

#### Scenario: Unknown run
- **WHEN** suggestions are requested for run `999999` or `abc`
- **THEN** the answer is 404 with "Run not found"

#### Scenario: Unknown machine
- **WHEN** `fixedMachines` names a machine that does not exist
- **THEN** the answer is 400

#### Scenario: Unusable body
- **WHEN** the body is missing, is no JSON object, lacks a field, has another field or has a value of the wrong type
- **THEN** the answer is 400

#### Scenario: Not JSON
- **WHEN** the request is sent as `text/plain`
- **THEN** it is refused with 415

### Requirement: Candidates
The backend SHALL create 1,000 candidates for a request. Each MUST copy the run's three duration parts and speed. g, if `fixG` is true, and the multiplier of each machine in `fixedMachines` MUST be the run's. Every other g is drawn uniformly from [1.0, 5.0] and every other multiplier from [0.5, 2.0], rounded to one decimal. (OPT-3 step 1)

#### Scenario: AC-9
- **WHEN** suggestions are requested with g fixed and at least one run is stored
- **THEN** each of the three keeps the run's T, speed and g, and every multiplier lies in [0.5, 2.0] with one decimal

#### Scenario: Fixed machines
- **WHEN** machines are fixed
- **THEN** every candidate has the run's multipliers for them, and the others vary over their range

#### Scenario: Everything fixed
- **WHEN** g and all six machines are fixed
- **THEN** all three suggestions have the run's parameters

### Requirement: Random draws
The draws for candidates SHALL come from the application's one random generator, which the simulation uses too. Candidates are drawn one after another, each free value in the order g, SortingLine01, ConveyorBelt01, VacuumGripper01, VacuumGripper02, MultiProcessing01, HighBay01. A fixed value MUST NOT draw. (SIM-11)

#### Scenario: Order of draws
- **WHEN** a request fixes some values
- **THEN** the generator is asked once for each free value of each candidate, in this order

### Requirement: Nearest runs
For each candidate the backend SHALL select the 5 stored runs whose parameter vector has the smallest Euclidean distance to the candidate's, or all runs if fewer are stored. Every stored run counts, ended or not, also the one asked about. Distances MUST be compared exactly, and equally distant runs are taken by lower run ID. (OPT-3 step 2, I-14)

#### Scenario: Nearest five
- **WHEN** more than five runs are stored at different distances
- **THEN** the prediction uses the five nearest

#### Scenario: Equal distance
- **WHEN** two runs are equally far from a candidate and only one more is needed
- **THEN** the one with the lower ID is used

#### Scenario: Fewer than five
- **WHEN** three runs are stored
- **THEN** the prediction uses all three

### Requirement: Predictions
Packages per hour and energy per hour SHALL be predicted as the means over the selected runs of generated packages ÷ T and total energy ÷ T, with each run's own configured T in hours. A run without stored results counts with 0 for both. Energy per package MUST be predicted energy per hour ÷ predicted packages per hour, or 0 if that is 0. With no stored run all predictions are 0. (OPT-3 steps 2 and 3, I-14)

#### Scenario: Hand computed
- **WHEN** the selected runs have known packages, energies and durations
- **THEN** the predictions equal the means worked out by hand

#### Scenario: Stopped run
- **WHEN** a selected run was stopped early
- **THEN** its packages and energy are divided by its configured T, not by the time it ran

#### Scenario: Run without results
- **WHEN** a selected run is active or interrupted
- **THEN** it counts in the means with 0 packages and 0 energy

#### Scenario: No packages
- **WHEN** the predicted packages per hour are 0
- **THEN** the predicted energy per package is 0

### Requirement: Best candidate per goal
For each goal the backend SHALL answer with the candidate of the best prediction: the most packages per hour, the least energy per hour, and the least energy per package. Of equally good candidates the earlier one MUST win. Candidates predicted from the same results are equally good. (OPT-3 step 4)

#### Scenario: Each goal
- **WHEN** candidates have different predictions
- **THEN** each goal's suggestion has the best value of that goal among all candidates

#### Scenario: Tie
- **WHEN** several candidates share the best prediction
- **THEN** the first of them is suggested

#### Scenario: Same runs, other order
- **WHEN** two candidates have the same nearest runs at distances in a different order
- **THEN** their predictions are identical and the earlier one wins

### Requirement: Optimization time
An optimization request SHALL complete within 10 s with 20,000 stored runs. (PER-4)

#### Scenario: 20,000 runs
- **WHEN** suggestions are requested with 20,000 runs stored in the database file
- **THEN** the answer arrives within 10 s
