# optimization-ui Specification

## Purpose

Defines how a user requests parameter suggestions from the view of a run, sees them per goal and copies one into the run parameters.

## Requirements

### Requirement: Request suggestions
The run view SHALL offer a section "Suggest parameters" with a checkbox "keep g fixed" and one checkbox "keep m of <machine> fixed" for each of the six machines, all unchecked by default, and a button that requests suggestions for the run with the checked parameters fixed.

#### Scenario: Request with g fixed
- **WHEN** the user checks "keep g fixed" and presses the button
- **THEN** one request with three suggestions, one per goal, exists for the run and its g equals the run's g in every suggestion

#### Scenario: Defaults
- **WHEN** the run view is opened
- **THEN** no checkbox is checked

### Requirement: Current and suggested values per goal
The section SHALL offer the three goals; for the selected goal it SHALL show a table with a row for every parameter that is not fixed, with the run's current value and the suggested value, and no row for a fixed parameter. Switching the goal SHALL only change which suggestion is shown and SHALL NOT create a new request or computation.

#### Scenario: Fixed g
- **WHEN** suggestions were requested with g fixed
- **THEN** the table has no row for g and a row for each of the six m

#### Scenario: Switching goals
- **WHEN** the user selects another goal
- **THEN** the table shows the values of the suggestion of that goal and the number of requests does not change

### Requirement: Request lifetime
A new request SHALL discard the previous request of the page, and leaving the run view SHALL discard its request, so that no request is left behind.

#### Scenario: Leaving the page
- **WHEN** the user leaves the run view after requesting suggestions
- **THEN** no optimization request of the page remains

### Requirement: Use a suggestion
A button "Use these values" SHALL open the Simulation page with the parameter form prefilled from the selected suggestion: T as days, hours and minutes, s, g and the six multipliers; Start SHALL work as on the Simulation page.

#### Scenario: Prefilled form
- **WHEN** the user presses "Use these values"
- **THEN** the form shows the days, hours, minutes, speed, g and the six multipliers of the suggestion
