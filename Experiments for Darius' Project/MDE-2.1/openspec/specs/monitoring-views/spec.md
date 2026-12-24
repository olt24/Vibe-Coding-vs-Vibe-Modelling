# monitoring-views Specification

## Purpose

Defines how the UI shows the monitored machines of the line: the monitoring overview in its two layouts, the details of one machine in readable form, the colours of the machine states, and that open views stay current by themselves.

## Requirements

### Requirement: Overview of the machines in line order
The monitoring overview SHALL list every monitored machine in line order, each entry showing its display name and its state by name. Machines that SRS Table 1.2 does not list SHALL follow the listed ones in registration order.

#### Scenario: The delivered machines
- **WHEN** the overview is opened
- **THEN** it lists SortingLine #1, VacuumGripper #1, ConveyorBelt #1, VacuumGripper #2, MultiProcessingwithOven #1 and HighBay #1, in this order, each with its current state

#### Scenario: Further machines
- **WHEN** further machines are configured
- **THEN** they follow the six in registration order

### Requirement: Cards or rows
The user SHALL be able to switch the overview between a grid of cards and a list of rows. Both SHALL list the same machines in the same order with display name and state. The overview SHALL open as cards.

#### Scenario: Switching
- **WHEN** the user switches to rows, and back to cards
- **THEN** the machines are shown as rows, and then as cards again

### Requirement: An entry opens the details
Selecting an entry, in either layout, SHALL open the details of that machine in a dialog that the user can close.

#### Scenario: Opening and closing
- **WHEN** the user selects VacuumGripper #1, closes the dialog and selects HighBay #1
- **THEN** the dialog shows VacuumGripper #1, is closed, and then shows HighBay #1

### Requirement: Common values of the details
The details of a machine SHALL show its display name, state, temperature in °C, RPM, last maintenance and maintenance due. The temperature SHALL be shown with two decimals; the maintenance values as the machine holds them.

#### Scenario: A freshly registered machine
- **WHEN** the details of a machine with temperature 47.5 are shown before any message
- **THEN** they show STOPPED, `47.50 °C`, its RPM, last maintenance `Never` and maintenance due `Unknown`

### Requirement: Type attributes in readable form
The details SHALL show every attribute that SRS Table 3.1 lists for the machine's type, and no attribute of another type. Booleans SHALL read `yes` or `no`, except the conveyor belt's `forward`, which SHALL read `forward` when true and `backward` when false, as its direction.

#### Scenario: Booleans
- **WHEN** the details of the multi-processing station are shown with only its oven sensor on
- **THEN** the oven sensor reads `yes` and its ten other attributes, including conveyor forward, read `no`

#### Scenario: Conveyor direction
- **WHEN** the conveyor belt's `forward` is true, and then false
- **THEN** its direction reads `forward`, and then `backward`

#### Scenario: Every type
- **WHEN** the details of each type are shown
- **THEN** a sorting line shows 3, a conveyor belt 2, a multi-processing station 11, a high bay 4 and a vacuum gripper 8 values of its type

### Requirement: Readable gripper position
For a vacuum gripper each axis SHALL be one value: the vertical axis `up`, `down` or `none`, the rotation axis `right`, `left` or `none`, and the arm axis `out`, `in` or `none`; if both signals of an axis are true, `up`, `right` and `out` win. `rotation` SHALL be shown in degrees with two decimals, and `height` and `forward` in mm.

#### Scenario: Axes
- **WHEN** an axis has neither signal, only its first, only its second, or both set
- **THEN** it reads `none`, the first direction, the second direction, and the first direction

#### Scenario: Position values
- **WHEN** a gripper has rotation 296.4705882, height 0 and forward 124
- **THEN** the details show `296.47°`, `0 mm` and `124 mm`

### Requirement: A colour for each state
Each of the seven machine states SHALL have its own colour wherever a state is shown, different from the other six in light and in dark mode, with text that stays readable on it. The state's name SHALL be shown too, so that the colour is never the only sign.

#### Scenario: Seven states
- **WHEN** machines in all seven states are shown in light and in dark mode
- **THEN** each state shows its name on a colour of its own

### Requirement: Open views stay current
The overview, in both layouts, and an open details dialog SHALL show changes of the monitored machines without a reload, within 1 s (real) of the message's arrival, in every open browser view.

#### Scenario: Running replay
- **WHEN** the replay runs while the overview, as cards or as rows, and the details of VacuumGripper #1 are open
- **THEN** the shown states and values change without a reload

#### Scenario: Two open views
- **WHEN** `{"value": true}` is published to ConveyorBelt01's `isExecuting` while two browser tabs show the overview
- **THEN** both show RUNNING for ConveyorBelt #1 within 1 s
