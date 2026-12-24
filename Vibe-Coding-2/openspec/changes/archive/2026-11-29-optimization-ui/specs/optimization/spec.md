# Spec Delta

## ADDED Requirements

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
