# run-optimization Specification

## Purpose

Suggests simulation parameters for a stored run, predicted from the results of the stored runs.

## Requirements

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

### Requirement: Requesting suggestions in the UI
The view of every stored run SHALL offer an optimization panel with a checkbox for g and for each of the six machine multipliers, in process order, and a button that requests suggestions. No checkbox is ticked at first. The request MUST keep exactly the ticked values at the run's. (OPT-1, OPT-2)

#### Scenario: Nothing ticked
- **WHEN** a user requests suggestions without ticking anything
- **THEN** nothing is kept fixed

#### Scenario: Ticked values
- **WHEN** a user ticks g and two machines and requests suggestions
- **THEN** the request keeps g and these two machines fixed

#### Scenario: Run without results
- **WHEN** a user opens an active or interrupted run
- **THEN** the view offers the panel too

#### Scenario: Unknown run
- **WHEN** a user opens an address of no run
- **THEN** there is no panel

### Requirement: Progress and errors of a request
While suggestions are computed, the panel SHALL say so and MUST NOT send a second request. When a request fails, it SHALL say why, with the backend's message where there is one, and let the user request again. Suggestions received before stay visible.

#### Scenario: Computing
- **WHEN** a request is under way
- **THEN** the panel says that suggestions are being computed and the request button cannot be used

#### Scenario: Failure
- **WHEN** a request fails
- **THEN** the panel shows the reason, and the button can be used again

### Requirement: Choosing a goal
With suggestions received, the panel SHALL let the user choose between "most packages per hour", "least energy per hour" and "least energy per package", the first chosen at first, and show the suggestion of the chosen goal. Switching goals MUST NOT send a request. (OPT-4)

#### Scenario: Switching
- **WHEN** a user switches through the three goals
- **THEN** each shows its own suggestion and nothing is requested from the backend

### Requirement: Current and suggested values
For the chosen goal the panel SHALL list every parameter that was not fixed, of g and the six multipliers, with the run's value and the suggested one, both with one decimal. A fixed parameter, T and the speed MUST NOT be listed. What counts as fixed is what the request kept, whatever is ticked since. (OPT-4, I-21)

#### Scenario: Fixed values not listed
- **WHEN** suggestions were requested with g and one machine fixed
- **THEN** five machines are listed, and neither g nor the fixed machine

#### Scenario: Ticks changed afterwards
- **WHEN** a user ticks or unticks a value after the suggestions arrived
- **THEN** the listed parameters stay as they were

#### Scenario: Everything fixed
- **WHEN** suggestions were requested with everything fixed
- **THEN** the panel lists nothing and says that every parameter was fixed

### Requirement: Predictions shown
For the chosen goal the panel SHALL show the predicted packages per hour, energy per hour and energy per package with two decimals. When no packages are predicted, it MUST warn that the nearest stored runs have no results or made no packages, so that the predictions say little.

#### Scenario: Predictions
- **WHEN** a goal is chosen
- **THEN** its three predictions are shown

#### Scenario: No packages predicted
- **WHEN** a suggestion is predicted to make 0 packages per hour
- **THEN** the panel shows the warning

### Requirement: Using a suggestion
The panel SHALL offer to use the shown suggestion. That MUST put its full parameter set into the form of the simulation view and open that view, without starting a run. Duration parts are copied as they are; only if the form does not allow one of them, the same T is written as days, hours below 24 and minutes below 60. (OPT-5)

#### Scenario: AC-9
- **WHEN** a user requests suggestions with g fixed, uses one and starts a run in the simulation view
- **THEN** the form held the suggestion's values, and the run has the run's T, speed and g and the suggested multipliers

#### Scenario: Nothing started
- **WHEN** a user uses a suggestion
- **THEN** no run starts until the user starts it

#### Scenario: Parts the form does not allow
- **WHEN** the suggestion's duration is 0 days, 0 hours and 1,590 minutes
- **THEN** the form holds 1 day, 2 hours and 30 minutes

### Requirement: Panel state
Ticks, suggestions and the chosen goal SHALL stay while the view of a run loads again, as it does when a run starts or ends. The view of another run MUST start with an empty panel.

#### Scenario: A run ends
- **WHEN** a run ends while suggestions are shown
- **THEN** they are still shown

#### Scenario: Another run
- **WHEN** a user opens another run
- **THEN** nothing is ticked and no suggestions are shown
