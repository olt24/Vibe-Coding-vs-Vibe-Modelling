# application-shell Specification

## Purpose

Defines the DTPS user interface as a whole: which views exist, how users move between them, which view opens first and who may use it.

## Requirements

### Requirement: Seven views in a dashboard and three areas
The UI SHALL offer a home dashboard and three areas with two views each: Monitoring (overview, machine flow), Simulation (overview, comparison) and Scheduling (overview, time planning). Each view SHALL show a heading that names it.

#### Scenario: Opening a view shows its heading
- **WHEN** a user opens any of the seven views
- **THEN** the view shows a heading naming that view

### Requirement: Every view is reachable from every view
Every view SHALL show a navigation that leads to each of the seven views, grouped into the home dashboard and the three areas.

#### Scenario: Navigating between areas
- **WHEN** a user on the time-planning view selects the machine-flow entry of the navigation
- **THEN** the machine-flow view is shown without a manual reload

#### Scenario: Complete navigation on each view
- **WHEN** any of the seven views is shown
- **THEN** its navigation contains one entry for each of the seven views

### Requirement: The application opens on the monitoring overview
The UI SHALL show the monitoring overview when it is opened without a view in the address.

#### Scenario: Empty address
- **WHEN** a user opens the application root address
- **THEN** the monitoring overview is shown

### Requirement: No login
The UI SHALL be usable without login, account or password.

#### Scenario: First visit
- **WHEN** a user opens the application for the first time
- **THEN** the requested view is shown without any login page or credential prompt

### Requirement: Single-page application with the DTPS identity
The UI SHALL be a single-page application that presents itself as DTPS and uses one common theme on all views. It MUST NOT show content of the former car-rental application.

#### Scenario: Browser tab and shell
- **WHEN** the application is loaded
- **THEN** the page title names DTPS and no car-rental text, route or picture appears
