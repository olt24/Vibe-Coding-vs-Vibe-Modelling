# Spec Delta

## Purpose

Lets a production analyst choose the parameters of a simulation run, start and stop it in the browser and follow its progress, and shows everyone using the UI that a run is active.

## ADDED Requirements

### Requirement: Simulation view
The UI SHALL offer a view at `/simulation`, reachable from the navigation, with a form for the duration in days, hours and minutes, the speed multiplier s, the package generation interval g, and a power multiplier m for each of the six machines in process order. When first shown it SHALL hold the defaults of SRS Table 3.2: 0 days, 2 hours, 30 minutes, s 2, g 1.0 and every m 1.0 (SIM-1).

#### Scenario: Open the view
- **WHEN** a user opens the simulation view for the first time
- **THEN** the form holds the defaults, and the six multipliers are labelled with the machine names in process order

#### Scenario: Deep link
- **WHEN** a user opens `/simulation` directly
- **THEN** the simulation view is shown

### Requirement: Input limits
The form SHALL accept days from 0 to 365, hours from 0 to 23 and minutes from 0 to 59, whole numbers with a total of 1 to 525,600 minutes; s a whole number from 1 to 500; g from 1.0 to 5.0 and each m from 0.5 to 2.0, both with at most one decimal (PLAN.md I-12). It SHALL show what is wrong at once, and while any value is invalid or empty no run SHALL be startable.

#### Scenario: Value out of range
- **WHEN** a user enters 24 hours, s 501, g 0.9, an m of 2.1, or leaves a field empty
- **THEN** the form says what that field accepts, and the start button is disabled

#### Scenario: Too many decimals
- **WHEN** a user enters 1.25 for g or for an m
- **THEN** it is shown as invalid, and the start button is disabled

#### Scenario: Duration as a whole
- **WHEN** days, hours and minutes are all 0, or together more than 525,600 minutes
- **THEN** the form says that the duration must be from 1 minute to 365 days, and the start button is disabled

#### Scenario: Corrected
- **WHEN** every value is valid again
- **THEN** the messages are gone and the start button is enabled

### Requirement: Duration display
The form SHALL show the duration T in minutes and the real duration of the run, T ÷ s minutes, as h:mm:ss rounded to the nearest second, and SHALL update both as values change. A value that cannot be worked out because of invalid input SHALL be shown as "—".

#### Scenario: Defaults
- **WHEN** the form holds the defaults
- **THEN** it shows T = 150 min and real duration 1:15:00

#### Scenario: Changed values
- **WHEN** a user sets 1 day, 0 hours, 0 minutes and s 500
- **THEN** it shows T = 1440 min and real duration 0:02:53

#### Scenario: Invalid speed
- **WHEN** s is empty or invalid and the duration is valid
- **THEN** T is shown and the real duration is "—"

### Requirement: Values are kept
The UI SHALL keep the entered values, valid or not, while the user moves between its views. A reload of the page MAY set the defaults again.

#### Scenario: Back to the form
- **WHEN** a user changes values, opens another view and comes back
- **THEN** the form holds the changed values

### Requirement: Starting and stopping
A start button SHALL start a run with the values of the form, and a stop button SHALL stop the active run (SIM-4, SIM-6). The start button SHALL stay usable during a run, so that the backend decides (SIM-3). If the backend refuses or cannot be reached, the view SHALL show its message, or that it could not be reached. The stop button SHALL be usable only while a run is active.

#### Scenario: Start
- **WHEN** a user presses start with valid values and no run is active
- **THEN** a run with those values is started and the view shows its progress

#### Scenario: Second start
- **WHEN** a user starts a run while one started from another page is active
- **THEN** the view shows the backend's message that a run is already active, and that run goes on

#### Scenario: Stop
- **WHEN** a user presses stop during a run
- **THEN** the run ends, the progress disappears and the view says that no run is active

#### Scenario: Backend not reachable
- **WHEN** a start or stop gets no answer
- **THEN** the view says that the backend could not be reached

### Requirement: Progress of the active run
While a run is active the view SHALL show its number, elapsed and total simulated time, percentage done, expected and generated packages, completed packages and overheating events, updating by themselves (SIM-7). Without an active run it SHALL say that no run is active.

#### Scenario: During a run
- **WHEN** a run is active
- **THEN** the view shows those values and they change without a reload

#### Scenario: Run ends by itself
- **WHEN** the run reaches its duration
- **THEN** the view stops showing progress and says that no run is active

### Requirement: Run indicator on every route
While a run is active, the app shell SHALL show on every route that a run is active, with its number and percentage done and a link to the simulation view. Every open page SHALL follow starts and stops made anywhere, whether in another page, through the API or by the run ending.

#### Scenario: Another route
- **WHEN** a run is active and the user is on another view
- **THEN** the app shell shows that the run is active

#### Scenario: Another tab
- **WHEN** a run is started or stopped in one page
- **THEN** every other open page shows the indicator, or removes it, without a reload

### Requirement: Run status without a connection
While the UI has no connection to the backend, the simulation view SHALL say so, and the run indicator and progress, if shown, SHALL be marked as possibly out of date. Once connected again, they SHALL show the current state.

#### Scenario: Connection lost during a run
- **WHEN** the connection is lost while a run is shown
- **THEN** the view says that the connection is lost, and the indicator and progress are marked as possibly out of date

#### Scenario: Run ended while away
- **WHEN** the connection returns and the run has ended meanwhile
- **THEN** the indicator and progress are removed
