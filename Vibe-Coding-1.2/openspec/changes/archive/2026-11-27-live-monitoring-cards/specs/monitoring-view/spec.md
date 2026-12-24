# Spec Delta

## Purpose

Defines the monitoring view, where a production analyst watches the current state of the six machines.

## ADDED Requirements

### Requirement: One card per machine
The monitoring view at `/` SHALL show one card for each machine, in process order, with the machine name and its `state` written as text (MON-1).

#### Scenario: Six cards
- **WHEN** the view has received the twins
- **THEN** it shows six cards in the order `SortingLine01`, `VacuumGripper02`, `ConveyorBelt01`, `VacuumGripper01`, `MultiProcessing01`, `HighBay01`, each with its state

### Requirement: Attribute summary
Each card SHALL summarise its machine's current attributes: a vacuum gripper's rotation with one decimal in degrees and its height and forward position in mm; unset enumeration values as "none"; false and zero values as such.

#### Scenario: Vacuum gripper
- **WHEN** a vacuum gripper has rotation 343.529…, height 54 and forward 0
- **THEN** its card shows 343.5°, 54 mm and 0 mm

#### Scenario: Unset values
- **WHEN** the sorting line has no detected colour and no ejection branch
- **THEN** its card shows both as "none"

#### Scenario: Each type
- **WHEN** a card shows a sorting line, conveyor belt, multi-processing station or high bay
- **THEN** it summarises that type's attributes with their current values

### Requirement: Recent activity chart
Each card SHALL show a chart of whether its machine was RUNNING over the recorded samples, up to 60, with the newest on the right (MON-1).

#### Scenario: Activity shown
- **WHEN** the samples of a machine change
- **THEN** its chart shows them, and its text states how many of the samples were running

### Requirement: Self-updating view
The view SHALL show twin changes and new activity by itself, without a page reload and without a refresh or polling control (MON-4).

#### Scenario: A change arrives
- **WHEN** a processed message changes a twin while the view is open
- **THEN** its card shows the new value without a reload

### Requirement: Source of the data
The view SHALL state that it shows live twins.

#### Scenario: Label
- **WHEN** the monitoring view is open
- **THEN** it states that the cards show live twins

### Requirement: Connection status
While there is no connection to the backend, the view SHALL say so, and SHALL try to reconnect every second. Values shown SHALL then be marked as possibly outdated. After reconnecting it SHALL show the current values again.

#### Scenario: Before the first data
- **WHEN** the view opens and has not connected yet, also if attempts have already failed
- **THEN** it says that it is connecting, not that a connection was lost, and shows no invented values

#### Scenario: Connection lost
- **WHEN** the connection to the backend is lost
- **THEN** the view says so while keeping the last values visible, and reconnects by itself when the backend is back
