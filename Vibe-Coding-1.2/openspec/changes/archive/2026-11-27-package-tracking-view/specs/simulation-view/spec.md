# Spec Delta

## MODIFIED Requirements

### Requirement: Parameter form
The view at `/simulation` SHALL have inputs for the simulation days, hours and minutes, the speed multiplier s, the package generation interval g and the machine speed multiplier m of each of the six machines in process order (SIM-1). On first use they SHALL hold the defaults of SRS Table 3.2: 0 days, 2 h, 30 min, s 2, g 1.0 and every m 1.0.

#### Scenario: First visit
- **WHEN** a user opens the view for the first time
- **THEN** the eleven inputs hold the defaults

#### Scenario: Name of m
- **WHEN** a user reads the heading of the six inputs of m
- **THEN** it names them machine speed multipliers, as SRS Table 3.2 does
