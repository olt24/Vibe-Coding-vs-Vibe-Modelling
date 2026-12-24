# monitoring-cards Specification

## Purpose
Defines the monitoring page: one card per machine of the line with its live state, a short attribute summary and a recent activity chart, a detail view with every Table 3.1 attribute, and live updates without reloading the page.

## Requirements

### Requirement: Monitoring page is the entry page
The application SHALL open the monitoring page when the empty route is requested, and the navigation SHALL offer an entry named "Monitoring" that leads to it. The temporary start page SHALL no longer exist.

#### Scenario: Empty route
- **WHEN** a user opens the application without a page path
- **THEN** the monitoring page is shown

#### Scenario: Navigation entry
- **WHEN** the navigation is shown
- **THEN** it contains an entry "Monitoring" and no entry "Home"

### Requirement: One card per machine in process order
The monitoring page SHALL show exactly one card for each of the six machines of SRS Table 1.2, in process order `SortingLine01`, `VacuumGripper02`, `ConveyorBelt01`, `VacuumGripper01`, `MultiProcessing01`, `HighBay01`. Each card SHALL show the machine name and its current `state`.

#### Scenario: Six cards in order
- **WHEN** the six live twins exist and the page is shown
- **THEN** six cards appear, in process order, each with machine name and state

#### Scenario: Twin not yet loaded
- **WHEN** the twin of a machine is not (yet) available to the page
- **THEN** the card of that machine is still shown, with the state shown as unknown, and the other cards are unaffected

### Requirement: Attribute summary on the card
Each card SHALL show a short, one-line summary of the current attributes of its machine, chosen by machine type, for example `rotation 124.7 deg, height 54 mm` for a VacuumGripper.

#### Scenario: Gripper summary
- **WHEN** a VacuumGripper twin has `rotation` 124.7 and `height` 54
- **THEN** its card summary contains `124.7` and `54`

#### Scenario: Summary follows the twin
- **WHEN** an attribute of a twin changes
- **THEN** the summary of its card shows the new value

### Requirement: Activity chart on the card
Each card SHALL show a small time-series chart of the machine's last 60 activity samples in time order, with the value 1 for a sample that is running and 0 otherwise. Samples of other machines SHALL NOT appear in it.

#### Scenario: Last 60 samples
- **WHEN** more than 60 samples of a machine exist
- **THEN** its chart shows the 60 newest in time order

#### Scenario: Running and idle
- **WHEN** a machine's samples alternate between running and not running
- **THEN** its chart values alternate between 1 and 0

#### Scenario: Idle machine does not redraw
- **WHEN** new samples arrive but the shown 0/1 pattern of a machine is unchanged
- **THEN** its chart is not redrawn

#### Scenario: No samples
- **WHEN** a machine has no samples yet
- **THEN** its chart is empty and the card is still shown

### Requirement: Detail view with every attribute
Selecting a card (its "Details" button) SHALL open a dialog that shows the machine name, its `state`, its `timestamp` and every attribute of SRS Table 3.1 for the machine's type with its current value. Closing the dialog SHALL return to the cards.

#### Scenario: Gripper detail
- **WHEN** the card of a VacuumGripper is selected
- **THEN** the dialog lists `rotation`, `height` and `forward` with their current values

#### Scenario: HighBay detail
- **WHEN** the card of the HighBay is selected
- **THEN** the dialog lists `cantileverForward`, `cantileverBackward`, `cantileverUp`, `cantileverDown`, `conveyorForward`, `conveyorBackward`, `horizontal` and `height`

#### Scenario: Detail is live
- **WHEN** the dialog is open and an attribute of that machine changes
- **THEN** the dialog shows the new value without being reopened

### Requirement: Live updates without reload
Changes to the live twins and to the activity samples SHALL appear on every open monitoring page without reloading it, within one second of being stored.

#### Scenario: Twin change reaches an open page
- **WHEN** a live twin is changed in the backend while a monitoring page is open
- **THEN** the card of that machine shows the new value within one second, without a reload

#### Scenario: Several pages
- **WHEN** five browser tabs show the monitoring page and a twin changes
- **THEN** every tab shows the change within one second

### Requirement: Data source label
The monitoring page SHALL state which source it displays: the label "Live" while no run is active, and the label "Simulation — run <ID>" with the identifier of the active run while a run is active.

#### Scenario: Label shown
- **WHEN** the monitoring page is shown and no run is active
- **THEN** the text "Live" is visible on it

#### Scenario: Run active
- **WHEN** run 42 is active
- **THEN** the text "Simulation — run 42" is visible on the monitoring page and "Live" is not

### Requirement: Cards show the simulated twins during a run
While a run is active, the card of each machine SHALL show the state of its simulated twin and its state name instead of the live state, and its chart SHALL show the simulated activity samples; when no run is active the cards SHALL show the live twins again.

#### Scenario: Simulated state on the card
- **WHEN** a run is active and the simulated twin of a machine is RUNNING while the live twin is IDLE
- **THEN** the card of the machine shows RUNNING

### Requirement: Details during a run
While a run is active, the detail view of a machine SHALL show the live attributes of Table 3.1 labelled "live" and the simulated state, state name, overload in percent of `HEAT_THRESHOLD` and overheating counter labelled "simulation".

#### Scenario: Details of an overheated machine
- **WHEN** a run is active and the user opens the details of a machine with overheating counter 1
- **THEN** the rows labelled "simulation" show the state, the state name, the overload and the counter 1, and the live attributes are labelled "live"
