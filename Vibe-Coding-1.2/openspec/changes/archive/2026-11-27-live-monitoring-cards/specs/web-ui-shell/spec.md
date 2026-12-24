# Spec Delta

## MODIFIED Requirements

### Requirement: Single-page application served by the backend
The UI SHALL be an Angular single-page application written in TypeScript. The backend SHALL serve it from its own origin at `/`.

#### Scenario: Opening the start page
- **WHEN** a browser opens `/` on the running backend
- **THEN** the application shell with the name FT-DT and the monitoring view is shown

#### Scenario: Navigating between views
- **WHEN** the user selects a navigation entry
- **THEN** the matching view is shown without a full page load
