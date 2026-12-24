# Spec Delta

## MODIFIED Requirements

### Requirement: Invalid configuration stops startup
When the configuration file is missing or invalid, the backend SHALL NOT start and SHALL report the file and the reason.

#### Scenario: Missing file
- **WHEN** the file does not exist
- **THEN** startup fails with a message that names the path

#### Scenario: Invalid content
- **WHEN** the file is not valid JSON, lacks a required field, has a negative or non-numeric factor, names an unknown machine type, or lists an instance that does not give a unique machine ID ending in a number
- **THEN** startup fails with a message that says what is wrong

#### Scenario: Over-long names
- **WHEN** an instance gives a machine ID of more than 100 characters or a topic of more than 500 characters
- **THEN** startup fails with a configuration message that states the limit
