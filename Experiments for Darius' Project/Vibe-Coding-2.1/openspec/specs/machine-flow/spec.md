# machine-flow Specification

## Purpose

Shows how workpieces move through the line and what state each machine on the way is in.

## Requirements

### Requirement: Connected flow
The machine flow SHALL draw each of the six machines once, with the connections SortingLine #1 → VacuumGripper #1 → ConveyorBelt #1 → VacuumGripper #2 → MultiProcessingwithOven #1 → VacuumGripper #2 → HighBay #1 (MON-4).

#### Scenario: Gripper handles a workpiece twice
- **WHEN** the flow is shown
- **THEN** there are six machines and six directed connections, and VacuumGripper #2 appears once with inputs from the belt and from multi-processing and outputs to multi-processing and the high bay

### Requirement: Colour by state
Each machine SHALL be coloured by its state, with one distinct colour for each of the seven state values, and SHALL also name its state.

#### Scenario: Distinct colours
- **WHEN** the colours of the seven states are compared
- **THEN** all differ

#### Scenario: Live change
- **WHEN** a machine's state changes while the flow is shown
- **THEN** its colour and state name change without a reload

### Requirement: Open details from the flow
Selecting a machine, by pointer or keyboard, SHALL open its details.

#### Scenario: Select
- **WHEN** a machine in the drawing is clicked, or focused and activated with Enter or Space
- **THEN** its details open
