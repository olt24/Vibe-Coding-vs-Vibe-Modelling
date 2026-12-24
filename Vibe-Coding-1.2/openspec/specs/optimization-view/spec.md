# optimization-view Specification

## Purpose

Defines how a user asks for parameter suggestions from a stored run's view, compares them with the run, and takes one over into the form that starts a run.

## Requirements

### Requirement: Choosing what to keep
The view of a stored run, whatever its state, SHALL offer parameter suggestions (OPT-1), with a checkbox for g and for the m of each machine in process order that keeps it at the run's value (OPT-2). None SHALL be ticked at first. Nothing SHALL be requested before the user asks.

#### Scenario: First view
- **WHEN** a user opens a stored run
- **THEN** seven unticked checkboxes and a request button are shown, and no suggestion

#### Scenario: Another run
- **WHEN** a user opens another run
- **THEN** its panel has nothing ticked and no suggestion

### Requirement: Requesting suggestions
The request button SHALL send one request with the ticked values. Until it is answered the view SHALL show that suggestions are being computed, and the button SHALL send no further request. A failure SHALL be shown with the backend's message, or that the backend cannot be reached, and the user SHALL be able to ask again.

#### Scenario: Request
- **WHEN** a user ticks g and HighBay01 and asks for suggestions
- **THEN** one request keeps g and HighBay01

#### Scenario: Under way
- **WHEN** the answer has not arrived
- **THEN** progress is shown and the button is disabled

#### Scenario: Failure
- **WHEN** the request fails
- **THEN** the reason is shown, and asking again can succeed

#### Scenario: View reloads
- **WHEN** the run view reloads what it shows because runs changed
- **THEN** the ticks and suggestions stay

### Requirement: Comparing a goal
With suggestions there SHALL be a choice of the goals "most packages per hour", "least energy per hour" and "least energy per package" (OPT-1). For the selected goal the view SHALL list, for every parameter that the request did not keep, the run's value and the suggested one (OPT-4, PLAN.md I-21): g, and the m of each machine in process order, with one decimal. T and s are not listed. Selecting a goal SHALL send no request.

#### Scenario: Switching goals
- **WHEN** a user selects each goal in turn
- **THEN** its values are shown and no request is sent

#### Scenario: Kept values
- **WHEN** the request kept g
- **THEN** g is not listed, for any goal

#### Scenario: Ticks changed afterwards
- **WHEN** a user changes the ticks after the suggestions arrived
- **THEN** the list stays that of the request, and the view says which values it kept

#### Scenario: Everything kept
- **WHEN** the request kept all seven values
- **THEN** the view says that there is nothing to suggest

### Requirement: Predictions of a goal
The view SHALL show the selected goal's predicted packages per hour, energy per hour and energy per package, with two decimals, as predictions from stored runs.

#### Scenario: Predictions
- **WHEN** a goal is selected
- **THEN** its three predictions are shown

### Requirement: Using a suggestion
An action SHALL put all parameters of the selected suggestion, T, s, g and the six m, into the form at `/simulation` and open that view at its top (OPT-5). It SHALL start no run; the user starts one there.

#### Scenario: Taken over
- **WHEN** a user uses a suggestion
- **THEN** the form at `/simulation` holds its values, may be started, and no run has been started

#### Scenario: Acceptance case AC-9
- **WHEN** a user asks for suggestions with g kept, uses one and selects start
- **THEN** a run starts with the suggestion's parameters, with T, s and g of the basis run

#### Scenario: Used from far down the page
- **WHEN** a user on a window 360 px wide scrolls to a suggestion and uses it
- **THEN** the view at `/simulation` is shown from its top

### Requirement: Duration beyond the form's limits
The days, hours and minutes of a suggestion SHALL be taken as they are if the form accepts them. Otherwise, as for a run started through the API with 600 minutes, the same T SHALL be put as days, hours of 0 to 23 and minutes of 0 to 59.

#### Scenario: Parts within the limits
- **WHEN** a suggestion has 0 days, 2 hours and 30 minutes
- **THEN** the form holds exactly these

#### Scenario: Minutes above 59
- **WHEN** a suggestion has 0 days, 0 hours and 600 minutes
- **THEN** the form holds 0 days, 10 hours and 0 minutes, and a run may be started
