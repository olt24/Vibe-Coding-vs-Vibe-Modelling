# Spec Delta

## Purpose

Shows the production analyst the current state of the six machines of the line and their recent activity, updating by itself.

## ADDED Requirements

### Requirement: One card per machine
The monitoring view SHALL show one card per machine, in process order, with the machine name, its state written as text, a short summary of its attributes and a chart of its recent activity (MON-1). It SHALL state that it shows live twins.

#### Scenario: Open the view
- **WHEN** a user opens the monitoring view while the backend is reachable
- **THEN** six cards in process order show the current twins, and the view is labelled as showing live twins

### Requirement: Attribute summary
Each card SHALL summarise its twin's attributes with their current values: a rotation with one decimal and the unit degrees, heights and forward positions of grippers with the unit mm, the raw high-bay positions as counts, booleans as yes or no (related ones may instead be summarized as the names of those that are true, or "none"), and an unset enumeration as "none".

#### Scenario: Vacuum gripper
- **WHEN** a gripper has rotation 124.70588, height 54 and forward 124
- **THEN** its card shows 124.7°, 54 mm and 124 mm

#### Scenario: Unset values
- **WHEN** the sorting line has no colour and no branch, or the processing station no gripper position
- **THEN** the card shows "none" for each

#### Scenario: Every type
- **WHEN** the cards of the five machine types are shown
- **THEN** each summary shows values of its own type's attributes

### Requirement: Recent activity chart
Each card SHALL show a Plotly chart of whether the machine was RUNNING over the last samples it received, oldest first, up to 60 (MON-1).

#### Scenario: Activity
- **WHEN** the samples of a machine change
- **THEN** its chart shows the new samples, and other cards' charts keep theirs

### Requirement: Self-updating view
The view SHALL show changes pushed by the backend without a reload and without any button to fetch them (MON-4). It SHALL update the cards that exist instead of creating them anew.

#### Scenario: A twin changes
- **WHEN** a message changes a twin while the view is open
- **THEN** its card shows the new values without a reload

### Requirement: Lost connection
While the UI has no connection to the backend, the view SHALL say so, and SHALL mark what it still shows as possibly out of date. The UI SHALL try to connect again every second and, once connected, show the current data.

#### Scenario: Backend lost
- **WHEN** the connection to the backend is lost
- **THEN** the view shows that the connection is lost and that the values may be out of date

#### Scenario: Backend back
- **WHEN** the backend can be reached again
- **THEN** the view reconnects by itself, shows current values and removes the notice

#### Scenario: Silent connection
- **WHEN** no message arrives for 5 seconds on a connection that was not closed
- **THEN** the UI treats the connection as lost and connects again

#### Scenario: Before the first data
- **WHEN** the view is open and no data has arrived yet
- **THEN** it says that it is connecting instead of showing empty or made-up values
