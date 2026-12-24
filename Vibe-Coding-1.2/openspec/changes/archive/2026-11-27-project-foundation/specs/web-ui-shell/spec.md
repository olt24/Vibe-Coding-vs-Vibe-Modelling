# Spec Delta

## Purpose

Defines the FT-DT browser application: how it is served, who can reach it, and how its views are navigated and addressed.

## ADDED Requirements

### Requirement: Single-page application served by the backend
The UI SHALL be an Angular single-page application written in TypeScript. The backend SHALL serve it from its own origin at `/`.

#### Scenario: Opening the start page
- **WHEN** a browser opens `/` on the running backend
- **THEN** the application shell with the name FT-DT and the placeholder start page is shown

#### Scenario: Navigating between views
- **WHEN** the user selects a navigation entry
- **THEN** the matching view is shown without a full page load

### Requirement: Navigation to the planned views
The application shell SHALL show on every view a navigation with entries for monitoring (`/`), simulation (`/simulation`), package tracking (`/tracking`), stored runs (`/runs`) and run comparison (`/runs/compare`). A view that is not built yet SHALL show a placeholder naming it.

#### Scenario: Placeholder view
- **WHEN** the user selects the simulation entry
- **THEN** the address is `/simulation` and a placeholder headed "Simulation" is shown below the same navigation

#### Scenario: Unknown UI route
- **WHEN** a browser opens a path that is no view, such as `/no-such-view`
- **THEN** the application shell shows a "Page not found" message

### Requirement: Deep links
A GET request for a path that is not under `/api` and whose last segment contains no dot SHALL return the application, so that every view works on direct load and reload.

#### Scenario: Direct load of a view
- **WHEN** a browser opens `/runs/compare` directly
- **THEN** the application loads and shows the run comparison placeholder

#### Scenario: Path the web framework would reserve
- **WHEN** a browser opens `/error`
- **THEN** the application is returned, which shows "Page not found"

#### Scenario: Missing file
- **WHEN** a client requests a file that does not exist, such as `/missing.js`
- **THEN** the response status is 404 and the application page is not returned

### Requirement: No login for the UI
The system SHALL require no login to use the UI. It SHALL have no user accounts.

#### Scenario: Anonymous access
- **WHEN** a client without credentials requests `/`
- **THEN** the response status is 200 with the application page, with no redirect and no authentication challenge
