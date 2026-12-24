# simulation-action-log Specification

## Purpose
Defines the per-slot action logs of simulation runs: line format and content, the window of 400 lines with one skipped-lines line, persistence and REST exposure, and the logging cost limit.

## Requirements

### Requirement: Log lines
Each slot SHALL keep a timestamped action log. A line is `yyyy-MM-dd HH:mm:ss.SSS` in backend local time, a space and the text. The log SHALL always contain error, retry and fatal-error lines, one line per tool swap, one surcharge line per surcharged workpiece, the slot's end line and the stop line; with `verboseLog` it SHALL also contain a line per started workpiece and per entered state. Texts are those of PLAN.md.

#### Scenario: Tool swaps in AC-6
- **WHEN** the AC-6 run (2 red, 3 blue workpieces) has finished
- **THEN** the sorting line's log holds exactly two lines starting with the text "Tool swap to"

#### Scenario: Verbose lines
- **WHEN** a run has `verboseLog` false
- **THEN** its logs hold no "Workpiece ... started" and no "State ..." lines

### Requirement: Log window
A slot's log SHALL hold at most 400 lines. While the slot has produced 400 lines or fewer all are kept; beyond that the log is one line "{N} lines skipped" followed by the newest 399 lines, N being the number of dropped lines. Dropped lines are not kept, also after the run ends.

#### Scenario: Long log
- **WHEN** a slot produces 1,000 lines
- **THEN** its log has 400 lines, the first is "601 lines skipped" and the last is the 1,000th line

### Requirement: Log persistence and REST
The window SHALL be persisted with the slot and `GET /api/simulations/{id}` SHALL return it per machine as the list `actionLog`, empty for a slot that has not started.

#### Scenario: Read after the run
- **WHEN** a finished run is read
- **THEN** each started slot's `actionLog` ends with its "Slot finished" line

### Requirement: Logging cost
Logging, also with `verboseLog`, SHALL not break the performance of PER-4.

#### Scenario: Fast verbose run
- **WHEN** a gripper slot processes 1,000 workpieces at speed 10,000 with `verboseLog` true
- **THEN** the run is finished within 3 seconds
