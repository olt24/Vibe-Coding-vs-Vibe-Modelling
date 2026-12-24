# Spec Delta

## MODIFIED Requirements

### Requirement: UI served by the backend
The backend SHALL serve the UI at `/`. The UI MUST show an application shell with navigation and, at `/`, the monitoring view. The UI MUST load its scripts, styles and fonts from the backend only.

#### Scenario: Open the start page
- **WHEN** a browser opens `http://localhost:8080/`
- **THEN** it shows the application shell with navigation and the monitoring view
