# web-ui-shell Specification

## Purpose

Defines the FT-DT browser application: how it is served, who can reach it, and how its views are navigated and addressed.

## Requirements

### Requirement: Single-page application served by the backend
The UI SHALL be an Angular single-page application written in TypeScript. The backend SHALL serve it from its own origin at `/`.

#### Scenario: Opening the start page
- **WHEN** a browser opens `/` on the running backend
- **THEN** the application shell with the name FT-DT and the monitoring view is shown

#### Scenario: Navigating between views
- **WHEN** the user selects a navigation entry
- **THEN** the matching view is shown without a full page load

### Requirement: Navigation to the views
The application shell SHALL show on every view a navigation with entries for monitoring (`/`), simulation (`/simulation`), package tracking (`/tracking`), stored runs (`/runs`) and run comparison (`/runs/compare`). Each entry SHALL open its view.

#### Scenario: Every entry
- **WHEN** the user selects an entry
- **THEN** its view, headed with the entry's name, is shown below the same navigation

#### Scenario: Unknown UI route
- **WHEN** a browser opens a path that is no view, such as `/no-such-view`
- **THEN** the application shell shows a "Page not found" message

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

### Requirement: No login for the UI
The system SHALL require no login to use the UI. It SHALL have no user accounts.

#### Scenario: Anonymous access
- **WHEN** a client without credentials requests `/`
- **THEN** the response status is 200 with the application page, with no redirect and no authentication challenge

### Requirement: Active run shown on every view
While a run is active, the application shell SHALL show on every view that it is, with the run's ID and percentage done, and a link to the simulation view (SIM-7). It SHALL follow starts and stops made anywhere without a reload. While the connection is lost, it SHALL say that what it shows may be outdated.

#### Scenario: On another view
- **WHEN** a run is active and the user is on a view other than the simulation view
- **THEN** the shell shows the run, and selecting it opens `/simulation`

#### Scenario: Started and stopped elsewhere
- **WHEN** another browser tab or an API client starts or stops a run
- **THEN** every open tab shows or removes the indicator within 1 s

#### Scenario: No run
- **WHEN** no run is active
- **THEN** the shell shows no indicator

#### Scenario: Connection lost during a run
- **WHEN** the connection is lost while the indicator is shown
- **THEN** the indicator stays and says that it may be outdated

#### Scenario: Height of the top bar
- **WHEN** a run starts or ends in a window 1024 px wide or wider
- **THEN** the top bar keeps its height, so the view below does not move

### Requirement: Offer at the end of a run
When a run ends, at its duration T or by being stopped, and its results are stored, every open UI SHALL show, on whatever view it is, a notice that names the run and offers to open its results at `/runs/:id` (SIM-10). It SHALL follow the `runEnded` message. A UI that was not connected then shows none.

#### Scenario: Stopped elsewhere
- **WHEN** a UI shows the monitoring view and another client stops the run
- **THEN** the UI shows a notice for that run, and selecting its offer opens the results of that run

#### Scenario: Reaching T
- **WHEN** a run reaches its duration T
- **THEN** every open UI shows a notice for it

#### Scenario: Results not stored
- **WHEN** a run ends and its results cannot be stored
- **THEN** no notice is shown

### Requirement: The offer waits for the user
A notice SHALL stay, on every view the user goes to, until the user opens its results or dismisses it. The UI SHALL never open results or change the view by itself, nor move the keyboard focus. A screen reader SHALL be told of a new notice.

#### Scenario: Nothing happens by itself
- **WHEN** a notice appears
- **THEN** the view, what was entered in it and the focus stay as they are

#### Scenario: Changing views
- **WHEN** the user opens other views without using the notice
- **THEN** the notice stays

#### Scenario: Opened or dismissed
- **WHEN** the user selects the notice's offer, or dismisses it
- **THEN** that notice disappears

### Requirement: Several ended runs
Each ended run SHALL have a notice of its own, the newest first, so that a later end replaces no earlier offer. They SHALL be at the bottom of the window. However many there are, and on a window 360 px wide too, they SHALL leave the view usable: every part of it can be scrolled into sight above them, and they scroll among themselves.

#### Scenario: Two runs end
- **WHEN** a second run ends while the first one's notice is shown
- **THEN** both are shown, the second first, and each opens its own run

#### Scenario: Short view
- **WHEN** a run ends while the view does not fill the window
- **THEN** its notice is at the bottom of the window, and the page does not scroll

#### Scenario: Many notices
- **WHEN** twenty runs have ended without the user acting
- **THEN** the notices take at most part of the window, and the end of the view can still be scrolled into sight

#### Scenario: Opened from far down
- **WHEN** a user who has scrolled far down a view selects a notice's offer
- **THEN** the results are shown from their top

#### Scenario: Opened on the run's own page
- **WHEN** a user far down the page of the run that has ended selects its offer
- **THEN** that page is shown from its top
