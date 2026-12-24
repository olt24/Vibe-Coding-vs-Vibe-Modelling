# Spec Delta

## ADDED Requirements

### Requirement: Restoring the defaults
The simulation view SHALL have one button that sets every field of its form to the defaults of SRS Table 3.2: 0 days, 2 hours, 30 minutes, s 2, g 1.0 and every m 1.0, whatever the fields held, invalid or empty too (SIM-2). It SHALL start or stop no run, and can be used while one is active.

#### Scenario: Every field changed
- **WHEN** a user changes every field, some to invalid or no values, and presses the button
- **THEN** every field holds its default, no message about a value remains and a run can be started

#### Scenario: During a run
- **WHEN** the button is pressed while a run is active
- **THEN** the form holds the defaults and the run goes on

### Requirement: Offer to open the results of an ended run
When a run ends, at T or by a stop made anywhere, every open page SHALL show, on any route, a notice naming the run, with "Open results", which shows `/runs/<id>` of that run, and "Dismiss" (SIM-10). The announcement of the end (`runEnded`) SHALL be what brings it up. The page SHALL NOT change view by itself.

#### Scenario: Stopped while on the start page
- **WHEN** a run is stopped while a user is on `/`
- **THEN** the page stays on `/` and offers the results, and "Open results" shows those of that run

#### Scenario: Reaches its duration
- **WHEN** a run ends at T while pages are open on other views
- **THEN** each of them offers its results and stays on its view

### Requirement: The notice stays until used
A notice SHALL stay, also while the user moves between views, until its "Open results" or "Dismiss" is used, which removes that notice only. Each ended run SHALL have its own, the latest first. A page that was not connected when an end was announced gets no notice of it.

#### Scenario: Moving between views
- **WHEN** the user opens other views while a notice is shown
- **THEN** it is still shown

#### Scenario: Two runs ended
- **WHEN** a second run ends before the first notice was used, and the user uses one of the two
- **THEN** both were shown, the later one first, and only the used one is gone

### Requirement: The notice does not get in the way
Notices SHALL be in sight however far the page is scrolled, without moving the content above them when they appear, and without hiding the end of the page. Many of them SHALL take at most a part of the window and scroll within it. A notice SHALL be announced to screen readers and SHALL NOT take the focus.

#### Scenario: Long page
- **WHEN** a notice is shown on a view that is longer than the window
- **THEN** it is in the window at the top of the page and further down, and at the end of the page nothing is behind it

#### Scenario: Many runs
- **WHEN** many runs have ended without a notice being used
- **THEN** the notices take no more than half of the window's height
