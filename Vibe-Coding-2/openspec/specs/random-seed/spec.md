# random-seed Specification

## Purpose

Lets the random parts of FT-DT, the colours of packages and the candidates of the optimization, be repeated with a configured seed.

## Requirements

### Requirement: One source of random draws
The colours of packages (MOD-2) and the candidates of the optimization (OPT-3) SHALL be drawn from one generator that both share, and simulation and optimization SHALL use no other random source (SIM-11).

#### Scenario: One generator
- **WHEN** a run creates packages and suggestions are requested
- **THEN** both draws come from the same generator

### Requirement: Seed from configuration
With `ftdt.random.seed` (environment variable `FTDT_RANDOM_SEED`) set to a whole number that fits in 64 bits, the generator SHALL be seeded with it; unset or empty, it SHALL be seeded randomly. Any other value SHALL stop the start with a message naming the setting. The Docker Compose file SHALL pass `FTDT_RANDOM_SEED` on to the backend.

#### Scenario: No seed
- **WHEN** two backends without a seed run the same operations
- **THEN** their colours differ, beyond what chance would explain

#### Scenario: Unusable seed
- **WHEN** the seed is set to something that is not such a number
- **THEN** the backend does not start, and says which setting is wrong

#### Scenario: Docker Compose
- **WHEN** `FTDT_RANDOM_SEED` is set where the system is started with Docker Compose
- **THEN** the backend in its container is seeded with it

### Requirement: The same seed repeats the draws
Two backends, newly started with empty databases and the same seed, and given the same operations in the same order, each run ending at its duration before the next operation, SHALL give packages the same colours and give the same suggestions. A run that is stopped, or a request during a run, may change what is drawn after it, as it depends on the moment.

#### Scenario: Same seed
- **WHEN** two such backends run the same runs and requests
- **THEN** the colour of every package and every suggestion are identical

#### Scenario: Other seed
- **WHEN** the seeds of two such backends differ
- **THEN** their colours differ
