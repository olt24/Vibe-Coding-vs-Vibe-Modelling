## MODIFIED Requirements

### Requirement: Refusing invalid parameters
The start action SHALL create nothing and report an error for a blank name, no workpiece, a speed below 1, a negative number, more than 100,000 red or 100,000 blue workpieces, a chance or share outside 0 to 100 %, a partial run without machines, or an unknown slot key.

#### Scenario: Partial run without machines
- **WHEN** a partial run without machine keys is started
- **THEN** the action fails and no run exists

#### Scenario: Too many workpieces
- **WHEN** a run with 100,001 red workpieces is started
- **THEN** the action fails and no run exists
