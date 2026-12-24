# Spec Delta

## MODIFIED Requirements

### Requirement: App shell and start page
The UI SHALL show an app shell with the application name and navigation around the current view, and SHALL show the monitoring view as the start page at `/`. Navigation SHALL change the view without a full page load.

#### Scenario: Open the start page
- **WHEN** a user opens `http://localhost:8080/`
- **THEN** the app shell with its navigation and the monitoring view are shown

#### Scenario: Unknown UI route
- **WHEN** a user opens a UI path that no view handles
- **THEN** the app shell shows a "page not found" view with a link to the start page
