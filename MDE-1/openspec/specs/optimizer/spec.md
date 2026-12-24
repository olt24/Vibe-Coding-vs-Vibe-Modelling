# optimizer Specification

## Purpose

Defines how parameter suggestions are computed from the stored runs (SRS OPT-3).

## Requirements

### Requirement: Candidates
The optimizer SHALL create `PREDICTION_RANDOM_SAMPLES` (1000) candidates, each copying T and s of the run; its g is the run's value if fixed, otherwise drawn uniformly from [1.0, 5.0] and rounded to one decimal, and each m likewise with the run's value if fixed and otherwise drawn uniformly from [0.5, 2.0] and rounded to one decimal.

#### Scenario: Fixed g
- **WHEN** suggestions are computed with g fixed
- **THEN** every suggestion has the g of the run, and the T and s of the run

#### Scenario: Ranges
- **WHEN** no parameter is fixed
- **THEN** every suggested g is in [1.0, 5.0] and every suggested m in [0.5, 2.0], each with one decimal

### Requirement: Nearest runs
For each candidate the optimizer SHALL select the K = 5 stored runs whose parameter vector (g and the multipliers of SortingLine01, ConveyorBelt01, VacuumGripper01, VacuumGripper02, MultiProcessing01, HighBay01, in this order) has the smallest Euclidean distance to the candidate's, ties broken by ascending run ID; every stored run with a vector counts, finished or not, and with fewer than K runs all of them are selected.

#### Scenario: Ties
- **WHEN** two runs have the same distance to a candidate
- **THEN** the one with the lower run ID is selected first

### Requirement: Predictions
The predicted packages per hour and energy per hour SHALL be the means over the selected runs of the generated packages divided by T and of the total energy divided by T, T in hours as configured for each run; the predicted energy per package SHALL be the predicted energy per hour divided by the predicted packages per hour, or 0 if the latter is 0. With no stored run all predictions are 0.

#### Scenario: No runs
- **WHEN** no run is stored
- **THEN** all predictions are 0 and all three goals return the first candidate

### Requirement: Best candidate per goal
For each goal the optimizer SHALL return the candidate with the highest predicted packages per hour, the lowest predicted energy per hour and the lowest predicted energy per package, ties going to the earlier candidate.

#### Scenario: Three suggestions
- **WHEN** suggestions are computed
- **THEN** exactly one suggestion per goal is returned

### Requirement: Reproducible with a fixed seed
The optimizer SHALL draw all random numbers from the shared generator, so that with the same seed and the same index two calls give the same suggestions.

#### Scenario: Same seed
- **WHEN** suggestions are computed twice with the same seed and the same index
- **THEN** the chosen candidates are equal

### Requirement: Index follows the stored runs
The run index SHALL be loaded from the stored runs at start-up and SHALL gain an entry when a run is created and update its generated packages and total energy when it is finished.

#### Scenario: Run finished
- **WHEN** a run is created and then finished
- **THEN** the index holds its parameter vector, and after finishing its generated packages and total energy

### Requirement: Speed
Computing suggestions with 20,000 index entries SHALL take less than 10 seconds (PER-4).

#### Scenario: Large index
- **WHEN** the index has 20,000 entries
- **THEN** the computation finishes in under 10 seconds
