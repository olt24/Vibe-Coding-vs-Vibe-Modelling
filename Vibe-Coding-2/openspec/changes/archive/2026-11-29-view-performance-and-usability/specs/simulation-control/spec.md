# Spec Delta

## ADDED Requirements

### Requirement: Hint about a run with the defaults
The simulation view SHALL say, near the button that starts a run, that a run with the default settings takes 75 minutes, and that a run can be stopped at any time with "Stop run", its results being kept (USE-1, PLAN.md I-20). The defaults themselves stay as they are.

#### Scenario: Before the first run
- **WHEN** a user opens the simulation view
- **THEN** the hint is shown with the buttons, also while a run is active and after the values were changed
