# Spec Delta

## ADDED Requirements

### Requirement: Restoring the defaults
The view at `/simulation` SHALL offer one button that restores all defaults of SRS Table 3.2: 0 days, 2 hours, 30 minutes, s 2, g 1.0 and a multiplier of 1.0 for each of the six machines. It MUST NOT start or stop a run. (SIM-2)

#### Scenario: After changing every field
- **WHEN** a user has changed every field, some to values that are not allowed or to nothing, and presses the button
- **THEN** every field holds its default, no field is marked invalid and the start button can be used

#### Scenario: Durations follow
- **WHEN** the defaults are restored
- **THEN** the view shows T = 150 min and a real duration of 1:15:00

### Requirement: Offer of a run's results
When a run ends, at T or by a stop, every open UI SHALL show, on any route, a notice that offers to open that run's results at `/runs/:id`. The notice follows from the backend's `runEnded` message. The UI MUST NOT navigate by itself. (SIM-10)

#### Scenario: Stopped from another view
- **WHEN** a run is stopped while a user is in the monitoring view
- **THEN** a notice names the run and offers its results, and the user stays in the monitoring view

#### Scenario: Ends at T
- **WHEN** a run ends by reaching its duration
- **THEN** every open tab shows the notice

#### Scenario: Opening the results
- **WHEN** a user takes the offer
- **THEN** `/runs/<id>` of the run that ended is opened

#### Scenario: No end, no offer
- **WHEN** a UI is opened after a run has ended, or receives only the status of a run
- **THEN** it shows no notice

### Requirement: Offers stay
A notice SHALL stay until the user opens or dismisses it, also while the user moves between views, opens the same run another way or other runs start and end. Each run that ends MUST get its own notice, and opening or dismissing one leaves the others. (SIM-10)

#### Scenario: Moving between views
- **WHEN** a notice is shown and the user opens other views
- **THEN** it is still shown

#### Scenario: Time passes
- **WHEN** a user does nothing
- **THEN** the notice stays

#### Scenario: Two runs end
- **WHEN** a second run ends while the first notice is shown
- **THEN** both notices are shown, the later one first

#### Scenario: Dismissing
- **WHEN** a user dismisses one notice
- **THEN** only that notice goes, and the view does not change
