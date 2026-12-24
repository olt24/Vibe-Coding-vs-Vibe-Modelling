# simulation-estimate-rules Specification

## Purpose

Defines how the plant time and the real time of a simulation run are estimated from its configuration (SRS MOD-9, Table 4.1) and when a real-time estimate is flagged as long (SIM-2).

## Requirements
### Requirement: Plant time estimate
The plant time estimate SHALL be the number of workpieces N times the cycle, plus 500 ms times the swaps if the sorting line takes part, plus N times the transitions times the error chance as a fraction times the recovery time. N is the number of red and blue workpieces together. The red and blue surcharges SHALL not be part of it.

#### Scenario: AC-11 full run
- **WHEN** the run is a full run with 1 red and 1 blue workpiece, COLOR_SORTED, error chance 0 % and speed 1
- **THEN** the plant estimate is 89 s: 2 × 44,000 ms plus 2 swaps of 500 ms

#### Scenario: AC-11 partial run
- **WHEN** the run is partial over multiProcessing with 10 red and 10 blue workpieces, RANDOM, error chance 10 %, recovery time 10 s
- **THEN** the plant estimate is 420 s: 20 × 12,000 ms plus 20 × 9 transitions × 0.1 × 10 s

#### Scenario: Surcharges
- **WHEN** the workpieces are red and blue and multiProcessing and highBay take part
- **THEN** the 500 ms and 400 ms surcharges of Table 4.1 are not in the estimate

### Requirement: Cycle and transitions
The cycle SHALL be 44,000 ms for a full run and the largest cycle of the selected machines for a partial run. The transitions SHALL be 36 for a full run and otherwise those of the slot with that cycle, the sorting line's on a tie.

#### Scenario: The largest cycle
- **WHEN** a partial run selects conveyorBelt (4,000 ms) and highBay (10,000 ms)
- **THEN** the cycle is 10,000 ms and the transitions are those of highBay, 8

#### Scenario: A tie between the sorting line and the conveyor belt
- **WHEN** a partial run selects sortingLine and conveyorBelt, both with a cycle of 4,000 ms
- **THEN** the transitions are the sorting line's 4, not the conveyor belt's 3

#### Scenario: No sorting line
- **WHEN** a partial run does not select the sorting line
- **THEN** no swap time is added

### Requirement: Swaps
If the sorting line takes part, the swaps SHALL be ⌊N ÷ 2⌋ + 1 for RANDOM, 2 for COLOR_SORTED with both colours present and 1 otherwise. The sorting line takes part in a full run and in a partial run that selects it.

#### Scenario: RANDOM
- **WHEN** the order is RANDOM and N is 5
- **THEN** the swaps are 3

#### Scenario: COLOR_SORTED with both colours
- **WHEN** the order is COLOR_SORTED with red and blue workpieces
- **THEN** the swaps are 2

#### Scenario: COLOR_SORTED with one colour
- **WHEN** the order is COLOR_SORTED and only red workpieces are configured
- **THEN** the swaps are 1

### Requirement: Real time estimate
The real time estimate SHALL be the plant time estimate divided by the speed.

#### Scenario: AC-11 speeds
- **WHEN** the plant estimate is 420 s and the speed is 100
- **THEN** the real estimate is 4.2 s, and at speed 1 it is 420 s

### Requirement: Long estimates
A real-time estimate above 10 minutes (600 s) SHALL be flagged; exactly 10 minutes SHALL not.

#### Scenario: Just below and above
- **WHEN** the real estimate is 600 s
- **THEN** it is not flagged, and at 600.01 s (the estimate moves in steps of 10 ms) it is

### Requirement: No estimate
There SHALL be no estimate for a configuration without a workpiece (red and blue both 0), for a partial run without a machine, and for entries that are not numbers the estimate needs.

#### Scenario: No workpiece
- **WHEN** red and blue are both 0
- **THEN** there is no estimate

#### Scenario: No machine
- **WHEN** a partial run has no machine selected
- **THEN** there is no estimate

#### Scenario: An unreadable entry
- **WHEN** the error chance is blank or not a number
- **THEN** there is no estimate
