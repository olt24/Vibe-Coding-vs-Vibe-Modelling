# Spec Delta

## ADDED Requirements

### Requirement: Estimated duration
While the user configures a run, the form SHALL show the estimated plant time and the estimated real time, which is the plant time divided by the speed, and update them with each change.

#### Scenario: Full acceptance run
- **WHEN** a full run with 1 red and 1 blue, COLOR_SORTED, no errors and speed 1 is configured
- **THEN** the form shows 89 s plant time and 89 s real time

#### Scenario: Partial run with errors
- **WHEN** multiProcessing alone is selected with 10 red, 10 blue, RANDOM, error chance 10 %, recovery 10 s and speed 100
- **THEN** the form shows 420 s plant time and 4.2 s real time

### Requirement: Estimate formula
The plant estimate SHALL be workpieces x cycle (44,000 ms for a full run, otherwise the largest selected slot cycle); plus 500 ms x swaps if the sorting line takes part (half the workpieces rounded down plus 1 for RANDOM, 2 for COLOR_SORTED with both colours, else 1); plus workpieces x transitions x error chance x recovery time, with 36 transitions for a full run, otherwise those of the chosen slot, the sorting line's on a tie. Colour surcharges are not included.

#### Scenario: Tie between sorting line and conveyor
- **WHEN** both are selected, which have the same cycle
- **THEN** the 4 transitions of the sorting line are used

### Requirement: Long run flag
The form SHALL flag an estimated real time above 10 minutes.

#### Scenario: Boundary
- **WHEN** the estimated real time is exactly 600 s
- **THEN** there is no flag, and any longer estimate is flagged

### Requirement: No estimate for an unusable form
The form SHALL show no estimate while there is no workpiece, no selected machine in a partial run or an invalid number. A blank name does not hide the estimate.

#### Scenario: Nothing to estimate
- **WHEN** partial mode has no machine selected, or both workpiece counts are 0
- **THEN** no estimate is shown
