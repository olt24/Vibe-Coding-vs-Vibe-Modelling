# Spec Delta

## ADDED Requirements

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
