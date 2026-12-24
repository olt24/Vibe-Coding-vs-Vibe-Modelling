# system-quality Specification

## Purpose

States what the complete system guarantees about its speed with many stored runs, the way of a first-time user and its behaviour on invalid input.

## Requirements

### Requirement: Responsive with many runs
With 20,000 stored runs an optimization request SHALL complete within 10 s, and the run list, the comparison and the view of a run SHALL each be usable within 3 s of opening it.

#### Scenario: Twenty thousand runs
- **WHEN** 20,000 runs are stored, one of them of a simulated year
- **THEN** a request, the first page of the list, the comparison and the views of an ordinary run and of the year stay within these times

### Requirement: First use
A user who opens the application SHALL be able to start a run with the default parameters and open its results within five clicks and 5 minutes, guided by the labels of the pages only.

#### Scenario: From the monitoring page
- **WHEN** a user goes to the simulation page, starts a run, stops it keeping its results and accepts the offer to open them
- **THEN** the results of the run are shown after four clicks

### Requirement: Invalid messages while data flows
An invalid message on the running system SHALL NOT stop the processing of later messages.

#### Scenario: Malformed message during the replay
- **WHEN** malformed messages are published while the replay runs
- **THEN** the number of processed messages keeps growing
