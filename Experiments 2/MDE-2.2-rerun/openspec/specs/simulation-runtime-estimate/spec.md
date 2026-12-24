# simulation-runtime-estimate Specification

## Purpose
Defines the estimate of how long a configured simulation run will take, in plant time and in real time, which the new-run form shows before the run is started.

## Requirements

### Requirement: Plant time estimate
The estimated plant time SHALL be the number of workpieces N times the cycle, which is 44,000 ms for a full run and the largest cycle of the selected slots for a partial run, plus N times the transitions times the error chance as a fraction times the recovery time. The transitions SHALL be 36 for a full run and otherwise those of the slot with the chosen cycle, the sorting line's on a tie. Colour surcharges SHALL not be part of the estimate.

#### Scenario: Errors in a partial run
- **WHEN** a partial run of multiProcessing has 10 red and 10 blue workpieces, RANDOM, error chance 10 % and recovery time 10 s
- **THEN** the plant time is estimated as 420 s

#### Scenario: Tie of cycles
- **WHEN** sortingLine and conveyorBelt are selected and errors are possible
- **THEN** the 4 transitions of the sorting line count

### Requirement: Colour changes
If the sorting line takes part, 500 ms times the number of swaps SHALL be added: half of N, rounded down, plus 1 for RANDOM, 2 for COLOR_SORTED with both colours and 1 otherwise.

#### Scenario: Full run of two colours
- **WHEN** a full run has 1 red and 1 blue workpiece, COLOR_SORTED and no errors
- **THEN** the plant time is estimated as 89 s

#### Scenario: Without the sorting line
- **WHEN** a partial run does not select the sorting line
- **THEN** no swap time is added

### Requirement: Shown while configuring
The new-run form SHALL show the estimated plant time and real time, which is the plant time divided by the speed modifier, and SHALL update them while the user edits. With no machine selected in a partial run, no workpiece or an entry the estimate cannot be computed from, it SHALL show no estimate.

#### Scenario: AC-11
- **WHEN** the user configures the AC-5 run at speed 1, and then the partial run of the first scenario at speed 100
- **THEN** the form shows 89 s plant and 89 s real, and then 420 s plant and 4.2 s real

#### Scenario: Nothing selected
- **WHEN** a partial run has no machine selected
- **THEN** no estimate is shown

### Requirement: Long runs flagged
The form SHALL flag an estimated real time above 10 minutes.

#### Scenario: Just above
- **WHEN** the estimated real time is more than 600 s
- **THEN** the form flags it, and it does not at 600 s or below
