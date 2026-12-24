## MODIFIED Requirements

### Requirement: Values outside their range
A value that is not a whole number within the range of SRS Table 3.3, for the red and blue workpiece counts within 0 to 100,000, or for the seed within 0 to 2^31 − 1, SHALL block the start with a message that names the field.

#### Scenario: Text in a number field
- **WHEN** the retries field holds "two"
- **THEN** a message names the retries field and no run is created

#### Scenario: Seed too large
- **WHEN** the seed is 2147483648
- **THEN** a message names the seed field and no run is created

#### Scenario: Too many workpieces
- **WHEN** the blue workpieces field holds 100001
- **THEN** a message names the blue workpieces field with its range and no run is created
