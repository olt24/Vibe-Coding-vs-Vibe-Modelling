# Spec Delta

## REMOVED Requirements

### Requirement: Navigation to the planned views
**Reason**: Every view of the navigation now exists, so there are no placeholders left to require.
**Migration**: Replaced by "Navigation to the views".

## ADDED Requirements

### Requirement: Navigation to the views
The application shell SHALL show on every view a navigation with entries for monitoring (`/`), simulation (`/simulation`), package tracking (`/tracking`), stored runs (`/runs`) and run comparison (`/runs/compare`). Each entry SHALL open its view.

#### Scenario: Every entry
- **WHEN** the user selects an entry
- **THEN** its view, headed with the entry's name, is shown below the same navigation

#### Scenario: Unknown UI route
- **WHEN** a browser opens a path that is no view, such as `/no-such-view`
- **THEN** the application shell shows a "Page not found" message

## MODIFIED Requirements

### Requirement: Deep links
A GET request for a path that is not under `/api` and whose last segment contains no dot SHALL return the application, so that every view works on direct load and reload.

#### Scenario: Direct load of a view
- **WHEN** a browser opens `/runs/compare` directly
- **THEN** the application loads and shows the run comparison

#### Scenario: Path the web framework would reserve
- **WHEN** a browser opens `/error`
- **THEN** the application is returned, which shows "Page not found"

#### Scenario: Missing file
- **WHEN** a client requests a file that does not exist, such as `/missing.js`
- **THEN** the response status is 404 and the application page is not returned
