# optimization Specification

## Purpose

Suggests, from the runs already stored, parameters with which a simulation run is predicted to do better at a chosen goal.

## Requirements

### Requirement: Optimization request
`POST /api/runs/{id}/optimize` with the JSON `{"fixG": boolean, "fixedMachines": [machine names]}` SHALL answer 200 with suggestions for the stored run with that ID, whatever its state. It SHALL answer 404 "Run not found" for an ID with no run, and 400 with a message naming the fault for an unknown machine or a body that is not exactly of this form; both fields are required. A request SHALL change nothing stored.

#### Scenario: Unknown run
- **WHEN** suggestions are requested for an ID that is no run's, also one that is not a number
- **THEN** the response is 404 with the message "Run not found"

#### Scenario: Unknown machine
- **WHEN** `fixedMachines` names a machine that does not exist
- **THEN** the response is 400 with a message naming it

#### Scenario: Other bodies
- **WHEN** the body is no JSON object, lacks a field, has one more, or a value of another kind
- **THEN** the response is 400 with a message; a body not sent as JSON is answered 415

#### Scenario: Read only
- **WHEN** suggestions have been requested
- **THEN** every stored run is as before

### Requirement: Candidate parameter sets
For each request the backend SHALL create 1,000 candidates. Each copies the run's three parts of T and its s. g is the run's if `fixG`, and so is the m of each fixed machine. Every other value is drawn uniformly from [1.0, 5.0] for g or [0.5, 2.0] for an m and rounded to one decimal, in the order g, SortingLine01, ConveyorBelt01, VacuumGripper01, VacuumGripper02, MultiProcessing01, HighBay01, from the generator the simulation draws from.

#### Scenario: Fixed and free values
- **WHEN** g and one machine are fixed
- **THEN** every candidate has the run's g and that machine's m, and its other values vary within their ranges with one decimal

#### Scenario: Order of drawing
- **WHEN** the same generator state is given twice
- **THEN** the candidates are the same, and a fixed value takes no draw

### Requirement: Predictions from the nearest runs
A candidate's predictions SHALL be made from the 5 stored runs whose vector (g and the six m in the order above) has the smallest Euclidean distance to its own, or from all if fewer. Every stored run counts; equal distances, taken on whole tenths, go to the lower ID. Packages per hour and energy per hour are the means of generated packages ÷ T and total energy ÷ T, each run's own configured T in hours, missing values counting as 0 (PLAN.md I-14).

#### Scenario: Hand-computed
- **WHEN** more than 5 runs are stored with known vectors, durations and results
- **THEN** the predictions are the means over exactly the 5 nearest

#### Scenario: Equal distances
- **WHEN** two runs are equally far and only one of them can be among the 5
- **THEN** the one with the lower ID is taken

#### Scenario: Stopped and unfinished runs
- **WHEN** a stopped run and a run without results are among the nearest
- **THEN** the first counts with its results over its configured T, and the second with 0 packages and 0 energy

#### Scenario: No run
- **WHEN** no run is stored
- **THEN** every prediction is 0

#### Scenario: Energy per package
- **WHEN** predicted packages per hour is 0
- **THEN** predicted energy per package is 0, and otherwise it is energy per hour ÷ packages per hour

### Requirement: Suggestions for three goals
The response SHALL hold `suggestions` for `MAX_PACKAGES_PER_HOUR`, `MIN_ENERGY_PER_HOUR` and `MIN_ENERGY_PER_PACKAGE`, in this order: each with its `goal`, the full `parameters` in the form in which a run is started, and `predictions` with `packagesPerHour`, `energyPerHourWh` and `energyPerPackageWh`. Each is the candidate with the most or least predicted value of its goal; of equal ones the earlier. All three come from the same candidates and runs.

#### Scenario: AC-9
- **WHEN** at least one run is stored and suggestions are requested with g fixed
- **THEN** there are three suggestions, each with the run's T, s and g, and every m in [0.5, 2.0] with one decimal

#### Scenario: Equal candidates
- **WHEN** several candidates are predicted equally well for a goal
- **THEN** the suggestion is the earliest of them

#### Scenario: Usable as parameters
- **WHEN** a run is started with the parameters of a suggestion
- **THEN** it is accepted

### Requirement: Time of a request
A request SHALL be answered within 10 s with up to 20,000 stored runs (PER-4).

#### Scenario: 20,000 runs
- **WHEN** 20,000 runs are stored and suggestions are requested
- **THEN** the answer comes within 10 s

### Requirement: Suggestions are requested from the run view
The view of a stored run, whatever its state, SHALL have a panel with a box for g and one for the m of each machine, to keep that value at the run's, none ticked at first, and a button that requests suggestions keeping the ticked ones (OPT-1, OPT-2). Nothing SHALL be requested until the button is used.

#### Scenario: Nothing ticked
- **WHEN** a user requests suggestions without ticking a box
- **THEN** one request is sent that keeps neither g nor any machine

#### Scenario: Values to keep
- **WHEN** a user ticks g and a machine and requests suggestions
- **THEN** the request keeps g and that machine

### Requirement: The panel shows how a request goes
While a request is under way the panel SHALL say so and take no other. A failed one SHALL be shown with the backend's message, or that it could not be reached, and can be sent again. Boxes, suggestions and the selected goal SHALL stay while the view reloads its run, and the view of another run SHALL start afresh.

#### Scenario: Under way
- **WHEN** a request has not been answered yet
- **THEN** the panel says that suggestions are being computed and its button cannot be used

#### Scenario: Failure
- **WHEN** a request fails
- **THEN** the panel shows why and shows no suggestions, and the button can be used again

#### Scenario: Runs change meanwhile
- **WHEN** a run starts or ends while suggestions are shown
- **THEN** they stay, with the selected goal and the ticked boxes

#### Scenario: Another run
- **WHEN** the user goes on to the view of another run
- **THEN** no box is ticked and no suggestion or message of the earlier run is shown

### Requirement: Values of the selected goal
With suggestions, the user SHALL be able to select "most packages per hour" (selected at first), "least energy per hour" or "least energy per package". For it the panel SHALL show the run's and the suggested value, with one decimal, of g and each m that was not kept, and its three predictions. T and s are not listed (PLAN.md I-21). Switching goals SHALL send no request (OPT-4).

#### Scenario: Switching goals
- **WHEN** the user selects each goal in turn
- **THEN** the values and predictions of that goal are shown and no request is sent

#### Scenario: Kept values are not listed
- **WHEN** suggestions were requested with g and one machine kept
- **THEN** only the other five machines are listed

### Requirement: Kept values of the shown suggestions
Which values are listed SHALL follow what was sent with the request, not boxes changed afterwards. The panel SHALL name the kept values, and say instead of the list that there is no value to compare if all were kept. It SHALL also say that predictions come from the stored runs most similar to the suggestion, in which a run without results counts as no packages and no energy.

#### Scenario: Boxes changed afterwards
- **WHEN** the user changes boxes while suggestions are shown
- **THEN** the same values stay listed and named as kept

#### Scenario: All kept
- **WHEN** suggestions were requested with g and all six machines kept
- **THEN** no value is listed, the panel says so, and the predictions are shown

### Requirement: A suggestion can be used for a run
"Use these parameters" SHALL replace every value of the form at `/simulation` with the whole parameter set of the selected goal's suggestion (days, hours, minutes, s, g and each m) and show that view. It SHALL start no run: the user starts it there (OPT-5).

#### Scenario: AC-9
- **WHEN** with a stored run the user requests suggestions with g kept, selects a goal and uses its suggestion
- **THEN** the form holds the run's T, s and g and the suggested m, no run has started, and starting one there runs with these parameters

#### Scenario: Form used before
- **WHEN** the form held other values, also invalid ones
- **THEN** all are replaced and a run can be started
