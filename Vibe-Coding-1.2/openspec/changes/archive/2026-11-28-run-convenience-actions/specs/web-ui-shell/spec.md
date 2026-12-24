# Spec Delta

## ADDED Requirements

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
