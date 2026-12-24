# Spec Delta

## MODIFIED Requirements

### Requirement: Start page without login
The application SHALL open on the monitoring page, which shows "FT-DT" inside the common navigation container, without asking the user to log in (SEC-1).

#### Scenario: Opening the application
- **WHEN** a user opens the root URL of the running frontend
- **THEN** the monitoring page with the text "FT-DT" is shown without any login step

#### Scenario: No tutorial content
- **WHEN** a user looks at the navigation
- **THEN** it has an entry "Monitoring" and no car or customer entries
