# Spec Delta

## MODIFIED Requirements

### Requirement: Status summary
The details SHALL read `Running for d`, `Completed in d`, `Failed after d: <failure reason>` or, for the reason `Stopped by user`, `Stopped by user after d`, with d the run's `duration` in whole seconds. The summary SHALL stay visible while the rest of the details scrolls.

#### Scenario: Four texts
- **WHEN** runs are running, finished, failed and stopped with a duration of 5
- **THEN** they read `Running for 5 s`, `Completed in 5 s`, `Failed after 5 s: <reason>` and `Stopped by user after 5 s`

#### Scenario: AC-10
- **WHEN** a long run is stopped after about 5 s
- **THEN** within 1 s the summary reads `Stopped by user after 5 s`

#### Scenario: Reading a lower log
- **WHEN** the user scrolls to the end of the details of a full run
- **THEN** the summary is still on screen
