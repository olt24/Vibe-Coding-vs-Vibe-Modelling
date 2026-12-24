# seeded-randomness Specification

## Purpose

Defines where FT-DT's random numbers come from and how their seed is fixed, so that results can be reproduced for testing (SRS SIM-11).

## Requirements

### Requirement: One generator
The package colours of runs (MOD-2) and the optimization candidates (OPT-3) SHALL be drawn from one shared random generator. The simulation and the optimization SHALL use no other source of randomness.

#### Scenario: Shared
- **WHEN** a run creates packages and suggestions are requested
- **THEN** both draw from the same generator

### Requirement: Configurable seed
With `ftdt.random.seed` (`FTDT_RANDOM_SEED`) set to a whole number, the generator SHALL be seeded with it; unset or blank, it SHALL be seeded randomly. Any other value SHALL stop the start with a message naming the setting. The start SHALL log whether a seed is fixed, and which.

#### Scenario: Seed set
- **WHEN** two fresh applications start with the same seed
- **THEN** their generators give the same numbers

#### Scenario: Not set
- **WHEN** two fresh applications start without a seed, or with a blank one
- **THEN** their generators differ

#### Scenario: Not a number
- **WHEN** the seed is `abc` or `1.5`
- **THEN** the application does not start, and says which setting is wrong

### Requirement: Reproducible results
Two fresh applications with the same seed that carry out the same sequence of operations SHALL give identical package colour sequences and identical optimization suggestions, provided that each run ends at its duration T and no suggestions are requested during a run.

#### Scenario: Same sequence
- **WHEN** two fresh applications with seed 42 each make runs that reach T and request suggestions between them, in the same order
- **THEN** every run has the same colours in the same order, and every request the same answer

#### Scenario: Another seed
- **WHEN** the same operations are carried out with another seed
- **THEN** the colours and suggestions differ
