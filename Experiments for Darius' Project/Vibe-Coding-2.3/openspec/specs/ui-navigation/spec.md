# ui-navigation Specification

## Purpose
Defines the structure of the DTPS web UI: its views, the navigation between them, default routing and how it reaches the backend during development.

## Requirements

### Requirement: Application views
The UI SHALL provide seven views at the routes `/dashboard`, `/monitoring`, `/monitoring/flow`, `/simulation`, `/simulation/comparison`, `/scheduling` and `/scheduling/time-planning`. A view that is not yet built SHALL show only its title.

#### Scenario: Each route shows its view
- **WHEN** a user opens any of the seven routes
- **THEN** a view with its own title is shown

### Requirement: Navigation bar
Every view SHALL show a navigation bar from which all seven views can be reached.

#### Scenario: Reach every view from every view
- **WHEN** a user is on any one of the seven views and activates a navigation entry
- **THEN** the UI shows the view of that entry

### Requirement: Default route
The UI SHALL redirect the empty path and any unknown path to `/monitoring`.

#### Scenario: Root path
- **WHEN** a user opens `/`
- **THEN** the UI shows the monitoring overview at `/monitoring`

#### Scenario: Unknown path
- **WHEN** a user opens a path that is not one of the seven routes
- **THEN** the UI shows the monitoring overview at `/monitoring`

### Requirement: No login
The UI SHALL NOT show a login screen or require credentials.

#### Scenario: First visit
- **WHEN** a user opens the UI for the first time
- **THEN** a view is shown without any login step

### Requirement: Development proxy
The UI start command `gradle :frontend:serve` SHALL serve the UI on port 4200 and forward requests under `/api` and WebSocket connections under `/ws` to the backend on port 8080.

#### Scenario: API through the UI port
- **WHEN** the backend is running and `http://localhost:4200/api/stats` is requested
- **THEN** the backend's statistics response is returned

### Requirement: Current view marked
The navigation bar SHALL mark exactly the entry of the view being shown.

#### Scenario: Sub-view
- **WHEN** the time-planning view is shown
- **THEN** Time Planning is marked and Scheduling is not
