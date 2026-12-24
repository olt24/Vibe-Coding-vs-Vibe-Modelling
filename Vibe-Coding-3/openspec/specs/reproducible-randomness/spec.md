# reproducible-randomness Specification

## Purpose

Makes the random draws of the simulation and the optimization repeatable for testing.

## Requirements

### Requirement: One random generator
Package colours (MOD-2) and optimization candidates (OPT-3) SHALL be drawn from one random generator that the whole application shares. Simulation and optimization MUST NOT use any other source of randomness. (SIM-11)

#### Scenario: Only the shared generator
- **WHEN** the code of the simulation and the optimization is searched
- **THEN** it creates no random generator of its own and calls no other random source

### Requirement: Configured seed
With `ftdt.random.seed`, which the environment variable `FTDT_RANDOM_SEED` also sets, the generator SHALL be seeded with that value. Without a value, or with an empty one, it MUST be seeded randomly. (SIM-11)

#### Scenario: Same seed, same operations
- **WHEN** two fresh applications with the same seed do the same sequence of operations, runs that end by themselves and optimization requests
- **THEN** their runs have identical colour sequences, and their optimization suggestions are identical

#### Scenario: Other seed
- **WHEN** two fresh applications with different seeds do the same operations
- **THEN** their colour sequences differ

#### Scenario: No seed
- **WHEN** two fresh applications without a seed do the same operations
- **THEN** their colour sequences differ

#### Scenario: Environment variable
- **WHEN** `FTDT_RANDOM_SEED` is set, or set to nothing
- **THEN** the generator is seeded with that value, or randomly

### Requirement: Seed in the deployment
`compose.yaml` SHALL pass `FTDT_RANDOM_SEED` to the backend, empty when it is not set.

#### Scenario: Passed through
- **WHEN** the system is started with `FTDT_RANDOM_SEED` set in the shell or in `.env`
- **THEN** the backend receives that value
