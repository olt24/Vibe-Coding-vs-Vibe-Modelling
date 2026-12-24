# Spec Delta

## ADDED Requirements

### Requirement: Restoring the defaults
The view SHALL have one button that sets all eleven inputs to the defaults of SRS Table 3.2: 0 days, 2 h, 30 min, s 2, g 1.0 and every m 1.0 (SIM-2). It SHALL be usable at any time, also during a run and while inputs are invalid, and it SHALL start, stop or change no run.

#### Scenario: Every value changed
- **WHEN** the user has changed all eleven inputs and selects the button
- **THEN** each shows its default, T is 150 min and the real duration 1:15:00

#### Scenario: Invalid and empty inputs
- **WHEN** inputs are invalid or empty and the user selects the button
- **THEN** the messages disappear and a run may be started

#### Scenario: During a run
- **WHEN** a run is active and the user selects the button
- **THEN** the form shows the defaults, nothing is sent, and the run goes on unchanged

#### Scenario: Kept
- **WHEN** the user restores the defaults, opens another view and returns
- **THEN** the form shows the defaults
