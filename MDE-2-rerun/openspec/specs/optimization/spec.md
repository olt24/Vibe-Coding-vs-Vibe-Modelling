# optimization Specification

## Purpose

Suggests run parameters that are predicted, from the stored runs, to give the most packages per hour, the least energy per hour or the least energy per package.

## Requirements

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

### Requirement: Requesting from a run
The view of a run SHALL offer to keep g and each of the six machine multipliers fixed, none by default, and a button that requests suggestions for the run with these choices.

#### Scenario: Interval kept fixed
- **WHEN** a user keeps g fixed and requests suggestions
- **THEN** three suggestions exist, each with the run's g

### Requirement: Showing a suggestion
For a selected goal of the three the view SHALL show, for every parameter that was not kept fixed in the request, the run's value and the suggested value. Switching the goal SHALL only switch the shown suggestion and start no computation.

#### Scenario: Fixed parameter
- **WHEN** suggestions were requested with g kept fixed
- **THEN** the table has no row for g and one for each of the six multipliers

#### Scenario: Another goal
- **WHEN** a user selects another goal
- **THEN** the table shows the values of that goal and no further request is made

#### Scenario: Choices changed afterwards
- **WHEN** a user changes what is to be kept fixed after the suggestions arrived
- **THEN** the table still follows the choices they were requested with

#### Scenario: Everything fixed
- **WHEN** g and all multipliers were kept fixed
- **THEN** the view says that there is nothing to change

### Requirement: Using a suggestion
The view SHALL offer to take the shown suggestion over: it opens the simulation page with the suggested duration in days, hours and minutes, speed multiplier, g and six multipliers filled in, from where a run is started as usual.

#### Scenario: Taking over
- **WHEN** a user uses the shown values
- **THEN** the simulation page shows them and a run started there has these parameters

#### Scenario: Later visit
- **WHEN** a user opens the simulation page again afterwards
- **THEN** it shows its defaults

### Requirement: Requests do not stay
A view SHALL discard its request when it is left, when it shows another run and when new suggestions are requested.

#### Scenario: Leaving
- **WHEN** a user leaves the view of a run with suggestions
- **THEN** no request is left

#### Scenario: Asking again
- **WHEN** a user requests suggestions a second time
- **THEN** only the new request exists
