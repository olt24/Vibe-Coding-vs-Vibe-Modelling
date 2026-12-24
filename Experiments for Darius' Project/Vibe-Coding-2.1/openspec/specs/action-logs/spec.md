# action-logs Specification

## Purpose

Defines the action log of every slot of a simulation run: what is recorded, in which form, how much is kept and how it is read.

## Requirements

### Requirement: Line format
A log line SHALL read `yyyy-MM-dd HH:mm:ss.SSS <text>` in the backend's local time, except the summary line of a bounded log, which has no time. Workpiece colours in texts SHALL be `red` or `blue` (SIM-7).

#### Scenario: A line
- **WHEN** a slot finishes
- **THEN** its last line is a timestamp followed by `Slot finished: {processed}/{total} workpieces`

### Requirement: Lines about errors
A slot SHALL log `Error on workpiece {n}: {message}` for each recoverable error, `Retry {k} of {max} for workpiece {n}` when it restarts the workpiece, and `Fatal error: {message}` for a permanent failure.

#### Scenario: Retries used up
- **WHEN** every transition fails recoverably and 2 retries are allowed
- **THEN** the log holds three error lines, retries 1 and 2 of 2, one fatal line and `Slot ended: 0/1 workpieces`

#### Scenario: Non-recoverable
- **WHEN** a transition fails non-recoverably
- **THEN** the log holds a fatal line and no error line

### Requirement: Lines about extra time
A tool swap SHALL be logged once as `Tool swap to {colour} for workpiece {n} (+500 ms)`, and a surcharged workpiece once, at its first surcharged transition, as `Colour surcharge for {colour} workpiece {n} (+{ms} ms per transition)`, retries included (I-1).

#### Scenario: AC-6 swaps
- **WHEN** the sorting line processes 2 red and 3 blue workpieces in sorted order
- **THEN** its log holds exactly two tool-swap lines

#### Scenario: Surcharge with a retry
- **WHEN** a red workpiece is restarted on the multi-processing station
- **THEN** its surcharge is logged once

### Requirement: Slot end and stop lines
A slot's end SHALL be logged as `Slot finished: {processed}/{total} workpieces` if it processed the batch, otherwise as `Slot ended: {processed}/{total} workpieces`. A stop SHALL be logged once in a run, as `Stopped by user`, as the last line of the slot that logs it.

#### Scenario: Stopped parallel run
- **WHEN** a partial run of two running slots is stopped
- **THEN** both log `Slot ended`, and only the later one in line order then logs `Stopped by user`

### Requirement: Verbose logging
Only with `verboseLog` SHALL a slot also log `Workpiece {n} ({colour}) started` once per workpiece and `State {STATE}` for each state it enters.

#### Scenario: Not verbose
- **WHEN** a run without verbose logging finishes without errors or extra time
- **THEN** a slot's log holds only its end line

### Requirement: Bounded log
A slot SHALL keep all lines while there are at most 400. Beyond that it SHALL keep one line `N lines skipped`, N being the number of dropped oldest lines, followed by the newest 399 (PER-5, I-14).

#### Scenario: Long log
- **WHEN** a slot has logged 502 lines
- **THEN** its log has 400 lines, the first reading `103 lines skipped`

### Requirement: Stored and served
The log SHALL be stored with its slot, stay available after the run ends (DAT-3) and be returned as `actionLog` in the slots of `GET /api/simulations/{id}`.

#### Scenario: After the end
- **WHEN** an ended run is read
- **THEN** each started slot has its log lines

### Requirement: Logging keeps the pace
Verbose logging SHALL NOT prevent a gripper slot from processing 1,000 workpieces at speed 10,000 in under 3 s (PER-4).

#### Scenario: Verbose and fast
- **WHEN** that run is made with verbose logging
- **THEN** it finishes in under 3 s
