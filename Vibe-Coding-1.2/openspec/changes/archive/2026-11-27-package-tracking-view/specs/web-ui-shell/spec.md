# Spec Delta

## MODIFIED Requirements

### Requirement: Navigation to the planned views
The application shell SHALL show on every view a navigation with entries for monitoring (`/`), simulation (`/simulation`), package tracking (`/tracking`), stored runs (`/runs`) and run comparison (`/runs/compare`). A view that is not built yet SHALL show a placeholder naming it.

#### Scenario: Placeholder view
- **WHEN** the user selects the stored runs entry
- **THEN** the address is `/runs` and a placeholder headed "Stored runs" is shown below the same navigation

#### Scenario: Unknown UI route
- **WHEN** a browser opens a path that is no view, such as `/no-such-view`
- **THEN** the application shell shows a "Page not found" message

### Requirement: Active run shown on every view
While a run is active, the application shell SHALL show on every view that it is, with the run's ID and percentage done, and a link to the simulation view (SIM-7). It SHALL follow starts and stops made anywhere without a reload. While the connection is lost, it SHALL say that what it shows may be outdated.

#### Scenario: On another view
- **WHEN** a run is active and the user is on a view other than the simulation view
- **THEN** the shell shows the run, and selecting it opens `/simulation`

#### Scenario: Started and stopped elsewhere
- **WHEN** another browser tab or an API client starts or stops a run
- **THEN** every open tab shows or removes the indicator within 1 s

#### Scenario: No run
- **WHEN** no run is active
- **THEN** the shell shows no indicator

#### Scenario: Connection lost during a run
- **WHEN** the connection is lost while the indicator is shown
- **THEN** the indicator stays and says that it may be outdated

#### Scenario: Height of the top bar
- **WHEN** a run starts or ends in a window 1024 px wide or wider
- **THEN** the top bar keeps its height, so the view below does not move
