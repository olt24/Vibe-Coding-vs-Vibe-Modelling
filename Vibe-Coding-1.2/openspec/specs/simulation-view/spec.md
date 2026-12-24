# simulation-view Specification

## Purpose

Defines the screen on which a user sets the parameters of a simulation run, starts and stops it and follows its progress.

## Requirements

### Requirement: Parameter form
The view at `/simulation` SHALL have inputs for the simulation days, hours and minutes, the speed multiplier s, the package generation interval g and the machine speed multiplier m of each of the six machines in process order (SIM-1). On first use they SHALL hold the defaults of SRS Table 3.2: 0 days, 2 h, 30 min, s 2, g 1.0 and every m 1.0.

#### Scenario: First visit
- **WHEN** a user opens the view for the first time
- **THEN** the eleven inputs hold the defaults

#### Scenario: Name of m
- **WHEN** a user reads the heading of the six inputs of m
- **THEN** it names them machine speed multipliers, as SRS Table 3.2 does

### Requirement: Input limits
Days SHALL be whole numbers from 0 to 365, hours from 0 to 23, minutes from 0 to 59, together 1 to 525,600 min; s a whole number from 1 to 500; g from 1.0 to 5.0 and each m from 0.5 to 2.0 with at most one decimal (PLAN.md I-12). Every invalid or empty input SHALL be pointed out with the reason, and starting SHALL be blocked while there is one.

#### Scenario: Value out of range or empty
- **WHEN** an input is outside its limits, has more decimals than allowed or is empty
- **THEN** the view says what is allowed at that input, and the start button is disabled

#### Scenario: Duration out of range
- **WHEN** each duration part is within its limits but together they are 0 min or more than 525,600 min
- **THEN** the view says that the duration must be 1 minute to 365 days, and the start button is disabled

#### Scenario: Corrected
- **WHEN** the user corrects every invalid input
- **THEN** the messages disappear and the start button is enabled

### Requirement: Duration display
The form SHALL show T in minutes and the real duration of the run, T ÷ s minutes as hours, minutes and seconds (h:mm:ss, to the nearest second), both updating as the values change. While a value they need is invalid, the one that needs it SHALL show no number.

#### Scenario: Defaults
- **WHEN** the form holds the defaults
- **THEN** it shows T = 150 min and a real duration of 1:15:00

#### Scenario: Change
- **WHEN** the user sets the days of the default duration to 1, and s to 500
- **THEN** it shows T = 1590 min and 0:03:11

#### Scenario: Invalid speed
- **WHEN** s is invalid and the duration parts are valid
- **THEN** T is shown and the real duration shows no number

### Requirement: Values kept
Entered values, valid or not, SHALL stay when the user moves to another view and back, until the page is reloaded.

#### Scenario: Navigation
- **WHEN** the user changes values, opens another view and returns
- **THEN** the form shows the changed values

### Requirement: Starting a run from the view
The start button SHALL start a run with the values in the form (SIM-3). It SHALL be usable while a run is active, and a start that is refused or fails SHALL show the backend's message, or that the backend cannot be reached. While a request is under way, no further one SHALL be sent by the same button.

#### Scenario: Start
- **WHEN** the user selects start with valid values and no run is active
- **THEN** a run with exactly those parameters starts and its progress is shown

#### Scenario: Run already active
- **WHEN** the user selects start while a run is active, for instance one started in another tab
- **THEN** the view shows the backend's rejection message and the active run goes on

#### Scenario: Backend unreachable
- **WHEN** the request gets no answer
- **THEN** the view says that the backend cannot be reached

### Requirement: Stopping a run from the view
The stop button SHALL stop the active run (SIM-4). It SHALL be disabled while no run is active, and a stop that is refused or fails SHALL show the message as for a start. A message about an active run SHALL disappear once no run is active.

#### Scenario: Stop
- **WHEN** a run is active and the user selects stop
- **THEN** the run ends and the view shows that no run is active

#### Scenario: Old message
- **WHEN** the view shows that a start was refused and the run then ends
- **THEN** the message disappears

### Requirement: Run progress
While a run is active, the view SHALL show its ID, elapsed and total simulated time, percentage done, expected and generated packages, completed packages and overheating events, updating by themselves (SIM-7). Without a run it SHALL say that none is active. While the connection is lost, it SHALL say that what it shows may be outdated.

#### Scenario: While running
- **WHEN** a run is active
- **THEN** the figures are shown and the elapsed time and percentage rise without a reload

#### Scenario: Run reaching T
- **WHEN** the run's simulated time reaches T
- **THEN** the view shows that no run is active, without any action by the user

#### Scenario: Not yet finished
- **WHEN** a run has not yet reached T
- **THEN** the view shows less than 100 % and an elapsed time below the total

#### Scenario: Run started elsewhere
- **WHEN** another browser tab or an API client starts a run
- **THEN** the view shows its progress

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
