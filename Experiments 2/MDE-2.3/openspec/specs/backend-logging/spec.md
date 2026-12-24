# backend-logging Specification

## Purpose

Defines that the operator of DTPS can see what the running backend reports about itself.

## Requirements

### Requirement: Backend log messages reach the console
The backend SHALL write its log messages of level INFO and above to the console.

#### Scenario: Backend start
- **WHEN** the backend is started
- **THEN** the console shows log messages including that the application has started

#### Scenario: Message logged by the application
- **WHEN** backend code logs a message at INFO
- **THEN** the message is written to the console
