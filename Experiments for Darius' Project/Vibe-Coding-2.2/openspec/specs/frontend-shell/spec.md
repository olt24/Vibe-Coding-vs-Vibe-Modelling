# frontend-shell Specification

## Purpose
Defines the Angular single-page application of the DTPS: its seven views, the navigation bar, default and unknown route handling, and the absence of a login.

## Requirements

### Requirement: Single-page application with seven views
The UI SHALL be an Angular single-page application with the routes `/dashboard`, `/monitoring`, `/monitoring/flow`, `/simulation`, `/simulation/comparison`, `/scheduling` and `/scheduling/time-planning`. Views not yet built SHALL show only their title.

#### Scenario: Open a view
- **WHEN** the user opens `/simulation/comparison`
- **THEN** the view with its title is shown

### Requirement: Navigation on every view
A navigation bar SHALL be shown on every view and SHALL reach all seven views.

#### Scenario: Reach every view
- **WHEN** the user is on any of the seven views
- **THEN** the navigation offers a link to each of the seven views

### Requirement: Default and unknown routes
The empty path and any unknown path SHALL redirect to `/monitoring`.

#### Scenario: Root
- **WHEN** the user opens `/`
- **THEN** the application ends on `/monitoring`

#### Scenario: Unknown path
- **WHEN** the user opens `/nonsense`
- **THEN** the application ends on `/monitoring`

### Requirement: No login
The UI SHALL NOT show a login screen.

#### Scenario: Direct access
- **WHEN** the application is opened
- **THEN** a view is shown without authentication
