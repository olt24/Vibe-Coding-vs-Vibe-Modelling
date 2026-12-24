# web-ui-shell Specification

## Purpose

Defines the frame of the DTPS user interface: which views exist, how they are reached, where the application opens and how it reaches the backend.

## Requirements

### Requirement: Angular single-page application
The UI SHALL be an Angular single-page application written in TypeScript (CON-2). Changing views SHALL NOT reload the page.

#### Scenario: Navigation without reload
- **WHEN** the user follows a navigation link
- **THEN** the new view appears without the page being loaded again

### Requirement: Seven views
The UI SHALL offer a home dashboard at `/dashboard` and three areas with two views each: `/monitoring` (overview), `/monitoring/flow` (machine flow), `/simulation` (overview), `/simulation/comparison`, `/scheduling` (overview) and `/scheduling/time-planning` (GEN-1). Each view SHALL show its title.

#### Scenario: Open a view by address
- **WHEN** a user opens one of the seven paths directly
- **THEN** that view is shown with its title

### Requirement: Every view reachable from every view
Every view SHALL show a navigation bar that reaches all seven views (GEN-1).

#### Scenario: Navigate between any two views
- **WHEN** the user is on any view and selects any view in the navigation bar
- **THEN** the selected view is shown

### Requirement: Application opens on the monitoring overview
The empty path and unknown paths SHALL lead to `/monitoring` (GEN-1).

#### Scenario: Empty path
- **WHEN** the user opens `/`
- **THEN** the address becomes `/monitoring` and the monitoring overview is shown

#### Scenario: Unknown path
- **WHEN** the user opens a path that no view has
- **THEN** the address becomes `/monitoring`

### Requirement: No login screen
The UI SHALL open its views without any login.

#### Scenario: First visit
- **WHEN** a user opens the application for the first time
- **THEN** the monitoring overview is shown with no login form

### Requirement: Backend reachable through the UI server
The UI server SHALL forward requests under `/api`, and requests and WebSocket connections under `/ws`, to the backend.

#### Scenario: REST through the UI address
- **WHEN** the backend and the UI are running and `http://localhost:4200/api/stats` is requested
- **THEN** the backend's global statistics are returned
