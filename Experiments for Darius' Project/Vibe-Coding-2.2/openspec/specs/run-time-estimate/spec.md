# run-time-estimate Specification

## Purpose
Defines the estimate of plant time and real time shown in the new-run form: the rules for cycle, transitions, swaps and error recovery, the flag for long runs, when no estimate is shown and the live update.

## Requirements

### Requirement: Plant time estimate
The new-run form SHALL estimate the plant time as the number of workpieces times the cycle, plus 500 ms times the number of swaps if the sorting line takes part, plus workpieces times transitions times error chance times recovery time. Colour surcharges are not part of the estimate.

#### Scenario: AC-11, full run
- **WHEN** the AC-5 run (full, 1 red, 1 blue, COLOR_SORTED, no errors) is configured at speed 1
- **THEN** the estimated plant time is 89 s

#### Scenario: AC-11, partial run with errors
- **WHEN** a partial run of multiProcessing with 10 red and 10 blue, RANDOM, error chance 10 %, recovery 10 s and speed 100 is configured
- **THEN** the estimated plant time is 420 s

### Requirement: Cycle and transitions
The cycle SHALL be 44,000 ms for a full run and the largest cycle of the selected machines for a partial run (sortingLine 4,000; vacuumGripper-1 7,000; conveyorBelt 4,000; vacuumGripper-2 7,000; multiProcessing 12,000; highBay 10,000 ms). The transitions SHALL be 36 for a full run, otherwise those of the machine with the chosen cycle (sortingLine 4, conveyorBelt 3, grippers 6, multiProcessing 9, highBay 8), the sorting line's on a tie.

#### Scenario: Tie
- **WHEN** a partial run has the sorting line and the conveyor belt (both 4,000 ms)
- **THEN** the transitions of the sorting line (4) are used

#### Scenario: Largest cycle
- **WHEN** a partial run has the sorting line and the high bay
- **THEN** the cycle is 10,000 ms and the transitions 8

### Requirement: Swaps
The swaps SHALL be floor(workpieces / 2) + 1 for RANDOM, 2 for COLOR_SORTED with both colours and 1 otherwise.

#### Scenario: Random order
- **WHEN** the order is RANDOM with 5 workpieces
- **THEN** 3 swaps are added at 500 ms each

#### Scenario: One colour
- **WHEN** the order is COLOR_SORTED with only red workpieces
- **THEN** 1 swap is added

### Requirement: Real time estimate and flag
The estimated real time SHALL be the estimated plant time divided by the speed. The form SHALL flag an estimated real time above 10 minutes.

#### Scenario: Real time
- **WHEN** the plant time is 420 s at speed 100
- **THEN** the real time is 4.2 s

#### Scenario: Flag
- **WHEN** the estimated real time is 600 s, then 601 s
- **THEN** it is flagged only at 601 s

### Requirement: No estimate
No estimate SHALL be shown while there is no workpiece, no machine selected in a partial run, or an invalid number in the form.

#### Scenario: Nothing to estimate
- **WHEN** red and blue are both 0, or a partial run has no machine, or the error chance is empty
- **THEN** no estimate is shown

### Requirement: Live estimate
The estimate SHALL update while the user edits the form.

#### Scenario: Edit
- **WHEN** the speed is changed from 1 to 100
- **THEN** the real time changes at once
