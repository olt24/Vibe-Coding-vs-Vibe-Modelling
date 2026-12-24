# Spec Delta

## ADDED Requirements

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
