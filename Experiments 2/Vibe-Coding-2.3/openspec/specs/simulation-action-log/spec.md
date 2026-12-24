# simulation-action-log Specification

## Purpose
Defines the action log every simulation slot keeps: which events are logged, how lines look, and how much of the log is kept, so that users can follow what happened in a slot.

## Requirements

### Requirement: Log line format
Each log line SHALL consist of a timestamp in the form `yyyy-MM-dd HH:mm:ss.SSS` in the backend's local time, a space, and the text of the event.

#### Scenario: Line shape
- **WHEN** a slot logs an event
- **THEN** the line starts with a timestamp such as `2026-06-15 12:30:05.123` followed by a space and the event text

### Requirement: Work events
A slot SHALL always log each tool swap as `Tool swap to {colour} for workpiece {n} (+500 ms)` and each colour surcharge, once per surcharged workpiece, as `Colour surcharge for {colour} workpiece {n} (+{ms} ms per transition)`. The colour SHALL be written as `red` or `blue`.

#### Scenario: Tool swaps of the acceptance run
- **WHEN** the sorting line processes 2 red and 3 blue workpieces in colour order
- **THEN** its log holds exactly 2 tool-swap lines, `Tool swap to red for workpiece 1 (+500 ms)` and `Tool swap to blue for workpiece 3 (+500 ms)`

#### Scenario: Surcharge once per workpiece
- **WHEN** the multi-processing slot processes a red workpiece through its nine transitions
- **THEN** its log holds one surcharge line for that workpiece

### Requirement: Error events
A slot SHALL always log each error as `Error on workpiece {n}: {message}`, each retry as `Retry {k} of {max} for workpiece {n}`, and a permanent failure as `Fatal error: {message}`.

#### Scenario: Failure lines
- **WHEN** a conveyor-belt slot fails after retries with the message "Overheated"
- **THEN** its log holds the error lines, `Retry 1 of 2 for workpiece 1`, `Retry 2 of 2 for workpiece 1` and `Fatal error: Overheated`

### Requirement: End event
A slot SHALL always log its end as `Slot finished: {processed}/{total} workpieces` when it finished, or `Slot ended: {processed}/{total} workpieces` when it failed or was stopped.

#### Scenario: Normal end
- **WHEN** a slot processes all 2 workpieces
- **THEN** its last line is `Slot finished: 2/2 workpieces`

#### Scenario: Failed end
- **WHEN** a slot fails having processed none of 1 workpiece
- **THEN** its last line is `Slot ended: 0/1 workpieces`

### Requirement: Stop line
When a run is stopped, each stopped slot SHALL log its slot-ended line, and the stop SHALL be logged once as `Stopped by user`, as the last line of the running slot that is latest in line order.

#### Scenario: One stop line
- **WHEN** a full run is stopped
- **THEN** exactly one `Stopped by user` line exists in the whole run and it is the last line of the slot that was running

### Requirement: Verbose logging
With verbose logging a slot SHALL also log each workpiece started as `Workpiece {n} ({colour}) started` and each state entered as `State {STATE}`; without it these lines SHALL NOT be logged.

#### Scenario: Verbose run
- **WHEN** a conveyor-belt slot processes one red workpiece with verbose logging
- **THEN** its log holds `Workpiece 1 (red) started`, `State INIT`, `State TRANSPORT_ITEM` and `State FINALIZING`

#### Scenario: Quiet run
- **WHEN** the same slot runs without verbose logging
- **THEN** none of those lines is logged

### Requirement: Log window
A slot SHALL keep at most 400 lines. While there are 400 lines or fewer it SHALL keep all of them; beyond that it SHALL keep one line `{N} lines skipped` followed by the newest 399 lines, where N is the number of lines in total minus 399. Skipped lines are summarised, not kept, also after the run ends.

#### Scenario: Short log
- **WHEN** a slot has logged 400 lines
- **THEN** its window holds all 400 lines

#### Scenario: Long log
- **WHEN** a slot has logged 1,000 lines
- **THEN** its window has 400 lines: `601 lines skipped` and the newest 399

#### Scenario: Memory stays bounded
- **WHEN** a slot logs hundreds of thousands of lines
- **THEN** only the window is kept in memory and stored

### Requirement: Logging cost
Logging, including verbose logging, SHALL NOT make a run slower than required: a gripper slot with 1,000 workpieces at speed 10,000 and verbose logging SHALL still finish in under 3 seconds of real time.

#### Scenario: Verbose speed run
- **WHEN** a gripper slot processes 1,000 workpieces at speed 10,000 with verbose logging
- **THEN** it takes less than 3 seconds
