# Spec Delta

## Purpose

Defines the monitoring view, where a user follows the six machines of the line as they are now.

## ADDED Requirements

### Requirement: One card per machine
The monitoring view at `/` SHALL show one card for each machine, in process order, with the machine name, its state in words, a short summary of its attributes and a chart of its recent activity. It MUST say that it shows live twins. (MON-1)

#### Scenario: Open the view
- **WHEN** a user opens `/`
- **THEN** six cards appear in the order `SortingLine01`, `VacuumGripper02`, `ConveyorBelt01`, `VacuumGripper01`, `MultiProcessing01`, `HighBay01`, under a heading that says they are live twins

### Requirement: Attribute summary
Each card SHALL summarise its machine's current attributes in words and numbers. A gripper's rotation MUST show one decimal and `°`; its height and forward values MUST show `mm`; an unset option MUST show `none`. Zero and "off" values MUST be shown, not hidden.

#### Scenario: Gripper
- **WHEN** a gripper has rotation 124.70588235294053, height 54 and forward 0
- **THEN** its card shows `124.7°`, `54 mm` and `0 mm`

#### Scenario: Unset options
- **WHEN** `SortingLine01` has no colour and no ejection branch, or the multi-processing gripper has no position
- **THEN** the card shows `none` for them

### Requirement: Activity chart
Each card SHALL show a chart of whether the machine was RUNNING in each of its recent samples, with the newest at the right and room for 60 samples. The chart MUST also be described in text.

#### Scenario: Activity
- **WHEN** a machine was RUNNING in some of its recent samples
- **THEN** its chart shows those samples as running and the others as not running

### Requirement: Updates without reload
The view SHALL show twin changes and new activity samples by itself, without a page reload and without any button to refresh. A change MUST appear within 1 s of the message's arrival in normal operation. (MON-4)

#### Scenario: Twin changes
- **WHEN** a processed message changes a twin while the view is open
- **THEN** the machine's card shows the new values without a reload

### Requirement: Connection to the backend
The view SHALL show when it is not connected to the backend, including when nothing has arrived for several seconds, and MUST say that the shown values may be out of date. It SHALL try again every second and, once connected, show current data again.

#### Scenario: Backend goes away
- **WHEN** the connection is lost
- **THEN** the view says so, and keeps the last values marked as possibly out of date

#### Scenario: Backend comes back
- **WHEN** the backend is reachable again
- **THEN** the view reconnects by itself, removes the notice and shows the current values

#### Scenario: Silent connection
- **WHEN** the connection stays open but nothing arrives for several seconds
- **THEN** the view treats it as lost and connects again
