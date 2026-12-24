# optimization-ui Specification

## Purpose
Lets a user ask for suggested parameters on the results page of a run, compare them with the current ones per goal and start a new run with them.

## Requirements

### Requirement: Fixing parameters and requesting
The results page of a run SHALL have a section "Suggest parameters" with a checkbox "keep g fixed", one checkbox "keep m of <machine> fixed" per machine in process order, all unchecked at first, and a button that calls `OptimizationService.requestSuggestions` for the run with the checked flags.

#### Scenario: Defaults
- **WHEN** the results page of a run is opened
- **THEN** seven unchecked checkboxes and the request button are shown and no suggestion is shown

#### Scenario: g fixed
- **WHEN** "keep g fixed" is checked and the button is clicked
- **THEN** one request with three suggestions exists for the run and fixG is true

### Requirement: Suggestion table per goal
When suggestions exist the page SHALL show a goal selector with the three goals and, for the selected goal, a table with one row for every parameter that is not fixed: the name, the current value (the run's) and the suggested value. Parameters that are fixed SHALL NOT appear. The first goal is selected at first.

#### Scenario: g fixed
- **WHEN** suggestions were requested with g fixed
- **THEN** the table has six rows for the machine multipliers and no row for g

#### Scenario: Nothing fixed
- **WHEN** suggestions were requested with nothing fixed
- **THEN** the table has seven rows: g and the six multipliers

### Requirement: Switching the goal
Selecting another goal SHALL show the values of the suggestion of that goal and SHALL NOT start a computation or create or delete any request or suggestion.

#### Scenario: Switch
- **WHEN** the goal is switched from the first to the second
- **THEN** the table shows the suggested values of the second suggestion and the number of `OptimizationRequest` objects is unchanged

### Requirement: Hand-over to the Simulation page
A button "Use these values" SHALL open `gui.SimulationFromSuggestion` for the selected suggestion. That page SHALL be the Simulation page with the parameter form prefilled from the suggestion: days, hours, minutes, speed s, interval g and the six multipliers. Start SHALL work as on the Simulation page. After the values are read the page SHALL delete the request the suggestion belongs to.

#### Scenario: Prefilled form
- **WHEN** "Use these values" is clicked for a suggestion with T = 2 h 30 min, s = 20, g = 2.3 and multipliers 0.7 to 2.0
- **THEN** the form shows 0, 2, 30, 20, 2.3 and the six multipliers in process order

#### Scenario: Unknown suggestion
- **WHEN** the page is opened for a suggestion that does not exist
- **THEN** the form shows the default values and the text "Suggestion not found"

### Requirement: Cleaning up
The results page SHALL delete its request through `discardRequest` when it is left, unless the values were handed over to the Simulation page, which then deletes the request. A new request on the same page SHALL replace the earlier one.

#### Scenario: Leaving the page
- **WHEN** the page is left after a request
- **THEN** no `OptimizationRequest` exists any more

#### Scenario: Second request
- **WHEN** suggestions are requested twice on the same page
- **THEN** exactly one request with three suggestions exists
