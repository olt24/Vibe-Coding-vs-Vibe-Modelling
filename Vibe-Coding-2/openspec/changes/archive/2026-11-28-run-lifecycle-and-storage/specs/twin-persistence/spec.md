# Spec Delta

## MODIFIED Requirements

### Requirement: No personal data
The database SHALL hold only machine and simulation data: no user names, IP addresses, client identifiers or other personal data (CON-5).

#### Scenario: Stored columns
- **WHEN** the database schema is inspected
- **THEN** every column holds a machine, its state, its attributes, a message time or a record ID, or the name, times, parameters, results or packages of a simulation run
