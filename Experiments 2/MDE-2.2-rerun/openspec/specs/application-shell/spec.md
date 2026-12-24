# application-shell Specification

## Purpose

Defines how users enter and move through the DTPS web UI: its areas and views, the start view, access without login and the common appearance.

## Requirements

### Requirement: Seven views in a home dashboard and three areas
The UI SHALL offer a home dashboard and the areas Monitoring (overview, machine flow), Simulation (overview, comparison) and Scheduling (overview, time planning). Each view SHALL show a heading that names it.

#### Scenario: Opening a view
- **WHEN** the user opens any of the seven views
- **THEN** that view shows its own heading

### Requirement: Every view is reachable from every view
Every view SHALL show a navigation that leads to all seven views.

#### Scenario: Navigating between areas
- **WHEN** the user is on any view and selects another view in the navigation
- **THEN** the selected view opens

### Requirement: The application opens on the monitoring overview
The empty URL SHALL open the monitoring overview.

#### Scenario: Opening the application
- **WHEN** the user opens the root URL of the application
- **THEN** the monitoring overview is shown

### Requirement: No login
The UI SHALL be usable without any login, account or authentication step, as DTPS runs in a trusted local network.

#### Scenario: First visit
- **WHEN** a user opens the application for the first time
- **THEN** the monitoring overview is shown without a login page or credential prompt

### Requirement: Common themed appearance
All views SHALL share one themed appearance with the application name DTPS as page title.

#### Scenario: Page title and theme
- **WHEN** any view is open
- **THEN** the browser title is DTPS and the view uses the application's central theme
