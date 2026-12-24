# Spec Delta

## ADDED Requirements

### Requirement: Estimated run time
While the user edits the form it SHALL show the estimated plant time and real time of the configured run (SIM-2, MOD-9). Plant time is N × cycle, with N = red + blue, plus the tool swaps of the sorting line, plus N × transitions × error chance ÷ 100 × recovery time. Real time is plant time ÷ speed.

#### Scenario: Full run
- **WHEN** a full run of 1 red and 1 blue at speed 1 is configured with the defaults
- **THEN** the estimates are 89 s plant and 89 s real (AC-11)

#### Scenario: Partial run with errors
- **WHEN** only multiProcessing is selected with 10 red, 10 blue, `RANDOM`, error chance 10 %, recovery 10 s and speed 100
- **THEN** the estimates are 420 s plant and 4.2 s real (AC-11)

#### Scenario: Following the edits
- **WHEN** the user changes a value that the estimate uses
- **THEN** the estimates change at once

### Requirement: Cycle of the estimate
The cycle SHALL be 44,000 ms for a full run, else the largest of the selected slots (sortingLine 4,000; vacuumGripper-1 7,000; conveyorBelt 4,000; vacuumGripper-2 7,000; multiProcessing 12,000; highBay 10,000 ms), and the transitions 36 for a full run, else those of the slot with the chosen cycle (sortingLine 4, conveyorBelt 3, grippers 6, multiProcessing 9, highBay 8), the sorting line's on a tie.

#### Scenario: Tie
- **WHEN** only the sorting line and the conveyor belt are selected
- **THEN** the cycle is 4,000 ms with the 4 transitions of the sorting line

### Requirement: Swaps of the estimate
Where the sorting line takes part, 500 ms SHALL be added for each swap: floor(N ÷ 2) + 1 for `RANDOM`, 2 for `COLOR_SORTED` with both colours and 1 otherwise. Colour surcharges SHALL NOT be counted.

#### Scenario: One colour
- **WHEN** a `COLOR_SORTED` run has red workpieces only
- **THEN** one swap is counted

#### Scenario: Without the sorting line
- **WHEN** a partial run does not select the sorting line
- **THEN** no swap time is added

### Requirement: No estimate without a valid run
The form SHALL show no estimate while there is no workpiece, no machine is selected in a partial run, or a number the estimate uses is invalid.

#### Scenario: Nothing to estimate
- **WHEN** red and blue are both 0, or a partial run selects no machine, or the error chance is empty
- **THEN** no estimate is shown

### Requirement: Flag for long runs
The form SHALL flag an estimated real time above 10 minutes.

#### Scenario: At the limit
- **WHEN** the estimated real time is 600 s
- **THEN** it is not flagged

#### Scenario: Above the limit
- **WHEN** the estimated real time is above 600 s
- **THEN** it is flagged
